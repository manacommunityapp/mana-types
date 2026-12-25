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
  id: number;
  name: string;
  price: number;
  intervalDays?: number;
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
