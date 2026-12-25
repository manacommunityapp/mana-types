export type CrmStage =
  | "NEW"
  | "CONTACTED"
  | "QUALIFIED"
  | "SITE_VISIT"
  | "NEGOTIATION"
  | "CLOSED"
  | "LOST";

export type CrmCallOutcome = "CONNECTED" | "MISSED" | "BUSY";

export type CrmApprovalStatus = "PENDING_APPROVAL" | "APPROVED" | "REJECTED";

export interface CrmTag {
  id: number;
  name: string;
  color: string;
}

export interface CrmActivity {
  id: number;
  activityType: string;
  note: string;
  createdBy?: string | null;
  callOutcome?: CrmCallOutcome | null;
  callDurationMin?: number | null;
  createdAt: string;
}

export interface CrmLead {
  id: number;
  leadName: string;
  email?: string | null;
  phone?: string | null;
  source: string;
  stage: CrmStage;
  leadType: string;
  budgetLakhs: number;
  budgetDisplay?: string | null;
  assignedTo?: string | null;
  daysInStage: number;
  daysTotal: number;
  aiScore: number;
  followUpAt?: string | null;
  followUpNote?: string | null;
  createdAt: string;
  updatedAt: string;
  tags?: CrmTag[];
  activities?: CrmActivity[];
  approvalStatus?: CrmApprovalStatus | null;
  approvalReason?: string | null;
  approvalComment?: string | null;
  pipelineId?: number | null;
  projectName?: string | null;
  unitId?: number | null;
  unitNumber?: string | null;
  portalLeadId?: string | null;
  engagementScoreBoost?: number;
}

export interface CreateCrmLeadRequest {
  leadName: string;
  email?: string;
  phone?: string;
  source?: string;
  leadType?: string;
  budgetLakhs?: number;
  budgetDisplay?: string;
  assignedTo?: string;
  pipelineId?: number;
  projectName?: string;
  unitId?: number;
  unitNumber?: string;
}

