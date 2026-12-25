export interface JewelleryVendorSummary {
  id: number;
  businessName: string;
  city?: string;
  specialties?: string;
  verified?: boolean;
  rating?: number;
}

export interface InteriorDesignerSummary {
  id: number;
  providerId?: number;
  businessName: string;
  specialty?: string;
  city?: string;
  rating?: number;
  saved?: boolean;
}

export interface FoodMealPlanSummary {
  id: number;
  title: string;
  kitchenName?: string;
  price: number;
  mealType?: string;
  status?: string;
}

export interface DiningEventSummary {
  id: number;
  title: string;
  venue?: string;
  eventDate?: string;
  seatsAvailable?: number;
}

export interface KittyCircleSummary {
  id: number;
  name: string;
  description?: string;
  monthlyContribution?: number;
  memberCount?: number;
  status?: string;
}

export interface PetSummary {
  id: number;
  name: string;
  species: string;
  breed?: string;
  ageYears?: number;
  vaccinated?: boolean;
}

export interface VehicleCareSummary {
  id: number;
  registrationNumber: string;
  makeModel?: string;
  vehicleType?: string;
  isDefault?: boolean;
}

export interface ManaPayWalletSummary {
  balance: number;
  currency?: string;
  status?: string;
}

export interface BbpsBillerSummary {
  id: number | string;
  billerName: string;
  category: string;
}

export interface WellnessProfileSummary {
  id?: number;
  dailyCalorieGoal?: number;
  dailyStepGoal?: number;
  currentWeightKg?: number;
}

export interface WellnessBasketPlanSummary {
  planType: "BASIC" | "PREMIUM" | string;
  displayName: string;
  description: string;
  pricePerMonth: number;
  pricePerDelivery: number;
  deliveriesPerMonth: number;
  includedFeatures: string[];
  boxContentsSummary: string[];
}

export interface WellnessNutritionSummary {
  id?: number;
  productId: number;
  productName: string;
  category: string;
  energyKcal: number;
  proteinG: number;
  carbsG: number;
  sugarG?: number;
  fatG: number;
  saturatedFatG?: number;
  fibreG?: number;
  sodiumMg?: number;
  glycemicIndex?: number;
  perServingG: number;
  goalTags: string[];
  allergenFlags: string[];
}

export interface WellnessMenuDaySummary {
  deliveryDate: string;
  dayOfWeekName: string;
  dayOfWeek: number;
  planType: string;
  products: WellnessNutritionSummary[];
  alternativeProducts: WellnessNutritionSummary[];
  totalEnergyKcal: number;
  totalProteinG: number;
  totalCarbsG: number;
  totalFatG: number;
  totalFibreG: number;
  dietitianNotes?: string | null;
  isSwapped: boolean;
  activeSwapId?: number | null;
  activeSwapStatus?: string | null;
}

export interface WellnessMenuWeekSummary {
  cycleWeek: number;
  weekStartDate: string;
  weekEndDate: string;
  planType: string;
  days: WellnessMenuDaySummary[];
  isSwapWindowOpen: boolean;
  swapWindowCloseMessage: string;
}

export interface WellnessSubscriberSummary {
  id: number;
  userId: number;
  planType: string;
  portionSize: string;
  goalType?: string | null;
  dislikedIngredients: string[];
  extraNotes?: string | null;
  subscriptionStatus: "ACTIVE" | "PAUSED" | "CANCELLED" | string;
  pauseFrom?: string | null;
  pauseUntil?: string | null;
  clusterId?: number | null;
  clusterSocietyName?: string | null;
  clusterStatus?: string | null;
  clusterCurrentSubscribers: number;
  clusterActivationThreshold: number;
  createdAt: string;
}

export interface WellnessSubscribePayload {
  planType: "BASIC" | "PREMIUM" | string;
  portionSize?: "SMALL" | "STANDARD" | "LARGE" | string;
  goalType?: string;
  dislikedIngredients?: string[];
  extraNotes?: string;
  societyName?: string;
  block?: string;
  flatNo?: string;
}

export interface WellnessPausePayload {
  pauseFrom: string;
  pauseUntil: string;
  reason?: string;
}

export interface WellnessSwapWindowStatus {
  isOpen: boolean;
  message: string;
  window: string;
}

export interface WellnessSwapRequestPayload {
  deliveryDate: string;
  originalProductId: number;
  requestedProductId: number;
  reason?: string;
}

export interface WellnessSwapSummary {
  id: number;
  subscriberPreferenceId: number;
  userId: number;
  deliveryDate: string;
  originalProductId: number;
  originalProductName: string;
  requestedProductId: number;
  requestedProductName: string;
  status: "PENDING" | "APPROVED" | "REJECTED" | string;
  rejectionReason?: string | null;
  requestedAt: string;
  resolvedAt?: string | null;
}

export interface WellnessClusterSummary {
  id: number;
  communityId?: number | null;
  societyName: string;
  block?: string | null;
  city: string;
  lat?: number | null;
  lng?: number | null;
  status: "PENDING" | "ACTIVE" | "SUSPENDED" | string;
  currentSubscriberCount: number;
  activationThreshold: number;
  maxCapacity: number;
  deliveryStartTime: string;
  deliveryEndTime: string;
  isActivated: boolean;
  subscribersNeededForActivation: number;
}

export interface WellnessDailyOrdersResult {
  targetDate: string;
  ordersGenerated: number;
  status: string;
}

export interface SchoolBusSummary {
  id: number;
  busNumber: string;
  routeName?: string;
  driverName?: string;
  status?: string;
}

export interface SmartMeterSummary {
  id: number;
  meterNumber: string;
  utilityType: string;
  unit?: string;
  lastReading?: number;
  status?: string;
}

export interface AdTechCampaignSummary {
  id: number;
  title: string;
  placement?: string;
  budget?: number;
  impressions?: number;
  clicks?: number;
  status?: string;
}

export interface VoucherSummary {
  id: number;
  code: string;
  title: string;
  discountValue: number;
  status?: string;
}

export interface CpnPostSummary {
  id: number;
  title?: string;
  content: string;
  authorName?: string;
  likesCount?: number;
  createdAt?: string;
}

export interface CpnDirectoryProfile {
  id: number;
  name: string;
  headline?: string;
  communityName?: string;
  skills?: string;
}

export interface CposPropertySummary {
  id: number;
  propertyCode: string;
  title: string;
  propertyType?: string;
  city?: string;
  price?: number;
  occupancyStatus?: string;
}

export interface CposLeaseSummary {
  id: number;
  tenantName: string;
  unitNumber?: string;
  monthlyRent?: number;
  leaseEnd?: string;
  status?: string;
}

export interface CposOccupancySummary {
  totalUnits: number;
  occupiedUnits: number;
  vacantUnits: number;
  occupancyRate?: number;
}

export interface AnprGateSummary {
  totalEventsToday?: number;
  pendingAlerts?: number;
  recognizedPlates?: number;
}

export interface SosIncidentSummary {
  id: number;
  emergencyType: string;
  location?: string;
  status: string;
  reportedBy?: string;
  createdAt?: string;
}

export interface StatutoryTaxRule {
  id: number;
  ruleName: string;
  taxType: string;
  ratePercent: number;
  active?: boolean;
}

export interface MoveRequestSummary {
  id: number;
  residentName?: string;
  flatNumber: string;
  moveType: string;
  requestedDate?: string;
  status: string;
}

export interface AssetAuditDashboard {
  totalAssets?: number;
  pendingInspections?: number;
  overdueMaintenance?: number;
}
