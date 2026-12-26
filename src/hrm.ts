export type HrmRole = "HR_ADMIN" | "HR_MANAGER" | "MANAGER" | "EMPLOYEE";

export interface HrOrganizationSummary {
  id: number;
  organizationName: string;
  organizationType: string;
  status?: string;
  /** The signed-in person's highest HR role in this organisation. Empty when they do not work there. */
  myRole?: HrmRole | null;
}

export interface HrEmployeeSummary {
  id: number;
  employeeCode: string;
  firstName: string;
  lastName?: string;
  workEmail?: string;
  departmentName?: string;
  designationName?: string;
  employmentType?: string;
  employmentStatus: string;
  joiningDate?: string;
}

export interface HrDashboardData {
  totalEmployees: number;
  activeEmployees: number;
  onLeaveToday?: number;
  presentToday?: number;
  absentToday?: number;
  pendingLeaveRequests?: number;
  openHelpdeskTickets?: number;
  expiringDocuments?: number;
}

export interface HrAttendanceRecord {
  id: number;
  attendanceDate: string;
  firstCheckIn?: string;
  lastCheckOut?: string;
  totalWorkMinutes: number;
  overtimeMinutes?: number;
  attendanceStatus: string;
  remarks?: string;
}

export interface HrLeaveType {
  id: number;
  leaveName: string;
  leaveCode: string;
  annualQuota?: number;
}

export interface HrLeaveBalance {
  id?: number;
  leaveTypeId?: number;
  leaveTypeName: string;
  totalBalance: number;
  usedBalance: number;
  remainingBalance: number;
}

export interface HrLeaveRequest {
  id: number;
  employeeName?: string;
  employeeCode?: string;
  leaveTypeName?: string;
  fromDate: string;
  toDate: string;
  totalDays: number;
  reason?: string;
  approvalStatus: "PENDING" | "APPROVED" | "REJECTED" | "CANCELLED" | string;
  approverRemarks?: string;
  createdAt?: string;
}

export interface HrEmployeeShift {
  id: number;
  shiftDate: string;
  shiftName?: string;
  startTime?: string;
  endTime?: string;
  status: string;
}

export interface HrPageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  page?: number;
}

// ── Mana Workforce 360 ────────────────────────────────────────────────

export interface MwPassportSkill {
  id: number;
  skillName: string;
  category?: string;
  proficiency: "BEGINNER" | "INTERMEDIATE" | "EXPERT";
  yearsExp?: number;
  isVerified: boolean;
  verifiedBy?: string;
  createdAt: string;
}

export interface MwPassportCertification {
  id: number;
  name: string;
  issuingBody?: string;
  issueDate?: string;
  expiryDate?: string;
  credentialUrl?: string;
  isVerified: boolean;
  createdAt: string;
}

export interface MwPassportWorkHistory {
  id: number;
  employerName: string;
  role?: string;
  startDate?: string;
  endDate?: string;
  isCurrent: boolean;
  isManaVerified: boolean;
  createdAt: string;
}

export interface MwSkillPassport {
  id: number;
  manaUserId: number;
  isPublic: boolean;
  bio?: string;
  location?: string;
  preferredRoles?: string;
  availability: "FULL_TIME" | "PART_TIME" | "GIG" | "UNAVAILABLE";
  skills: MwPassportSkill[];
  certifications: MwPassportCertification[];
  workHistory: MwPassportWorkHistory[];
  createdAt: string;
  updatedAt: string;
}

export type MwPayType = "HOURLY" | "DAILY" | "FIXED";
export type MwPoolListingStatus = "OPEN" | "FILLED" | "CLOSED";
export type MwPoolApplicationStatus = "APPLIED" | "ACCEPTED" | "REJECTED" | "WITHDRAWN";

export interface MwPoolListing {
  id: number;
  organizationId?: number;
  title: string;
  description?: string;
  requiredSkills?: string;
  shiftDate: string;
  shiftStart: string;
  shiftEnd: string;
  location?: string;
  payRate?: number;
  payType: MwPayType;
  maxWorkers: number;
  acceptedCount: number;
  status: MwPoolListingStatus;
  createdBy?: number;
  createdAt?: string;
}

