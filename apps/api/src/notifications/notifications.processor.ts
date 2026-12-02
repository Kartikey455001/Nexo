import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';
import { NotificationsService } from './notifications.service';

type PushMessageJob = {
  targetUserId: string;
  payload: Record<string, unknown>;
};

@Processor('notifications')
export class NotificationsProcessor extends WorkerHost {
  private readonly logger = new Logger(NotificationsProcessor.name);

  constructor(private readonly notificationsService: NotificationsService) {
    super();
  }

  async process(job: Job<PushMessageJob, void, string>): Promise<void> {
    this.logger.debug(`Processing job ${job.id} of type ${job.name}`);

    if (job.name === 'push_message') {
      const { targetUserId, payload } = job.data;
      await this.notificationsService.sendPushNotification(
        targetUserId,
        payload,
      );
    }
  }
}
