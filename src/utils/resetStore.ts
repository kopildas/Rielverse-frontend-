import { useCarStore } from "@/store/carStore";

export const resetCarStore = ()=>{
    let {
        selectedBrand,
        planType,
        setPlanType,
        engineSize,
        setSumInsured,
        sumInsured,
        setDuePremium,
        duePremium,
        effectiveDate,
        setEffectiveDate,
        setPolicyStartDate,
        policyStartDate,
        selectedCarModel,
        yearManufacture,
        selectedClaimsType,
        setSelectedClaimsType,
        selectedCurrentPolicy,
        setSelectedCurrentPolicy,
        setClaimDescription,
        claimDescription,
        setEngineSize,
        setSelectedBrand,
        setSelectedCarModel,
        setYearManufacture,
    } = useCarStore();

}

