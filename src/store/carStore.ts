// store/carStore.ts
import { create } from 'zustand';
import { StaticImageData } from 'next/image';

const currentDate = new Date();

const formatDate = (date: Date) => {
    // to get YYYY-MM-DD format
    return date.toISOString().split('T')[0];
};

const previousDate = new Date(currentDate);
previousDate.setDate(currentDate.getDate() - 1);

const currDate = new Date(currentDate);
currDate.setDate(currentDate.getDate() + 3);

// Define the Brand type
export type Brand = {
    name: string;
    logo: StaticImageData;
    models: string[];
};

interface CarStore {
    brands: Brand[];
    selectedBrand: string | null;
    selectedCarModel: string | null;
    carModels: string[];
    brandSearch: string;
    modelSearch: string;
    yearManufacture: string | null;
    effectiveDate: string | null;
    policyStartDate: string | null;
    engineSize: string | null;
    sumInsured: string | null;
    planType: string | null;
    duePremium: string | null;
    policyNo: string | null;
    amount: string | null;
    selectedClaimsType: string | null;
    selectedCurrentPolicy: string | null;
    claimDescription: string | null;
    stored_quote_step_id: string | null;
    selectedNCB: string | null;
    isUpdatingQuotation: boolean | null;


    // Setters
    setBrands: (brands: Brand[]) => void;
    setSelectedBrand: (brand: string | null) => void;
    setSelectedCarModel: (brand: string | null) => void;
    setCarModels: (models: string[]) => void;
    setBrandSearch: (search: string) => void;
    setModelSearch: (search: string) => void;
    setYearManufacture: (year: string | null) => void;
    setEngineSize: (engine: string) => void;
    setSumInsured: (sum: string) => void;
    setPlanType: (plan: string) => void;
    setDuePremium: (duePremium: string) => void;
    setPolicyNo: (policyNo: string) => void;
    setAmount: (amount: string) => void;
    setEffectiveDate: (effectiveDate: string) => void;
    setPolicyStartDate: (policyStartDate: string) => void;
    setSelectedClaimsType: (selectedClaimsType: string) => void;
    setSelectedCurrentPolicy: (selectedCurrentPolicy: string) => void;
    setClaimDescription: (claimDescription: string) => void;
    setStored_quote_step_id: (stored_quote_step_id: string) => void;
    setIsUpdatingQuotation: (isUpdatingQuotation: boolean) => void;
    setSelectedNCB: (selectedNCB: string) => void;
}






const formattedDate = currDate.toISOString().split('T')[0];
// This is the “shape” the store before you mix in setters:
export const initialCarState: Omit<CarStore, 
  | 'setBrands' 
  | 'setSelectedBrand' 
  | 'setSelectedCarModel' 
  | 'setCarModels' 
  | 'setBrandSearch' 
  | 'setModelSearch' 
  | 'setYearManufacture' 
  | 'setEngineSize' 
  | 'setSumInsured' 
  | 'setPlanType' 
  | 'setDuePremium' 
  | 'setPolicyNo' 
  | 'setAmount' 
  | 'setEffectiveDate' 
  | 'setPolicyStartDate' 
  | 'setSelectedClaimsType' 
  | 'setSelectedCurrentPolicy' 
  | 'setClaimDescription'
  | 'setStored_quote_step_id'
  | 'setIsUpdatingQuotation'
  | 'setSelectedNCB'
> = {
  brands: [],
  selectedBrand: null,
  selectedCarModel: null,
  carModels: [],
  brandSearch: '',
  modelSearch: '',
  yearManufacture: null,
  effectiveDate: formattedDate,
  policyStartDate: formattedDate,
  engineSize: null,
  sumInsured: null,
  planType: 'TPLO',
  duePremium: '',
  policyNo: null,
  amount: null,
  selectedClaimsType: 'No',
  selectedCurrentPolicy: 'No',
  claimDescription: null,
  stored_quote_step_id: null,
  isUpdatingQuotation: false,
  selectedNCB: '20%'
};





export let useCarStore = create<CarStore>((set) => ({
    ...initialCarState,
    
    setBrands: (brands) => set({ brands }),
    setSelectedBrand: (brand) => set({ selectedBrand: brand }),
    setSelectedCarModel: (selectedCarModel) =>
        set({ selectedCarModel: selectedCarModel }),
    setCarModels: (models) => set({ carModels: models }),
    setBrandSearch: (search) => set({ brandSearch: search }),
    setModelSearch: (search) => set({ modelSearch: search }),
    setYearManufacture: (year) => set({ yearManufacture: year }),
    setEngineSize: (engine) => set({ engineSize: engine }),
    setSumInsured: (sum) => set({ sumInsured: sum }),
    setPlanType: (plan) => set({ planType: plan }),
    setDuePremium: (duePremium) => set({ duePremium: duePremium }),
    setPolicyNo: (policyNo) => set({ policyNo: policyNo }),
    setAmount: (amount) => set({ amount: amount }),
    setSelectedClaimsType: (selectedClaimsType) => set({ selectedClaimsType: selectedClaimsType }),
    setSelectedCurrentPolicy: (selectedCurrentPolicy) => set({ selectedCurrentPolicy: selectedCurrentPolicy }),
    setClaimDescription: (claimDescription) => set({ claimDescription: claimDescription }),
    setEffectiveDate: (effectiveDate) => set({ effectiveDate: effectiveDate }),
    setIsUpdatingQuotation: (isUpdatingQuotation) => set({ isUpdatingQuotation: isUpdatingQuotation }),
    setSelectedNCB: (selectedNCB) => set({ selectedNCB: selectedNCB }),
    setStored_quote_step_id: (stored_quote_step_id) => set({ stored_quote_step_id: stored_quote_step_id }),
    setPolicyStartDate: (policyStartDate) =>
        set({ policyStartDate: policyStartDate }),
}));




export function resetCarStore() {
    useCarStore.setState(initialCarState);
  }

