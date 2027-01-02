/**
 * Shared contracts for HUB social, notices, KYC, Mana Fresh, search/discovery,
 * governance, sports live scoring, and schools/colleges education portals.
 */

export interface SocialPostSummary {
  id: number;
  title?: string | null;
  content: string;
  postType?: string | null;
  type?: string | null;
  visibility?: string | null;
  priority?: string | null;
  official?: boolean;
  pinned?: boolean;
  authorName?: string | null;
  communityName?: string | null;
  communityId?: number | null;
  likesCount?: number;
  commentsCount?: number;
  likedByCurrentUser?: boolean;
  createdAt?: string | null;
}

export interface CreateSocialPostRequest {
  title?: string;
  content: string;
  type?: string;
  visibility?: "PUBLIC" | "COMMUNITY" | "GROUP" | "PRIVATE";
}

export interface SocialGroupSummary {
  id: number;
  name: string;
  description?: string | null;
  category?: string | null;
  memberCount?: number | null;
  joined?: boolean;
}

export interface ChatContactSummary {
  id: number;
  name: string;
  role?: string | null;
  avatarInitials?: string | null;
  isOnline?: boolean;
  isVerified?: boolean;
  lastSeenAt?: string | null;
}

export interface ChatConversationSummary {
  id: number;
  title?: string | null;
  type?: string | null;
  isGroup?: boolean;
  contact?: ChatContactSummary | null;
  lastMessage?: string | null;
  lastMessageAt?: string | null;
  unreadCount?: number;
  updatedAt?: string | null;
}

export interface ChatMessageSummary {
  id: number;
  conversationId?: number;
  senderId?: number;
  senderName?: string | null;
  type?: string | null;
  content: string;
  createdAt?: string | null;
}

export interface CommMemberSummary {
  userId: number;
  fullName: string;
  role?: string | null;
  flatNo?: string | null;
  isOnline?: boolean;
  lastSeenAt?: string | null;
}

export interface CommAttachmentSummary {
  id: string;
  fileName?: string | null;
  mimeType: string;
  url?: string | null;
  thumbnailUrl?: string | null;
  sizeBytes?: number;
}

export interface CommReactionSummary {
  emoji: string;
  count: number;
  reactedByMe: boolean;
}

export interface CommConversationSummary {
  id: string;
  legacyId?: number | null;
  communityId?: number | null;
  scope?: string | null;
  type: string;
  title?: string | null;
  description?: string | null;
  contextType?: string | null;
  contextId?: string | null;
  broadcastOnly?: boolean;
  isGroup: boolean;
  isMuted?: boolean;
  isArchived?: boolean;
  isPinned?: boolean;
  lastMessageSeq: number;
  lastMessagePreview?: string | null;
  lastMessageAt?: string | null;
  unreadCount: number;
  memberCount: number;
  directPeer?: CommMemberSummary | null;
  members?: CommMemberSummary[];
}

export interface CommMessageSummary {
  id: string;
  conversationId: string;
  seqNo: number;
  senderId: number;
  senderName: string;
  clientMessageId?: string | null;
  messageType: string;
  content?: string | null;
  replyToMessageId?: string | null;
  isEdited?: boolean;
  isDeleted?: boolean;
  isPinned?: boolean;
  isStarredByMe?: boolean;
  attachments?: CommAttachmentSummary[];
  reactions?: CommReactionSummary[];
  createdAt: string;
}

export interface CommMessagePageSummary {
  messages: CommMessageSummary[];
  nextBeforeSeq?: number | null;
  hasMore: boolean;
  latestSeq: number;
}

export interface CommSendMessageRequest {
  messageType?: string;
  content?: string;
  clientMessageId?: string;
  replyToMessageId?: string;
  metadata?: Record<string, unknown>;
}

export interface CommContextThreadRequest {
  contextType: string;
  contextId: string;
  title: string;
  participantUserIds?: number[];
  communityId?: number;
}

export interface CommunityNoticeSummary {
  id: number;
  title: string;
  content: string;
  category?: string | null;
  priority?: string | null;
  pinned?: boolean;
  requiresAcknowledgement?: boolean;
  acknowledged?: boolean;
  publishedAt?: string | null;
  createdAt?: string | null;
  authorName?: string | null;
}

export interface CreateCommunityNoticeRequest {
  title: string;
  content: string;
  category?: string;
  priority?: "NORMAL" | "HIGH" | "URGENT";
  pinned?: boolean;
  requiresAcknowledgement?: boolean;
}

export interface KycStatusRecord {
  id?: number;
  userId?: number;
  communityId?: number | null;
  verificationType?: string | null;
  idType?: string | null;
  idNumberLast4?: string | null;
  status?: string | null;
  rejectionReason?: string | null;
  verifiedAt?: string | null;
  createdAt?: string | null;
}

export interface FreshProductSummary {
  id: number;
  name: string;
  sku?: string | null;
  packSize?: string | null;
  price: number;
  freshCategory?: string | null;
  availableStock?: number | null;
  inStock?: boolean;
  imageUrl?: string | null;
}

export interface FreshOrderSummary {
  id: number;
  orderNumber?: string | null;
  status?: string | null;
  totalAmount?: number | null;
  deliverySlot?: string | null;
  createdAt?: string | null;
}

