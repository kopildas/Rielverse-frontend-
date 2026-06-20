export interface QuotesTypes {
  _id: string;
  meta: Meta;
  BusinessName: string;
  CarrierQuoteNumber: string;
  CarrierReferenceNumber: string;
  EffectiveDate: Date;
  PolicyStatus: number;
  ProductCode: string;
  Product: string;
  TransactionType: string;
  OperatingCompany: string;
}

export interface Meta {
  user: string;
  role: string;
  createdAt: Date;
}


export interface PolicyCustomer {
  Address: string;
  BusinessObjectId: number;
  Email: string;
  IsInsured: string;
  IsOrgParty: string;
  IsPolicyHolder: string;
  Mobile: string;
  Occupation: string;
  ParentElementType: string;
  ParentPolicyElementId: number;
  Phone: string;
  PolicyElementId: number;
  PolicyId: number;
  PolicyStatus: number;
  ProposerName: string;
  SequenceNumber: number;
  TempData: {
      "Mask-Mobile": string;
      Mobile: string;
      "MaskAfter-Mobile": string;
  };
}

export interface PolicyRisk {
  AdjustedPremium: number;
  AnnualPremium: number;
  BeforeVatPremium: number;
  BusinessObjectId: number;
  ChassisNo: string;
  ClaimsDescription: string;
  CommercialAdPaintVehicle: string;
  DetailsOfAlteredVehicleSpec: string;
  DiscountType: string;
  DoYouHaveALoanOrFinanceOnThisVehicle: string;
  DriverExperience: string;
  DrivingLicenceType: string;
  EngineCapacity: number;
  EngineNo: string;
  GrossPremium: number;
  InConnectionOccupationBusiness: string;
  InLast3YearsAnyLossesOrClaim: string;
  IsVehiclePartAlteredFromOriginalSpec: string;
  IsVehiclePurchaseWithTaxAllowance: string;
  IsYourCarWellMaintained: string;
  LicenseRevoked: string;
  LicenseRevokedReason: string;
  Make: string;
  ManufactureDate: string;
  Model: string;
  Other: string;
  PaintingValue: number;
  ParentElementType: string;
  ParentPolicyElementId: number;
  PlaceOfVehicleParkedAtNight: string;
  PolicyCoverageList: Array<{
      BusinessObjectId: number;
      IsAutoAttachedForm: string;
      IsFinalLevelCt: string;
      ParentElementType: string;
      ParentPolicyElementId: number;
      PolicyElementId: number;
      PolicyId: number;
      PolicyStatus: number;
      ProductElementCode: string;
      ProductElementId: number;
      SequenceNumber: number;
  }>;
  PolicyElementId: number;
  PolicyId: number;
  PolicyStatus: number;
  PrevInsuranceList: Array<{
      BusinessObjectId: number;
      IsCurrentPolicyAvailable: string;
      ParentElementType: string;
      ParentPolicyElementId: number;
      PolicyElementId: number;
      PolicyId: number;
      PolicyStatus: number;
      PrevPolicyExpiryDate: string;
      PrevPolicyNCB: string;
      PreviousPolicyInsuranceCompany: string;
      SequenceNumber: number;
  }>;
  ProductElementCode: string;
  ProductElementId: number;
  RegistrationNo: string;
  SequenceNumber: number;
  SocialDomesticPleasure: string;
  SumInsured: number;
  SumInsuredOption: number;
  VehicleDrivenBy: string;
  VehicleParked: string;
  VehicleUsed24Hrs: string;
  WithinPhnomPenh: string;
  WorkingHrsIncludeTravelToFromWork: string;
}

export interface PolicyLob {
  AdjustedPremium: number;
  AnnualPremium: number;
  BeforeVatPremium: number;
  BusinessObjectId: number;
  GrossPremium: number;
  ParentElementType: string;
  ParentPolicyElementId: number;
  PolicyElementId: number;
  PolicyId: number;
  PolicyRiskList: PolicyRisk[];
  PolicyStatus: number;
  ProductCode: string;
  ProductElementCode: string;
  ProductElementId: number;
  ProductId: number;
  ProductLobId: number;
  SequenceNumber: number;
  StandardGrossPremium: number;
  SumInsured: number;
  TechProductCode: string;
  TechProductId: number;
}

export interface ProposalDetails {
  AdjustedPremium: number;
  AnnualPremium: number;
  AutoUwResultCode: string;
  BeforeVatPremium: number;
  BusinessCateCode: string;
  BusinessObjectId: number;
  DataEntryUserId: number;
  DataEntryUserRealName: string;
  DuePremium: number;
  duePremium: number;
  EffectiveDate: string;
  ExpiryDate: string;
  FirstDataEntryDate: string;
  GrossPremium: number;
  IsPremiumCalcSuccess: string;
  IsRenewable: string;
  IsTakeUpPolicy: string;
  OrgCode: string;
  PlanType: string;
  PolicyCustomerList: PolicyCustomer[];
  PolicyElementId: number;
  PolicyId: number;
  PolicyLobList: PolicyLob[];
  PolicyStatus: number;
  PolicyType: string;
  PremCalcFactorHash: string;
  PremCalcResultHash: string;
  ProductCode: string;
  ProductId: number;
  ProductVersion: string;
  ProposalDate: string;
  ProposalNo: string;
  ProposalStatus: string;
  QuotationDate: string;
  SchemaVersion: number;
  StandardGrossPremium: number;
  SumInsured: number;
  TechProductCode: string;
  TechProductId: number;
  VersionSeq: number;
}

export interface ProposalResult {
  ProposalNo: string;
  CreatedBy: string;
  ProposalDetails: ProposalDetails;
  ProposalStatus: string;
  CreatedAt: number;
  _id: string;
  __v: number;
}
export interface SpecificProposalResult {
  ProposalNo: string;
  CreatedBy: string;
  ProposalDetails: ProposalDetails;
  ProposalStatus: string;
  CreatedAt: number;
  _id: string;
  __v: number;
}

export interface ApiResponse {
  message: string;
  result: ProposalResult;
}
export interface SpecificProposalResultApiResponse {
  message: string;
  result: SpecificProposalResult;
}