export interface MwPoolApplication {
  id: number;
  listingId?: number;
  manaUserId: number;
  passportId?: number;
  status: MwPoolApplicationStatus;
  workerNote?: string;
  employerNote?: string;
  appliedAt: string;
  respondedAt?: string;
}

export interface MwEngagementContract {
  id: number;
  applicationId?: number;
  termsSummary?: string;
  workerConsented: boolean;
  consentedAt?: string;
  hoursWorked?: number;
  amountDue?: number;
  status: "ACTIVE" | "COMPLETED" | "CANCELLED" | string;
  completedAt?: string;
}

export type MwJobStatus = "ACTIVE" | "PAUSED" | "CLOSED";
export type MwJobApplicationStatus = "APPLIED" | "SHORTLISTED" | "REJECTED" | "OFFERED" | "WITHDRAWN";

export interface MwJobListing {
  id: number;
  organizationId?: number;
  title: string;
  description?: string;
  employmentType: string;
  location?: string;
  isRemote: boolean;
  salaryMin?: number;
  salaryMax?: number;
  requiredSkills?: string;
  experienceYears?: number;
  status: MwJobStatus;
  expiresAt?: string;
  createdBy?: number;
  createdAt: string;
}

export interface MwJobApplication {
  id: number;
  jobId: number;
  jobTitle?: string;
  manaUserId: number;
  passportId?: number;
  coverNote?: string;
  status: MwJobApplicationStatus;
  appliedAt: string;
  respondedAt?: string;
  employerNote?: string;
}

export interface MwDutyHandover {
  id: number;
  organizationId: number;
  shiftAssignmentId?: number;
  handoverFromId?: number;
  handoverToId?: number;
  location?: string;
  notes?: string;
  pendingTasks?: string;
  equipmentStatus?: string;
  incidentFlag: boolean;
  incidentDesc?: string;
  acknowledged: boolean;
  acknowledgedAt?: string;
  createdAt: string;
}

export interface MwOperationalAssignment {
  id: number;
  organizationId: number;
  sourceModule: string;
  sourceRefId: number;
  employeeId: number;
  assignmentType?: string;
  status: string;
  assignedAt: string;
  startedAt?: string;
  completedAt?: string;
  incentiveAmount?: number;
  performanceScore?: number;
  notes?: string;
}

export interface MwIntegrationConfig {
  id: number;
  organizationId: number;
  freshEnabled: boolean;
  homesEnabled: boolean;
  sportsEnabled: boolean;
  baseDeliveryPay: number;
  perKmRate: number;
  onTimeBonus: number;
}

export interface MwFreshAssignment {
  id: number;
  freshOrderId: string;
  pickupLocation?: string;
  dropLocation?: string;
  estimatedKm?: number;
  actualKm?: number;
  onTime?: boolean;
  basePay: number;
  kmBonus: number;
  timeBonus: number;
  totalIncentive: number;
  operationalAssignment: {
    id: number;
    employeeId: number;
    status: string;
    incentiveAmount?: number;
    performanceScore?: number;
    assignedAt: string;
    completedAt?: string;
  };
  createdAt: string;
}

export interface MwForecastConfig {
  id: number;
  organizationId: number;
  horizonWeeks: number;
  minWorkersPerShift: number;
  peakDayMultiplier: number;
  sourceModules: string;
  autoSnapshotEnabled: boolean;
}

export interface MwForecastSnapshot {
  id: number;
  organizationId: number;
  weekStartDate: string;
  sourceModule: string;
  demandUnits: number;
  fulfilledUnits: number;
  gapUnits?: number;
  avgPayRate?: number;
  workerCount: number;
  notes?: string;
  snapshotAt: string;
}

export interface MwForecastProjection {
  id: number;
  projectedWeek: string;
  sourceModule: string;
  projectedDemand: number;
  confidencePct: number;
}

export interface MwForecastSummary {
  config: MwForecastConfig;
  recentSnapshots: MwForecastSnapshot[];
  projections: MwForecastProjection[];
  gapByModule: Record<string, number>;
}
