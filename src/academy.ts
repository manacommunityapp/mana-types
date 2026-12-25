export type AcademyLearningType =
  | "WORKSHOP"
  | "COURSE"
  | "WEBINAR"
  | "SKILL_SESSION"
  | "KIDS_CLASS"
  | "FITNESS_SESSION"
  | "PROFESSIONAL_SESSION"
  | "COACHING"
  | "TUTORING"
  | "DEMO"
  | "COMMUNITY_TALK";

export type AcademyProgramLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED" | "ALL_LEVELS";
export type AcademyProgramMode = "IN_PERSON" | "ONLINE" | "HYBRID";
export type AcademyProgramStatus =
  | "DRAFT"
  | "PENDING_APPROVAL"
  | "PUBLISHED"
  | "REGISTRATION_OPEN"
  | "FULL"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED"
  | "REJECTED";
export type AcademyInstructorStatus = "APPLIED" | "COMMUNITY_VERIFIED" | "APPROVED" | "SUSPENDED" | "REJECTED";
export type AcademyEnrollmentStatus = "CONFIRMED" | "WAITLISTED" | "ATTENDED" | "CANCELLED";
export type AcademyAttendanceStatus = "SCHEDULED" | "PRESENT" | "ABSENT" | "EXCUSED";
export type AcademyPricingType = "FREE" | "PAID";

export interface AcademyCategory {
  id: string;
  name: string;
  code: string;
  description?: string;
  icon?: string;
  displayOrder?: number;
  active: boolean;
}

export interface AcademyInstructor {
  id: string;
  communityId: string;
  residentUserId: string;
  fullName: string;
  email?: string;
  phone?: string;
  profession?: string;
  bio?: string;
  profilePicUrl?: string;
  tower?: string;
  flatNumber?: string;
  skills?: string;
  experienceYears?: number;
  status: AcademyInstructorStatus;
  totalSessions: number;
  totalLearners: number;
  averageRating: number;
  reviewCount: number;
  approvedAt?: string;
  createdAt?: string;
}

export interface AcademyProgramSession {
  id?: string;
  programId?: string;
  sessionOrder: number;
  title: string;
  description?: string;
  sessionDate?: string;
  startTime?: string;
  endTime?: string;
  location?: string;
  meetingLink?: string;
  qrCheckInToken?: string;
  completed?: boolean;
}

export interface AcademyProgram {
  id: string;
  communityId: string;
  instructorId: string;
  instructorName: string;
  categoryId: string;
  categoryName?: string;
  title: string;
  summary?: string;
  description?: string;
  coverImageUrl?: string;
  learningType: AcademyLearningType;
  level: AcademyProgramLevel;
  mode: AcademyProgramMode;
  location?: string;
  onlineMeetingUrl?: string;
  startDate?: string;
  endDate?: string;
  startTime?: string;
  durationMinutes?: number;
  capacity: number;
  enrolledCount: number;
  waitlistCount: number;
  availableSeats: number;
  isFull: boolean;
  pricingType: AcademyPricingType;
  price: number;
  prerequisites?: string;
  targetAudience?: string;
  tags?: string;
  certificateEnabled?: boolean;
  status: AcademyProgramStatus;
  averageRating: number;
  reviewCount: number;
  sessions: AcademyProgramSession[];
  createdAt?: string;
  updatedAt?: string;
}

export interface AcademyEnrollment {
  id: string;
  programId: string;
  programTitle?: string;
  userId: string;
  userName: string;
  userEmail?: string;
  userPhone?: string;
  tower?: string;
  flatNumber?: string;
  seatNumber?: number;
  status: AcademyEnrollmentStatus;
  amountPaid: number;
  paymentId?: string;
  qrPassCode?: string;
  signedQrToken?: string;
  qrExpiresAt?: string;
  enrolledAt?: string;
  cancelledAt?: string;
  createdAt?: string;
}

export interface AcademyAttendance {
  id: string;
  sessionId: string;
  programId: string;
  userId: string;
  userName: string;
  tower?: string;
  flatNumber?: string;
  status: AcademyAttendanceStatus;
  checkInTime?: string;
  checkInMethod?: string;
  markedBy?: string;
  createdAt?: string;
}

export interface AcademyReview {
  id: string;
  programId: string;
  instructorId: string;
  userId: string;
  userName: string;
  overallRating: number;
  instructorRating?: number;
  contentRating?: number;
  reviewComment?: string;
  wouldRecommend?: boolean;
  createdAt?: string;
}

export interface AcademyCertificate {
  id: string;
  certificateNumber: string;
  programId: string;
  enrollmentId?: string;
  programTitle: string;
  categoryName?: string;
  instructorName: string;
  instructorDesignation?: string;
  userId: string;
  userName: string;
  recipientName?: string;
  recipientFlat?: string;
  issueDate: string;
  gradeScore?: string;
  skillsAcquired?: string[];
  verificationHash?: string;
  verificationUrl?: string;
  certificateUrl?: string;
  revoked?: boolean;
}

export interface AcademyRosterItem {
  id: string;
  enrollmentId: string;
  programId: string;
  programTitle?: string;
  userId: string;
  userName: string;
  studentName: string;
  tower?: string;
  flatNumber?: string;
  seatNumber: number;
  status: AcademyEnrollmentStatus;
  enrolledAt?: string;
  attendedCount: number;
  totalSessions: number;
  paymentStatus: "FREE" | "PAID";
  amount: number;
  checkedInToday: boolean;
  qrToken?: string;
}

export interface AcademyTeachingDashboard {
  activeWorkshops: number;
  totalStudents: number;
  hostedPrograms: AcademyProgram[];
  attendees: AcademyRosterItem[];
  stats: {
    totalGrossRevenue: number;
    platformFeeAmount: number;
    netPayoutAmount: number;
    pendingPayout: number;
    totalLearnersTaught: number;
    activeWorkshopsCount: number;
    completedWorkshopsCount: number;
  };
}

export interface AcademyAdminStats {
  totalPrograms: number;
  activePrograms: number;
  totalActiveWorkshops: number;
  totalResidentFaculty: number;
  totalEnrollments: number;
  totalCertificatesIssued: number;
  grossRevenueGmv: number;
  communityFundContribution: number;
  pendingInstructorApplications: number;
  pendingProgramApprovals: number;
}

export interface AcademyCheckoutOptions {
  primaryGateway: string;
  gatewayOptions: string[];
  cashfreeConfigured?: boolean;
  razorpayConfigured?: boolean;
  manualPaymentEnabled: boolean;
  manualPaymentModes?: string[];
  paymentInstructions?: string;
}

export interface AcademyPaymentOrder {
  programId: string;
  amount: number;
  provider: string;
  gatewayOrderId: string;
  paymentSessionId?: string | null;
  gatewayKeyId?: string | null;
  environment?: string;
}

export interface AcademyQrToken {
  token: string;
  expiresAt: string;
  ttlSeconds: number;
  sessionId: string;
}

export interface AcademyInstructorHistoryItem {
  id: number;
  previous_status?: string;
  new_status: string;
  reason?: string;
  changed_at: string;
}
