import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { UploadKeysRequest } from '@nexo/types';

@Injectable()
export class E2eService {
  constructor(private readonly prisma: PrismaService) {}

  async uploadKeys(userId: string, data: UploadKeysRequest) {
    await this.prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: userId },
        data: {
          identityKeyPublic: data.identityKeyPublic,
          encryptedIdentityKeyBackup: data.encryptedIdentityKeyBackup,
          identityKeyBackupSalt: data.identityKeyBackupSalt,
          identityKeyBackupIv: data.identityKeyBackupIv,
        },
      });

      if (data.preKeys.length > 0) {
        await tx.preKey.createMany({
          data: data.preKeys.map((key) => ({
            userId,
            keyId: key.keyId,
            publicKey: key.publicKey,
          })),
        });
      }
    });

    return { success: true };
  }

  async getOwnKeys(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        identityKeyPublic: true,
        encryptedIdentityKeyBackup: true,
        identityKeyBackupSalt: true,
        identityKeyBackupIv: true,
      },
    });
  }

  async fetchKeys(targetUserId: string) {
    return this.prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({
        where: { id: targetUserId },
        select: { identityKeyPublic: true },
      });

      if (!user?.identityKeyPublic) return null;

      const preKey = await tx.preKey.findFirst({
        where: { userId: targetUserId },
        orderBy: { keyId: 'asc' },
      });

      if (preKey) {
        await tx.preKey.delete({ where: { id: preKey.id } });
      }

      return {
        identityKeyPublic: user.identityKeyPublic,
        preKey: preKey
          ? { keyId: preKey.keyId, publicKey: preKey.publicKey }
          : null,
      };
    });
  }
}
