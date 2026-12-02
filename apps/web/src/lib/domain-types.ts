export type PrivacyVisibility = "EVERYONE" | "CONTACTS" | "NOBODY";

export interface BusinessListing {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  imageUrl?: string | null;
  category?: string | null;
  inStock: boolean;
}

export interface PaymentRequest {
  id: string;
  amount: number;
  currency: string;
  description: string;
  status: "PENDING" | "PAID" | "CANCELLED";
  customerName?: string | null;
  createdAt: string;
  paidAt?: string | null;
}

export interface Appointment {
  id: string;
  title: string;
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";
  clientName?: string | null;
  notes?: string | null;
  scheduledAt: string;
  durationMinutes: number;
}

export interface ChatMember {
  userId: string;
  identityKeyPublic?: string | null;
  user?: {
    accountType?: "PERSONAL" | "BUSINESS";
    profile?: {
      username?: string | null;
      fullName?: string | null;
      businessName?: string | null;
      businessCategory?: string | null;
      businessDescription?: string | null;
      businessHours?: string | null;
      businessWebsite?: string | null;
      businessUpiId?: string | null;
      avatarUrl?: string | null;
    } | null;
  } | null;
}

export interface ChatSummary {
  id: string;
  isGroup: boolean;
  name?: string | null;
  members: ChatMember[];
  updatedAt: string;
  lastMessage?: string | null;
}

export interface ChatRoomInfo {
  id: string;
  isGroup: boolean;
  name?: string | null;
  members: ChatMember[];
}

export interface ChatMessage {
  id: string;
  chatId: string;
  senderId: string;
  content: string | null;
  attachmentUrl?: string | null;
  isEncrypted: boolean;
  createdAt: string;
  expiresAt?: string | null;
  displayContent?: string | null;
  displayAttachmentUrl?: string;
  displayMediaType?: string;
  displayFileName?: string;
}

export interface StoryItem {
  id: string;
  mediaUrl: string;
  user?: {
    profile?: {
      username?: string | null;
      avatarUrl?: string | null;
    } | null;
  } | null;
}

export interface SearchProfile {
  id: string;
  userId: string;
  username: string;
  fullName?: string | null;
  avatarUrl?: string | null;
  accountType?: "PERSONAL" | "BUSINESS";
  businessName?: string | null;
}

export interface SharedListingPayload {
  id?: string;
  title: string;
  price: number;
  currency?: string;
  imageUrl?: string | null;
  description: string;
  category?: string | null;
}

export interface SharedPaymentPayload {
  id: string;
  amount: number;
  currency: string;
  description: string;
  status?: string;
}

export interface SharedMeetingPayload {
  id: string;
  title: string;
  scheduledAt: string;
  durationMinutes: number;
}

export interface MessageCreatePayload {
  content: string;
  isEncrypted: boolean;
  ttl?: number;
}
