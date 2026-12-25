export interface FreshCatalogVariant {
  variantId: number;
  variantName: string;
  sku: string;
  packSize: string;
  unitOfMeasure?: string | null;
  price: number;
  mrp?: number | null;
  availableStock: number;
  inStock: boolean;
}

export interface FreshStorefrontProduct {
  id: number;
  name: string;
  sku: string;
  packSize: string;
  price: number;
  primaryStock?: number | null;
  imageUrl?: string | null;
  freshCategory?: string | null;
  pricingMode?: string | null;
  shelfLifeHours?: number | null;
  cutType?: string | null;
  gradeType?: string | null;
  cutStyle?: string | null;
  availableStock: number;
  inStock: boolean;
  variants?: FreshCatalogVariant[];
}

export interface FreshServiceability {
  isServiceable?: boolean;
  serviceable?: boolean;
  cityId?: number | null;
  cityCode?: string | null;
  cityName?: string | null;
  serviceZoneId?: number | null;
  zoneCode?: string | null;
  zoneName?: string | null;
  sectorId?: number | null;
  sectorName?: string | null;
  postalCode?: string | null;
  operatingHours?: string | null;
  cutoffTime?: string | null;
  allowedPaymentMethods?: string[];
  minOrderAmount?: number | null;
  deliveryFee?: number | null;
  freeDeliveryAbove?: number | null;
  estimatedDeliveryMinutes?: number | null;
  message?: string | null;
}

export interface FreshServiceZone {
  id: number;
  cityId?: number | null;
  cityName?: string | null;
  name: string;
  code: string;
  isActive?: boolean;
  deliveryCutoffTime?: string | null;
  minOrderAmount?: number | null;
  deliveryFee?: number | null;
  freeDeliveryAbove?: number | null;
  estimatedDeliveryMinutes?: number | null;
  postalCodes?: string[];
}

export interface FreshCitySummary {
  id: number;
  code: string;
  name: string;
  state: string;
  country?: string | null;
  operatingHours?: string | null;
  defaultCutoffTime?: string | null;
  allowedPaymentMethods?: string[];
  isActive?: boolean;
  serviceZones?: FreshServiceZone[];
}

export interface FreshFulfilmentLocationSummary {
  id: number;
  name: string;
  locationType?: string | null;
  cityId?: number | null;
  cityName?: string | null;
  zoneId?: number | null;
  zoneName?: string | null;
  addressLine1?: string | null;
  postalCode?: string | null;
  isActive?: boolean;
}

export interface FreshStorefrontOrder {
  orderId: number;
  orderNumber: string;
  status: string;
  paymentMethod?: string | null;
  paymentStatus?: string | null;
  deliveryAddress?: string | null;
  deliverySlot?: string | null;
  subtotalAmount?: number | null;
  deliveryFee?: number | null;
  totalAmount?: number | null;
  handoverOtp?: string | null;
  qrToken?: string | null;
  cancellationReason?: string | null;
  createdAt?: string | null;
  items?: Array<{
    productId?: string | null;
    sku?: string | null;
    title?: string | null;
    packSize?: string | null;
    quantity?: number | null;
    unitPrice?: number | null;
    totalPrice?: number | null;
  }>;
}

export interface FreshKitchenProduct {
  productId: string;
  name: string;
  category?: string | null;
  description?: string | null;
  price: number;
  unit?: string | null;
  imageUrl?: string | null;
  inStock?: boolean;
}

export interface BreakfastComboSummary {
  comboCode: string;
  name: string;
  description?: string | null;
  basePrice: number;
  items?: Array<{
    productId: string;
    name: string;
    role?: string | null;
    defaultQty?: number | null;
  }>;
}

export interface DailyBasketItem {
  id: number;
  productId: string;
  productName?: string | null;
  quantity: number;
  unitPrice?: number | null;
  deliveryDaysMask?: number | null;
}

export interface DailyBasketSummary {
  id?: number;
  status?: string | null;
  deliverySlot?: string | null;
  deliveryAddress?: string | null;
  pausedFrom?: string | null;
  pausedTo?: string | null;
  items: DailyBasketItem[];
}