export interface CrmLeadPage {
  content: CrmLead[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface CrmDocument {
  id: number;
  leadId: number;
  fileName: string;
  fileUrl: string;
  fileSize?: number | null;
  mimeType?: string | null;
  uploadedBy?: string | null;
  createdAt: string;
}

export interface CrmEmailTemplate {
  id: number;
  name: string;
  subject: string;
  body: string;
  createdBy?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CrmEmailCampaign {
  id: number;
  subject: string;
  bodyHtml?: string;
  filterStage?: string | null;
  filterSource?: string | null;
  filterTagId?: number | null;
  sentCount: number;
  createdBy: string;
  sentAt: string;
}

export interface CrmDripStep {
  id?: number;
  delayDays: number;
  subject: string;
  bodyHtml: string;
}

export interface CrmDripSequence {
  id?: number;
  name: string;
  triggerStage: string;
  active: boolean;
  steps: CrmDripStep[];
}

export interface CrmSalesTarget {
  id: number;
  agentName: string;
  periodMonth: number;
  periodYear: number;
  targetLeadsClosed: number;
  targetRevenueLakhs: number;
  actualLeadsClosed: number;
  actualRevenueLakhs: number;
  closedPct: number;
  revenuePct: number;
}

export interface CrmLeaderboardEntry {
  rank: number;
  agent: string;
  closedLeads: number;
  revenueLakhs: number;
  totalLeads: number;
  score: number;
}

export interface CrmAnalytics {
  totalLeads: number;
  overallConversionPct: number;
  avgDaysTotal: number;
  hotLeads: number;
  funnel: Array<{ stage: string; count: number; pct: number }>;
  sourceBreakdown: Record<string, number>;
  stageVelocity: Record<string, number>;
  agentStats: Array<{
    agent: string;
    totalLeads: number;
    closed: number;
    inNegotiation: number;
    avgScore: number;
    pipelineLakhs: number;
  }>;
  leaderboard?: CrmLeaderboardEntry[];
  callOutcomes?: Array<{ outcome: CrmCallOutcome | string; count: number }>;
  hourlyActivity?: Array<{ hour: number; count: number }>;
  forecast?: {
    weightedRevenueLakhs: number;
    totalPipelineLeads: number;
    byStage: Array<{
      stage: string;
      leads: number;
      probabilityPct: number;
      weightedRevenueLakhs: number;
    }>;
  };
}

export interface CrmInboundConfig {
  id: number;
  apiKey: string;
  agentPool: string[];
  rrIndex: number;
  totalInboundLeads: number;
  autoWhatsappEnabled?: boolean;
  autoWhatsappTemplate?: string | null;
}

export interface CrmInboundLeadRequest {
  name: string;
  phone?: string;
  email?: string;
  budgetLakhs?: number;
  propertyType?: string;
  portal?: string;
  portalLeadId?: string;
}

export interface CrmImportResult {
  created: number;
  duplicates: number;
  errors: number;
  errorMessages: string[];
}

export interface CrmBroker {
  id?: number;
  brokerName: string;
  firmName?: string | null;
  phone?: string | null;
  email?: string | null;
  commissionRate: number;
  totalLeads?: number;
  closedLeads?: number;
  totalCommissionLakhs?: number;
}

export interface CrmBrokerCommission {
  id: number;
  brokerId: number;
  brokerName: string;
  firmName?: string | null;
  leadId: number;
  leadName: string;
  budgetLakhs: number;
  leadStage: string;
  commissionRate: number;
  commissionLakhs: number;
  status: string;
  paidAt?: string | null;
  paymentReference?: string | null;
  paymentMethod?: string | null;
  glVoucherNumber?: string | null;
  createdAt: string;
}

export interface CrmPipelineStageDef {
  key: string;
  label: string;
  probabilityPct: number;
}

export interface CrmPipeline {
  id?: number;
  name: string;
  projectName?: string | null;
  pipelineType: string;
  defaultPipeline: boolean;
  stages: CrmPipelineStageDef[];
}

export interface CrmUnit {
  id?: number;
  projectName: string;
  tower: string;
  floorNumber: number;
  unitNumber: string;
  configuration: string;
  carpetAreaSqft: number;
  basePriceLakhs: number;
  status: "AVAILABLE" | "SOFT_HOLD" | "BOOKED" | "SOLD";
  heldByLeadId?: number | null;
  holdExpiresAt?: string | null;
}

export interface CrmSiteVisit {
  id?: number;
  leadId: number;
  leadName?: string;
  unitId?: number | null;
  unitNumber?: string | null;
  projectName?: string | null;
  agentName?: string | null;
  scheduledAt: string;
  durationMin?: number;
  status?: "SCHEDULED" | "COMPLETED" | "CANCELLED" | "NO_SHOW";
  notes?: string | null;
  feedback?: string | null;
}

export interface CrmCostSheet {
  leadId: number;
  leadName: string;
  unitNumber?: string | null;
  projectName?: string | null;
  basePriceLakhs: number;
  floorRiseLakhs: number;
  amenitiesAndParkingLakhs: number;
  taxableValueLakhs: number;
  gstPct: number;
  gstLakhs: number;
  stampDutyPct: number;
  stampDutyLakhs: number;
  registrationLakhs: number;
  totalAllInclusiveLakhs: number;
  paymentPlan: Array<{
    milestone: string;
    percentage: number;
    amountLakhs: number;
  }>;
}

export interface CrmPrelaunchRegistration {
  id?: number;
  projectName: string;
  fullName: string;
  phone: string;
  email?: string | null;
  preferredConfig?: string | null;
  budgetLakhs: number;
  source?: string;
  status?: "REGISTERED" | "INVITED" | "CONVERTED";
  convertedLeadId?: number | null;
  notes?: string | null;
  createdAt?: string;
}

export interface CrmWorkflowRule {
  id?: number;
  name: string;
  triggerEvent: "LEAD_CREATED" | "STAGE_CHANGED" | "SITE_VISIT_SCHEDULED" | "STALE_ALERT";
  conditionStage?: string | null;
  conditionMinBudgetLakhs?: number | null;
  actionType: "SEND_WHATSAPP" | "SEND_EMAIL" | "ASSIGN_AGENT" | "LOG_TASK";
  actionConfig?: Record<string, unknown>;
  active: boolean;
  executionCount?: number;
}

export interface CrmReportQuery {
  stages?: string[];
  sources?: string[];
  tagId?: number;
  projectName?: string;
  minBudgetLakhs?: number;
  maxBudgetLakhs?: number;
  minScore?: number;
}

export interface CrmReportQueryResult {
  totalMatched: number;
  totalBudgetLakhs: number;
  avgScore: number;
  rows: CrmLead[];
}

export interface CrmBrokerPortalSummary {
  broker: CrmBroker;
  activeReferrals: number;
  closedReferrals: number;
  pendingCommissionLakhs: number;
  approvedCommissionLakhs: number;
  paidCommissionLakhs: number;
  leads: CrmLead[];
  commissions: CrmBrokerCommission[];
}

