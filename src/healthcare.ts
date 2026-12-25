export interface HealthcareDiagnosticsSla {
  id: number;
  communityId: number;
  partnerId: number;
  partnerName: string;
  testCategory: string;
  slaHours: number;
  reportDueAt: string;
  reportDeliveredAt?: string | null;
  orderId: number;
  patientUserId: number;
  breach?: boolean;
  breachNotified?: boolean;
  escalated?: boolean;
  escalatedAt?: string | null;
  notes?: string | null;
  createdAt?: string;
}

export type HealthcareDiagnosticsStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'DELIVERED' | 'CANCELLED';

export interface HealthcareDoctorUtilization {
  id: number;
  communityId: number;
  doctorId: number;
  slotDate: string;
  totalSlots: number;
  bookedSlots: number;
  attendedSlots: number;
  noShowSlots: number;
  cancelledSlots: number;
  calculatedAt?: string;
}

export interface HealthcareUtilizationSummary {
  [key: string]: number | string | null | undefined;
}

export interface HealthcareReferral {
  id: number;
  communityId: number;
  referringDoctorId: number;
  patientUserId: number;
  referredToName: string;
  referredToType: string;
  specialization?: string | null;
  reason: string;
  urgency?: string | null;
  referralDate?: string;
  appointmentBooked?: boolean;
  appointmentDate?: string | null;
  outcomeNotes?: string | null;
  feedbackToReferrer?: string | null;
  status: string;
  createdAt?: string;
}

export interface HealthcareAppointmentNoShow {
  id: number;
  communityId: number;
  appointmentId: number;
  doctorId: number;
  patientUserId: number;
  noShowAt?: string;
  feeCharged?: number | string | null;
  feeWaived?: boolean;
  waiverReason?: string | null;
  reviewedBy?: number | null;
  notes?: string | null;
  createdAt?: string;
}

export interface HealthcareProviderCredential {
  id: number;
  communityId: number;
  providerId: number;
  credentialType: string;
  issuedBy?: string | null;
  issuedDate?: string | null;
  expiryDate: string;
  verified?: boolean;
  verifiedBy?: number | null;
  verifiedAt?: string | null;
}

export interface HealthFamilyMemberItem {
  id: number;
  patientUuid: string;
  fullName: string;
  relationship: 'SELF' | 'SPOUSE' | 'CHILD' | 'PARENT' | 'DEPENDENT';
  dateOfBirth?: string | null;
  gender?: string | null;
  bloodGroup?: string | null;
}

export interface HealthCareJourneyStepItem {
  stage: string;
  label: string;
  completed: boolean;
  completedAt?: string | null;
}

export interface HealthCareJourneyItem {
  id: number;
  careJourneyUuid: string;
  patientId: string;
  appointmentUuid?: string | null;
  currentStage: string;
  steps: HealthCareJourneyStepItem[];
  startedAt?: string | null;
  updatedAt?: string | null;
}

export interface HealthMedicalRecordItem {
  id: number;
  patientId: string;
  doctorId?: number | null;
  recordType: 'PRESCRIPTION' | 'LAB_REPORT' | 'VACCINATION' | 'ALLERGY' | 'CONDITION' | 'DISCHARGE_SUMMARY';
  title: string;
  recordDate: string;
  clinicalNotes?: string | null;
  documentFileUrl?: string | null;
}

export interface BiomarkerReferenceRange {
  rangeTier: string;
  sex: string;
  lowValue?: number | null;
  highValue?: number | null;
  unit: string;
  sourceName: string;
  clinicalContext?: string | null;
}

export interface BiomarkerCatalogItem {
  code: string;
  name: string;
  category: string;
  defaultUnit: string;
  fhirLoincCode?: string | null;
  educationalSummary?: string | null;
  referenceRanges: BiomarkerReferenceRange[];
}

export interface ExtractedMeasurement {
  biomarkerCode: string;
  biomarkerName: string;
  category: string;
  numericValue: number;
  unit: string;
  labReferenceLow?: number | null;
  labReferenceHigh?: number | null;
  labReferenceText?: string | null;
  statusFlag: string;
  confidence: string;
  needsVerification: boolean;
  rawLine?: string | null;
}

export interface ReportExtraction {
  extractionUuid: string;
  patientId: string;
  medicalRecordId?: number | null;
  sourceFilename?: string | null;
  sourceMimeType?: string | null;
  labName?: string | null;
  reportDate?: string | null;
  status: 'PENDING_VERIFICATION' | 'CONFIRMED' | 'REJECTED' | string;
  extractedMeasurements: ExtractedMeasurement[];
  warnings: string[];
  createdAt?: string | null;
  verifiedAt?: string | null;
}

