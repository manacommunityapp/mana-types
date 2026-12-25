export type ProcurementSupplierVerificationStatus = "PENDING" | "VERIFIED" | "REJECTED" | "SUSPENDED";
export type ProcurementRfqStatus = "DRAFT" | "OPEN" | "QUOTES_RECEIVED" | "COMPARING" | "AWARDED" | "CANCELLED" | "CLOSED";
export type ProcurementQuoteStatus = "SUBMITTED" | "SHORTLISTED" | "AWARDED" | "REJECTED" | "WITHDRAWN";
export type ProcurementPoStatus = "DRAFT" | "SENT" | "ACKNOWLEDGED" | "FULFILLED" | "PARTIAL" | "CANCELLED";
export type ProcurementCategory =
  | "CLEANING_SUPPLIES" | "ELECTRICAL" | "PLUMBING" | "OFFICE_SUPPLIES"
  | "GARDENING" | "SECURITY_EQUIPMENT" | "FURNITURE" | "IT_EQUIPMENT"
  | "FOOD_BEVERAGE" | "MAINTENANCE" | "PACKAGING" | "OTHER";

export interface ProcurementSupplierProfile {
  id: number;
  businessName: string;
  contactPerson?: string;
  mobile?: string;
  email?: string;
  gstNumber?: string;
  pan?: string;
  address?: string;
  city?: string;
  pincode?: string;
  categories?: string;
  serviceArea?: string;
  verificationStatus: ProcurementSupplierVerificationStatus;
  rating: number;
  reviewCount: number;
  fulfillmentRate: number;
  onTimeRate: number;
  totalOrders: number;
  description?: string;
  active: boolean;
  communityId?: number;
  createdAt: string;
}

export interface ProcurementSupplierProduct {
  id: number;
  name: string;
  description?: string;
  category: ProcurementCategory;
  unit: string;
  wholesalePrice: number;
  retailPrice?: number;
  moq: number;
  gstPercent: number;
  leadTimeDays: number;
  inStock: boolean;
  createdAt: string;
}

export interface ProcurementRfqItem {
  id?: number;
  productName: string;
  description?: string;
  category: ProcurementCategory;
  unit: string;
  quantity: number;
  targetPricePerUnit?: number;
  specifications?: string;
}