export interface UnifiedSearchResultItem {
  id: string;
  communityId?: number | null;
  module: string;
  title: string;
  subtitle?: string | null;
  description?: string | null;
  imageUrl?: string | null;
  tags?: string[];
  deepLinkType?: string | null;
  deepLinkId?: string | null;
  rank?: number;
}

export interface UnifiedSearchResponse {
  results: UnifiedSearchResultItem[];
  facets: Record<string, number>;
  total: number;
  page: number;
  size: number;
}

export interface InterCommunityDirectoryItem {
  id: number;
  name: string;
  type: string;
  subtype?: string | null;
  city?: string | null;
  state?: string | null;
  area?: string | null;
  connectionStatus: string;
  linkId?: number | null;
}

export interface GovernanceProposalSummary {
  id: number;
  title: string;
  description?: string | null;
  status?: string | null;
  yesVotes?: number;
  noVotes?: number;
  abstainVotes?: number;
  quorumRequired?: number | null;
  votingEndsAt?: string | null;
}

export interface GovernanceMeetingSummary {
  id: number;
  title: string;
  meetingType?: string | null;
  scheduledAt?: string | null;
  location?: string | null;
  status?: string | null;
}

export interface LiveMatchState {
  matchId: number;
  sport?: string | null;
  status?: string | null;
  teamAName?: string | null;
  teamBName?: string | null;
  teamAScore?: string | null;
  teamBScore?: string | null;
  currentInnings?: number | null;
  overs?: string | null;
  summary?: string | null;
  version?: number | null;
}

export interface BallEventPayload {
  matchId: number;
  inningsNumber: number;
  runsScored: number;
  isWicket?: boolean;
  isExtra?: boolean;
  extraType?: string;
  commentary?: string;
  expectedVersion?: number;
}

export interface EducationInstitutionSummary {
  id: number;
  name: string;
  code?: string | null;
  institutionType?: string | null;
  city?: string | null;
  status?: string | null;
}

export interface EducationStudentSummary {
  id: number;
  givenName?: string | null;
  familyName?: string | null;
  fullName?: string | null;
  admissionNumber?: string | null;
  status?: string | null;
}

export interface EducationBranchSummary {
  id: number;
  name: string;
  code?: string | null;
}

export interface EducationCourseSummary {
  id: number;
  title?: string | null;
  name?: string | null;
  code?: string | null;
}

export type CalendarType =
  | "MY_CALENDAR"
  | "FAMILY_CALENDAR"
  | "COMMUNITY_CALENDAR"
  | "SPORTS_CALENDAR"
  | "PAYMENT_DUES"
  | "APPOINTMENT_CALENDAR"
  | "STAFF_SCHEDULE"
  | "TRIP_EVENT_CALENDAR";

export interface CalendarEventDto {
  id: string;
  title: string;
  description?: string | null;
  location?: string | null;
  startTime: string;
  endTime: string;
  allDay: boolean;
  timezone: string;
  calendarType: CalendarType;
  eventSource: string;
  sourceId: string;
  color: string;
  isCancelled: boolean;
  hasReminder: boolean;
  deepLinkType: string;
  deepLinkId: string;
  metadata?: Record<string, unknown> | null;
}

export interface PersonalEventRequest {
  title: string;
  description?: string;
  location?: string;
  startTime: string;
  endTime: string;
  allDay?: boolean;
  timezone?: string;
  calendarType: CalendarType;
  rrule?: string;
  color?: string;
}

export interface CalendarReminderRequest {
  eventSource: string;
  sourceId: string;
  minutesBefore: number;
  eventStartTime: string;
}

export interface FamilyCalendarMemberSummary {
  id: number;
  familyId: number;
  userId: number;
  role?: string | null;
}

export type CalendarDomain =
  | "EVENT"
  | "POOJA"
  | "SPORTS"
  | "ACADEMY"
  | "TRIP"
  | "GOVERNANCE"
  | "GROUP_BUY_PICKUP"
  | "BOOKING"
  | "PAYMENT"
  | "MAINTENANCE"
  | "COMMUNITY_MARKET";

export interface ManaCalendarEventItem {
  id: string;
  domain: CalendarDomain;
  title: string;
  description?: string | null;
  location?: string | null;
  startTime: string;
  endTime: string;
  isAllDay: boolean;
  priority: "CRITICAL" | "HIGH" | "NORMAL" | "LOW";
  badge?: string | null;
  color: string;
  icon: string;
  organizerName?: string | null;
  targetRoute: string;
  actionLabel: string;
  isMyItem: boolean;
  googleCalendarUrl?: string | null;
}

export interface CreateManaCalendarEventRequest {
  domain: CalendarDomain;
  title: string;
  description?: string;
  location?: string;
  startTime: string;
  endTime: string;
  isAllDay?: boolean;
  priority?: "CRITICAL" | "HIGH" | "NORMAL" | "LOW";
  badge?: string;
  targetRoute?: string;
  actionLabel?: string;
  organizerName?: string;
  targetTower?: string;
}

export interface CalendarMonthSummary {
  yearMonth: string;
  dateCounts: Record<string, number>;
  dateDomains: Record<string, string[]>;
  totalEvents: number;
}
