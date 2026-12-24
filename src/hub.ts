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

export interface ChatConversationSummary {
  id: number;
  title?: string | null;
  type?: string | null;
  lastMessage?: string | null;
  updatedAt?: string | null;
}

export interface ChatMessageSummary {
  id: number;
  conversationId?: number;
  senderId?: number;
  senderName?: string | null;
  content: string;
  createdAt?: string | null;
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