export interface DailyBasketDeliveryPass {
  orderNumber?: string | null;
  qrToken?: string | null;
  handoverOtp?: string | null;
  status?: string | null;
  deliverySlot?: string | null;
  customerName?: string | null;
  deliveryAddress?: string | null;
}

export interface FreshSubscriptionSummary {
  id: number;
  communityId?: number | null;
  vendorId?: number | null;
  status: string;
  startDate?: string | null;
  endDate?: string | null;
  deliveryDaysMask: number;
  deliverySlot?: string | null;
  deliveryAddress?: string | null;
  dailyTotalAmount?: number | null;
  lastSkippedOn?: string | null;
  lastSkipReason?: string | null;
  items?: Array<{
    id?: number;
    vendorProductId: number;
    productName?: string | null;
    quantity: number;
    unitOfMeasure?: string | null;
    unitPrice?: number | null;
  }>;
}

export interface FreshSubstitutionOffer {
  id: number;
  offerRef: string;
  originalSku: string;
  originalName?: string | null;
  substituteSku: string;
  substituteName?: string | null;
  priceAdjustment: number;
  status: string;
  notificationMessage?: string | null;
  expiresAt?: string | null;
}

export interface FreshVendorStaffMembership {
  id: number;
  vendorId: number;
  vendorBusinessName?: string | null;
  userId?: number;
  vendorRole: string;
  isActive?: boolean;
}

export interface FreshVendorCapability {
  id: number;
  vendorId: number;
  vendorBusinessName?: string | null;
  capabilityType: string;
  status: string;
  fssaiLicenseNumber?: string | null;
  coldStorageAvailable?: boolean;
  rejectionReason?: string | null;
}

export interface FreshVendorDocument {
  id: number;
  vendorId: number;
  documentType: string;
  documentNumber?: string | null;
  fileUrl: string;
  verificationStatus: string;
  rejectionReason?: string | null;
}

export interface FreshProcessingBatch {
  id: number;
  batchNumber: string;
  recipeId?: number | null;
  vendorId?: number | null;
  productName?: string | null;
  status: string;
  rawMaterialInputQty?: number | null;
  actualOutputQty?: number | null;
  yieldPercent?: number | null;
  createdAt?: string | null;
}

export interface FreshVendorDelivery {
  groupId: number;
  orderId: number;
  orderNumber: string;
  vendorName?: string | null;
  customerName?: string | null;
  address?: string | null;
  slot?: string | null;
  deliveryDate?: string | null;
  instructions?: string | null;
  items: string;
  cashToCollect?: number | null;
  status: string;
  handoverLocked?: boolean;
}

export interface FreshPendingPricing {
  id: number;
  vendorProductId?: number | null;
  productName?: string | null;
  vendorCostPrice?: number | null;
  residentSellingPrice?: number | null;
  manaCommissionPct?: number | null;
  adminApproved?: boolean;
}

export interface FreshPicklistSummary {
  id: number;
  picklistRef: string;
  manifestDate: string;
  totalOrders: number;
  totalItems: number;
  status: string;
  itemsJson?: string | null;
  whatsappPayload?: string | null;
}

export interface FreshDeliveryRouteSummary {
  id: number;
  routeRef: string;
  runnerName?: string | null;
  manifestDate: string;
  slotLabel?: string | null;
  totalStops: number;
  codCashToCollect?: number | null;
  status: string;
  routeStopsJson?: string | null;
}

export interface FreshRecallSummary {
  id: number;
  recallReference?: string | null;
  productName?: string | null;
  batchNumber?: string | null;
  severity: string;
  status: string;
  reason?: string | null;
  affectedOrdersCount?: number | null;
  refundsInitiatedCount?: number | null;
  createdAt?: string | null;
}

export interface FreshPnlDashboard {
  gmv: number;
  platformRevenue: number;
  takeRatePercent: number;
  totalCommissions: number;
  totalOnePMargin: number;
  totalDeliveryFeesCollected: number;
  estimatedDeliveryCost: number;
  totalReturns: number;
  totalPenalties: number;
  vendorPnl: Array<{
    vendorId: number;
    vendorName: string;
    grossSales: number;
    commission: number;
    netPayable: number;
  }>;
}