export interface ProcurementRfq {
  id: number;
  rfqNumber: string;
  title: string;
  description?: string;
  status: ProcurementRfqStatus;
  communityId: number;
  requestedBy: string;
  items: ProcurementRfqItem[];
  deliveryLocation: string;
  deliveryDeadline: string;
  quotationDeadline: string;
  estimatedValue?: number;
  approvedBudget?: number;
  quotesReceived: number;
  notes?: string;
  isReverseAuction?: boolean;
  auctionDeadline?: string;
  reservePrice?: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProcurementQuoteItem {
  rfqItemId?: number;
  productName: string;
  unit: string;
  quantity: number;
  pricePerUnit: number;
  gstPercent: number;
  totalPrice: number;
  leadTimeDays: number;
  notes?: string;
}

export interface ProcurementSupplierQuote {
  id: number;
  rfqId: number;
  supplierId: number;
  supplierName: string;
  supplierRating: number;
  status: ProcurementQuoteStatus;
  items: ProcurementQuoteItem[];
  subTotal: number;
  gstAmount: number;
  deliveryCharge: number;
  grandTotal: number;
  validUntil: string;
  deliveryDate: string;
  paymentTerms?: string;
  notes?: string;
  createdAt: string;
}

export interface ProcurementPurchaseOrder {
  id: number;
  poNumber: string;
  rfqId?: number;
  rfqNumber?: string;
  supplierId: number;
  supplierName: string;
  status: ProcurementPoStatus;
  items: ProcurementQuoteItem[];
  subTotal: number;
  gstAmount: number;
  deliveryCharge: number;
  grandTotal: number;
  deliveryDeadline: string;
  deliveryAddress: string;
  paymentTerms?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProcurementStats {
  totalRFQs: number;
  activeRFQs: number;
  totalPOs: number;
  totalSpend: number;
  totalSavings: number;
  activeSuppliers: number;
  avgQuotesPerRFQ: number;
}

export interface CreateProcurementRfqRequest {
  title: string;
  description?: string;
  items: Omit<ProcurementRfqItem, "id">[];
  deliveryLocation: string;
  deliveryDeadline: string;
  quotationDeadline: string;
  estimatedValue?: number;
  approvedBudget?: number;
  notes?: string;
}

export interface CreateProcurementSupplierRequest {
  businessName: string;
  contactPerson: string;
  mobile: string;
  email?: string;
  gstNumber?: string;
  address: string;
  city: string;
  pincode: string;
  categories: string;
  serviceArea?: string;
  description?: string;
}

export interface CreateProcurementProductRequest {
  name: string;
  description?: string;
  category: ProcurementCategory;
  unit: string;
  wholesalePrice: number;
  retailPrice?: number;
  moq: number;
  gstPercent: number;
  leadTimeDays: number;
}

export interface BulkBuyPriceTier {
  minQuantity: number;
  pricePerUnit: number;
}

export interface BulkBuyCampaign {
  id: number;
  title: string;
  description?: string;
  productName: string;
  category: ProcurementCategory;
  unit: string;
  minOrderQuantity: number;
  targetQuantity?: number;
  currentQuantity: number;
  priceTiers: BulkBuyPriceTier[];
  currentEffectivePrice?: number;
  retailPrice?: number;
  supplierId?: number;
  supplierName?: string;
  deadlineDate: string;
  deliveryDate?: string;
  status: "DRAFT" | "ACTIVE" | "COMMITTED" | "AWARDED" | "CLOSED" | "CANCELLED";
  commitmentCount: number;
  communityId: number;
  createdBy?: string;
  myCommitmentQuantity?: number;
  myCommitmentId?: number;
  createdAt: string;
  crossCommunity?: boolean;
  participatingCommunityIds?: string;
}

export interface BulkBuyCommitment {
  id: number;
  campaignId: number;
  userId: number;
  userName: string;
  quantity: number;
  pricePerUnit: number;
  totalAmount: number;
  status: "PENDING" | "CONFIRMED" | "CANCELLED";
  createdAt: string;
  communityId?: number;
}

export interface CreateBulkBuyCampaignRequest {
  title: string;
  description?: string;
  productName: string;
  category: ProcurementCategory;
  unit: string;
  minOrderQuantity: number;
  targetQuantity?: number;
  priceTiers: BulkBuyPriceTier[];
  retailPrice?: number;
  deadlineDate: string;
  deliveryDate?: string;
  crossCommunity?: boolean;
}

export interface ProcurementAuctionBid {
  id: number;
  rfqId: number;
  supplierId?: number;
  supplierName: string;
  bidAmount: number;
  deliveryDays?: number;
  notes?: string;
  status: "ACTIVE" | "WITHDRAWN" | "AWARDED";
  rank: number;
  isMyBid: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProcurementAuctionRfq {
  id: number;
  rfqNumber: string;
  title: string;
  description?: string;
  status: ProcurementRfqStatus;
  communityId: number;
  requestedBy: string;
  primaryItem: string;
  deliveryLocation: string;
  deliveryDeadline: string;
  quotationDeadline: string;
  auctionDeadline?: string;
  reservePrice?: number;
  estimatedValue?: number;
  bidCount: number;
  lowestBid?: number;
  myBid?: ProcurementAuctionBid;
  createdAt: string;
}

export type PurchaseCalendarFrequency = "WEEKLY" | "MONTHLY" | "QUARTERLY" | "BIANNUAL" | "ANNUAL";

export interface PurchaseCalendarEntry {
  id: number;
  title: string;
  description?: string;
  category: ProcurementCategory;
  frequency: PurchaseCalendarFrequency;
  unit: string;
  quantity: number;
  estimatedBudget?: number;
  deliveryLocation?: string;
  nextDueDate: string;
  lastRfqDate?: string;
  lastRfqId?: number;
  isActive: boolean;
  communityId: number;
  notes?: string;
  createdBy?: string;
  createdAt: string;
}

export interface CreatePurchaseCalendarRequest {
  title: string;
  description?: string;
  category: ProcurementCategory;
  frequency: PurchaseCalendarFrequency;
  unit: string;
  quantity: number;
  estimatedBudget?: number;
  deliveryLocation?: string;
  nextDueDate: string;
  notes?: string;
}

export type SupplierPerformanceEventType =
  | "DELIVERY_ON_TIME" | "DELIVERY_LATE" | "DELIVERY_PARTIAL"
  | "DELIVERY_FAILED" | "QUALITY_RATING" | "QUOTE_RESPONSE";

export interface SupplierPerformanceEvent {
  id: number;
  supplierId: number;
  poId?: number;
  rfqId?: number;
  communityId: number;
  eventType: SupplierPerformanceEventType;
  numericValue?: number;
  onTimeFlag?: boolean;
  notes?: string;
  recordedBy?: string;
  createdAt: string;
  supplierResponse?: string;
  supplierRespondedAt?: string;
}

export interface SupplierReliabilityScore {
  supplierId: number;
  supplierName: string;
  totalDeliveries: number;
  onTimeDeliveries: number;
  onTimeRate: number;
  fulfillmentRate: number;
  avgQualityScore: number;
  reliabilityScore: number;
  tier: "EXCELLENT" | "GOOD" | "AVERAGE" | "POOR";
}

export interface ReorderSuggestion {
  calendarEntryId: number;
  title: string;
  category: ProcurementCategory;
  unit: string;
  quantity: number;
  estimatedBudget?: number;
  nextDueDate: string;
  lastRfqDate?: string;
  daysSinceLastOrder: number;
  frequency: string;
  urgency: "OVERDUE" | "URGENT" | "DUE_SOON" | "UPCOMING";
}

export interface SavingsDashboard {
  totalSavings: number;
  totalSpend: number;
  savingsRate: number;
  awardedRFQs: number;
  competitiveBids: number;
  categorySavings: Array<{ category: string; savings: number }>;
  topSavingsEvents: Array<{
    rfqId: number;
    rfqNumber: string;
    title: string;
    quoteCount: number;
    awardedAmount: number;
    estimatedValue?: number;
    savings: number;
    winningSupplier: string;
    createdAt: string;
  }>;
}

export interface BuddyRfqDraft {
  title: string;
  items: Array<{
    productName: string;
    category: ProcurementCategory;
    unit: string;
    quantity: number;
    targetPricePerUnit?: number;
    specifications?: string;
  }>;
  deliveryLocation: string;
  deliveryDeadline: string;
  quotationDeadline: string;
  estimatedValue?: number;
  notes?: string;
}

export interface ProcurementGoodsReceipt {
  id: number;
  grnNumber: string;
  poId: number;
  poNumber: string;
  supplierId: number;
  communityId: number;
  receivedQuantity: number;
  rejectedQuantity: number;
  deliveryChallan?: string;
  vehicleNumber?: string;
  proofUrl?: string;
  inspectionNotes?: string;
  returnReason?: string;
  status: string;
  receivedBy: string;
  receivedAt: string;
  createdAt: string;
}

export interface CreateProcurementGrnRequest {
  receivedQuantity: number;
  rejectedQuantity?: number;
  deliveryChallan?: string;
  vehicleNumber?: string;
  proofUrl?: string;
  inspectionNotes?: string;
  returnReason?: string;
  status?: string;
  markFulfilled?: boolean;
  deliveryOutcome?: SupplierPerformanceEventType;
  qualityRating?: number;
}

export interface ProcurementSupplierInvoice {
  id: number;
  invoiceNumber: string;
  poId: number;
  poNumber: string;
  supplierId: number;
  communityId: number;
  invoiceDate: string;
  subTotal: number;
  gstAmount: number;
  totalAmount: number;
  attachmentUrl?: string;
  paymentVoucherRef?: string;
  status: string;
  notes?: string;
  submittedBy?: string;
  approvedBy?: string;
  paidAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProcurementInvoiceRequest {
  invoiceNumber: string;
  invoiceDate?: string;
  subTotal?: number;
  gstAmount?: number;
  totalAmount?: number;
  attachmentUrl?: string;
  paymentVoucherRef?: string;
  notes?: string;
}

export interface MsmeFinanceEligibility {
  ready: boolean;
  fulfilledPOs: number;
  totalPOs: number;
  totalSpend: number;
  activeSuppliers: number;
  checks: Array<{ label: string; met: boolean; detail: string }>;
}

export interface MsmeFinanceApplication {
  id: number;
  communityId: number;
  applicantUserId: number;
  applicantName: string;
  applicantPhone?: string;
  productId: string;
  productTitle: string;
  partnerName: string;
  requestedAmount?: number;
  tenureMonths?: number;
  gstNumber?: string;
  notes?: string;
  status: string;
  partnerReference?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateMsmeFinanceApplicationRequest {
  productId: string;
  productTitle: string;
  partnerName: string;
  requestedAmount?: number;
  tenureMonths?: number;
  gstNumber?: string;
  applicantPhone?: string;
  notes?: string;
}

export interface SupplierPortalAccount {
  id: number;
  businessName: string;
  city?: string;
  verificationStatus?: string;
  communityId?: number;
}

export interface SupplierPortalRfq {
  id: number;
  rfqNumber: string;
  title: string;
  description?: string;
  status: string;
  items: Array<{
    id: number;
    productName: string;
    description?: string;
    category?: string;
    unit: string;
    quantity: number;
    specifications?: string;
  }>;
  deliveryLocation?: string;
  deliveryDeadline?: string;
  quotationDeadline?: string;
  myQuote: SupplierPortalQuote | null;
}

export interface SupplierPortalQuote {
  id: number;
  rfqId: number;
  rfqNumber: string;
  rfqTitle: string;
  status: string;
  subTotal: number;
  gstAmount: number;
  deliveryCharge: number;
  grandTotal: number;
  validUntil: string;
  deliveryDate: string;
  paymentTerms?: string;
  notes?: string;
  createdAt: string;
}

export interface SupplierPortalAuction {
  rfq: SupplierPortalRfq;
  auctionDeadline?: string | null;
  bidCount: number;
  lowestBid: number | null;
  myBid: number | null;
  myRank: number | null;
  won: boolean;
}

export interface SupplierPortalPo {
  id: number;
  poNumber: string;
  rfqNumber?: string;
  status: string;
  items: Array<{
    productName: string;
    unit: string;
    quantity: number;
    pricePerUnit: number;
    gstPercent: number;
    totalPrice: number;
  }>;
  subTotal: number;
  gstAmount: number;
  deliveryCharge: number;
  grandTotal: number;
  deliveryDeadline?: string;
  deliveryAddress?: string;
  paymentTerms?: string;
  notes?: string;
  createdAt: string;
}

export interface SupplierCatalogProduct {
  id: number;
  supplierId: number;
  supplierName: string;
  name: string;
  description?: string;
  category: string;
  unit: string;
  wholesalePrice: number;
  retailPrice?: number;
  moq: number;
  gstPercent: number;
  leadTimeDays: number;
  inStock: boolean;
  createdAt: string;
}

export interface SupplierFeedbackEvent {
  id: number;
  supplierId: number;
  poId?: number;
  rfqId?: number;
  communityId: number;
  eventType: string;
  numericValue?: number;
  onTimeFlag?: boolean;
  notes?: string;
  supplierResponse?: string;
  supplierRespondedAt?: string;
  createdAt: string;
}