export interface BiomarkerObservation {
  id: number;
  observationUuid: string;
  patientId: string;
  medicalRecordId?: number | null;
  biomarkerCode: string;
  biomarkerName: string;
  category: string;
  numericValue: number;
  unit: string;
  labReferenceLow?: number | null;
  labReferenceHigh?: number | null;
  labReferenceText?: string | null;
  referenceSource?: string | null;
  statusFlag: 'LOW' | 'NORMAL' | 'HIGH' | 'CRITICAL_LOW' | 'CRITICAL_HIGH' | 'UNSPECIFIED' | string;
  labName?: string | null;
  observedDate: string;
  verifiedByResident: boolean;
  notes?: string | null;
}

export interface BiomarkerTrend {
  patientId: string;
  definition: BiomarkerCatalogItem;
  points: BiomarkerObservation[];
  latest?: BiomarkerObservation | null;
  previous?: BiomarkerObservation | null;
  deltaFromPrevious?: number | null;
  percentChange?: number | null;
  trendDirection: string;
  trendExplanation: string;
}

export interface ReportComparisonRow {
  biomarkerCode: string;
  biomarkerName: string;
  category: string;
  unit: string;
  baselineValue?: number | null;
  baselineStatus?: string | null;
  comparisonValue?: number | null;
  comparisonStatus?: string | null;
  delta?: number | null;
  percentChange?: number | null;
  direction: string;
}

export interface CompareReportsResponse {
  patientId: string;
  baselineDate: string;
  comparisonDate: string;
  rows: ReportComparisonRow[];
  missingInBaseline: string[];
  missingInComparison: string[];
}

export interface MedicationSupplement {
  id: number;
  itemUuid: string;
  patientId: string;
  itemType: 'MEDICATION' | 'SUPPLEMENT' | string;
  name: string;
  dosage?: string | null;
  frequency?: string | null;
  scheduleTime?: string | null;
  startDate: string;
  endDate?: string | null;
  prescribedBy?: string | null;
  linkedRecordId?: number | null;
  reminderEnabled: boolean;
  isActive: boolean;
  notes?: string | null;
}

export interface ConsentGrant {
  grantUuid: string;
  patientId: string;
  ownerUserId: number;
  granteeUserId?: number | null;
  granteeName: string;
  granteeRole: string;
  allowedScopes: string[];
  purpose: string;
  validFrom: string;
  validUntil?: string | null;
  revoked: boolean;
  revokedAt?: string | null;
}

export interface HealthAccessLogEntry {
  id: number;
  accessorId: number;
  accessorType: string;
  recordType: string;
  recordId: string;
  accessPurpose?: string | null;
  accessedAt?: string | null;
}

export interface SharedPatientRecords {
  grantUuid: string;
  patientId: string;
  patientName: string;
  grantedScopes: string[];
  purpose: string;
  validUntil?: string | null;
  biomarkers: BiomarkerObservation[];
  medications: MedicationSupplement[];
  medicalRecords: HealthMedicalRecordItem[];
}

export interface OverviewNextStep {
  id: string;
  title: string;
  description: string;
  actionType: string;
}

export interface HealthOverview {
  patientId: string;
  patientName: string;
  recordsCount: number;
  upcomingAppointmentsCount: number;
  activeCareJourneysCount: number;
  biomarkersTrackedCount: number;
  activeMedicationsCount: number;
  activeConsentsCount: number;
  latestRecord?: HealthMedicalRecordItem | null;
  recentMeasurements: BiomarkerObservation[];
  nextSteps: OverviewNextStep[];
}

export interface HealthAiSession {
  sessionUuid: string;
  patientId: string;
  title?: string | null;
  aiConsentAcked: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface HealthAiSourceCitation {
  sourceType: string;
  title: string;
  date?: string | null;
  detail?: string | null;
}

export interface HealthAiMessage {
  id: number;
  role: 'USER' | 'ASSISTANT' | string;
  content: string;
  sources: HealthAiSourceCitation[];
  missingDataNotes?: string | null;
  safetyNotice?: string | null;
  createdAt: string;
}

export interface HealthExportBundle {
  exportedAt: string;
  patientId: string;
  patientName: string;
  medicalRecords: HealthMedicalRecordItem[];
  biomarkerObservations: BiomarkerObservation[];
  medicationsAndSupplements: MedicationSupplement[];
  consentGrants: ConsentGrant[];
  accessLogs: HealthAccessLogEntry[];
}
