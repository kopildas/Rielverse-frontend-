'use client';

import BackIcon from '@/assets/icons/back-square.svg';
import { useCarStore } from '@/store/carStore';
import { Calendar, Modal } from 'antd';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import application from '../../../../public/Icons/Reilverse_Assets/applicationlogo.svg';
import righthead from '../../../../public/Icons/Reilverse_Assets/bg_right.svg';
import claim from '../../../../public/Icons/Reilverse_Assets/claimlogo.svg';
import closeIcon from '../../../../public/Icons/Reilverse_Assets/closeIcon.svg';
import edit from '../../../../public/Icons/Reilverse_Assets/edit (6) 1.svg';
import insurance from '../../../../public/Icons/Reilverse_Assets/forte.png';
import fortegeneral from '../../../../public/Icons/Reilverse_Assets/fortegeneral.svg';
import instant from '../../../../public/Icons/Reilverse_Assets/instantlogo.svg';
import maruti from '../../../../public/Icons/Reilverse_Assets/maruticar.svg';
import policyInfo from '../../../../public/Icons/Reilverse_Assets/policyInfo.svg';
import tele from '../../../../public/Icons/Reilverse_Assets/telePhone.svg';
import transparent from '../../../../public/Icons/Reilverse_Assets/transparentlogo.svg';
// import linkPolicyPage from "../../../assets/policy_pdf.pdf";

// import {
//     Dialog,
//     DialogContent,
//     DialogHeader,
//     DialogTitle,
//     DialogTrigger,
// } from '@/components/ui/dialog';
import CarFooter from '@/components/footer/CarFooter';
import TheHeader from '@/components/landingPage/the-header';
import QuoteButton from '@/components/quotes/QuoteButton';
import QuotePlanCard from '@/components/quotes/QuotePlanCard';
import PlanTypeCardSelect from '@/components/ui/custom/PlanTypeCardSelect';
import { ToastError } from '@/components/ui/custom/toast';
import { TheSelect } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import RielInterceptor from '@/lib/interceptor';
import axios from 'axios';
import dayjs from 'dayjs';
import { useRouter } from 'next/navigation';

const claimOptions = ['No', 'Yes'];
const CurrentPolicyAvailableOptions = ['No', 'Yes'];

const sumInsuredOptions = Array.from({ length: 91 }).map((_, index) => ({
    label: '$' + (10000 + 1000 * index).toLocaleString(),
    value: (index + 1).toString(),
}));

const NCBOptions = ['0%', '10%', '20%', '30%', '40%', '50%'];

const whyRielverse = [
    { icon: instant, text: 'Instant Policy Insurance' },
    { icon: claim, text: '24×7 Claim Assistance' },
    { icon: transparent, text: 'Transparent Comparisons' },
    { icon: application, text: 'Application to Issuance' },
];

export default function Page() {
    const router = useRouter();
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
        selectedNCB,
        setIsUpdatingQuotation,
        setSelectedNCB,
    } = useCarStore();

    const [currentStep, setCurrentStep] = useState<number>(0);
    const [stepWholeData, setStepWholeData] = useState<any>(null);

    const clauses = [
        'CYBER LOSS ABSOLUTE EXCLUSION CLAUSE',
        'STRIKE RIOT AND CIVIL COMMOTION (SRCC) EXCLUSION',
        'AGGREGATE LIMIT OF THIRD-PARTY LIABILITY (LIMIT: USD 150,000)',
        'WAIVER OF MINNIMAL ENDORSEMENT PREMIUM CLAUSE',
        'SANCTION LIMITATION AND EXCLUSION CLAUSE (LMA 3100)',
        'LPG VEHICLE',
        'INFECTIOUS / COMMUNICABLE DISEASE EXCLUSION CLAUSE',
        'TOTAL LOSS AND CONSTRUCTIVE TOTAL LOSS',
        'FLOOD EXCLUSION',
        'LOSS OF SPARE PARTS AND ACCESSORIES UNLESS THE VEHICLE IS STOLEN',
    ];

    function getCookie(name: string): string | undefined {
        const match = document.cookie
            .split('; ')
            .find((c) => c.startsWith(name + '='));
        if (!match) return undefined;
        return decodeURIComponent(match.split('=')[1]);
    }

    // for update the plantype
    useEffect(() => {
        async function steData() {
            //  Grab  cookies
            const token = getCookie('token');
            const quoteStepId = getCookie('quote_step_id');
            const userEmail = getCookie('user_email');
            const url =
                `/api/service/get-quote-step-upload/${quoteStepId}` +
                `?user=${encodeURIComponent(userEmail ?? '')}`;
            const resp = await fetch(
                `${process.env.NEXT_PUBLIC_TEST_SERVER}${url}`,
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                },
            );
            if (!resp.ok) throw new Error(await resp.text());
            const { step } = await resp.json();

            // 4️⃣ Persist it in a cookie (optional)
            const stepJson = encodeURIComponent(JSON.stringify({ step }));

            // 4️⃣  Store stepJson in a cookie for 1 year
            const maxAgeSeconds = 60 * 60 * 24 * 365;
            const sameSite = 'Lax';
            const secureFlag =
                process.env.NODE_ENV === 'production' ? '; Secure' : '';

            document.cookie =
                `quote_step_data=${stepJson}` +
                `; Max-Age=${maxAgeSeconds}` +
                `; Path=/` +
                `; SameSite=${sameSite}`;

            // console.log('stepstepstep ', step);
            setStepWholeData(step);
            // console.log('stepstepstep step.step', step.step);

            const d = step.data;
            console.log('d from car qoute ', d);
            // if(step.step !=1 || !d.PlanType){
            //     resetCarStore()
            // }
            const backendPlan = step.data?.PlanType;
            if (backendPlan) {
                setPlanType(backendPlan);
                setShowAllPlans(false); // collapse to a single plan if prefilled
            }
            // 1) Plan / dates
            setCurrentStep(step.step);
            setPlanType(d.PlanType);
            setEffectiveDate(d.EffectiveDate ? d.EffectiveDate : effectiveDate);
            // store expects policyStartDate as YYYY‑MM‑DD too:
            setPolicyStartDate(
                d.EffectiveDate ? d.EffectiveDate : effectiveDate,
            );

            // 2) risk list always has one element for you:
            const risk = d.PolicyLobList[0].PolicyRiskList[0];

            // 2a) engine / sum insured
            setEngineSize(risk.EngineCapacity);
            setSumInsured(risk.SumInsuredOption);
            setSelectedClaimsType(
                risk.InLast3YearsAnyLossesOrClaim === 'Y' ? 'Yes' : 'No',
            );
            setClaimDescription(risk.ClaimsDescription);
            setSelectedNCB(`${risk.PrevInsuranceList[0].PrevPolicyNCB}%`);

            setSelectedCurrentPolicy(
                risk.PrevInsuranceList[0].IsCurrentPolicyAvailable === 'Y'
                    ? 'Yes'
                    : 'No',
            );
            // 2b) if you captured make/model/manufacture in step 2…
            if (risk.Make && risk.Model && risk.ManufactureDate) {
                setSelectedBrand(risk.Make);
                setSelectedCarModel(risk.Model);
                setYearManufacture(risk.ManufactureDate);
            }
        }

        steData();
        // finding the raw cookie value
        const raw = document.cookie
            .split('; ')
            .find((row) => row.startsWith('quote_step_data='));
        // console.log('raw ', raw);
        if (!raw) return;

        try {
            // decode & parse
            const json = decodeURIComponent(raw.split('=')[1]);
            const { step } = JSON.parse(json);
            // extract the PlanType from step.data
            const backendPlan = step.data?.PlanType;
            // console.log('backendPlan ', backendPlan);
            if (backendPlan) {
                setPlanType(backendPlan);
            }
        } catch (e) {
            console.error('Failed to parse quote_step_data cookie', e);
        }
    }, []);

    // Redirect only once, after mount or when any dependency changes
    useEffect(() => {
        if (
            !selectedBrand ||
            !selectedCarModel ||
            !planType ||
            !yearManufacture ||
            !effectiveDate ||
            !policyStartDate ||
            !engineSize ||
            !sumInsured
        ) {
            if (currentStep === 0) {
            } else {
                // console.log('currentStep ', currentStep);
                // resetCarStore()
                router.push('/car');
            }
        }
    }, [
        selectedBrand,
        selectedCarModel,
        planType,
        currentStep,
        yearManufacture,
        effectiveDate,
        policyStartDate,
        engineSize,
        sumInsured,
        router,
    ]);

    // If anything’s missing, render nothing (or a loader) while redirecting
    // if (
    //     !selectedBrand ||
    //     !selectedCarModel ||
    //     !planType ||
    //     !yearManufacture ||
    //     !effectiveDate ||
    //     !policyStartDate ||
    //     !engineSize ||
    //     !sumInsured
    // ) {
    //     return null;
    // }

    const [open, setOpen] = useState<boolean>(false);
    const [policyDateSelected, setPolicyDateSelected] = useState(false);
    const [policyDetails, setPolicyDetails] = useState<boolean>(false);
    const [basicDetails, setBasicDetails] = useState<boolean>(true);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [isDateSelected, setIsDateSelected] = useState<boolean>(false);
    const [isQuoteLoading, setIsQuoteLoading] = useState<boolean>(false);
    
    // Helper function to format a Date as "dd MMM yyyy"
    const formatDate = (date: Date) => {
        const options: Intl.DateTimeFormatOptions = {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        };
        return date.toLocaleDateString('en-US', options);
    };

    const currentDate = new Date();
    const previousDate = new Date(currentDate);
    previousDate.setDate(currentDate.getDate() + 2);
    // effectiveDate = formatDate(previousDate);
    const expiryDateObj = new Date(currentDate);
    expiryDateObj.setFullYear(expiryDateObj.getFullYear() + 1);
    expiryDateObj.setDate(expiryDateObj.getDate() - 1);
    const expiryDate = formatDate(expiryDateObj);

    

    const [token, setToken] = useState<string | null>(null);
    const [userEmail, setUserEmail] = useState<string | null>(null);

    const getExpiryDate = (effectiveDate: string): string => {
        const date = new Date(effectiveDate);
        date.setFullYear(date.getFullYear() + 1);
        return date.toISOString().split('T')[0];
    };
    // const [selectedClaimsType, setSelectedClaimsType] = useState<string>('No');
    const [activeType, setType] = useState([
        {
            name: 'Third Party Liability Only',
            Code: 'TPLO',
        },
    ]);

    function basicDetailsShow() {
        setBasicDetails(true);
        setPolicyDetails(false);
    }

    const showModal = () => {
        // setIsModalOpen(true);
        setOpen(true);
    };
    const showBenifitModal = () => {
        setIsModalOpen(true);
        // setOpen(true);
    };

    const dontShowModal = () => {
        setIsModalOpen(false);
    };

    function policyDetailsShow() {
        setBasicDetails(false);
        setPolicyDetails(true);
    }

    const handleOk = () => {
        // console.log("date selected///////")
        if (!isDateSelected) {
            setIsDateSelected(true);
        }
        setOpen(false);
    };

    const handleCancel = () => {
        setOpen(false);
    };

    const planTypeOptions = [
        'Third Party Liability Only',
        'Third Party Liability + Accident to Authorized Driver(AD) + Passenger Liability(PL)',
        'Coverage Comprehensive: Third Party Liability + Own Damage + Theft/Total Loss',
        'Coverage Comprehensive: Third Party Liability + Own Damage + Theft/Total Loss + Accident to Authorized Driver(AD) + Passenger Liability(PL)',
    ];

    const planTypeMapping: Record<string, string> = {
        'Third Party Liability Only': 'TPLO',

        'Third Party Liability + Accident to Authorized Driver(AD) + Passenger Liability(PL)':
            'TPLO+AD+PL',
        'Coverage Comprehensive: Third Party Liability + Own Damage + Theft/Total Loss':
            'COMP',
        'Coverage Comprehensive: Third Party Liability + Own Damage + Theft/Total Loss + Accident to Authorized Driver(AD) + Passenger Liability(PL)':
            'COMP+AD+PL',
    };

    const ALL_PLANS_LABEL = 'All Plan Types';

    // card options (prepend the special option)
    const planTypeSelectOptions = [ALL_PLANS_LABEL, ...planTypeOptions];

    const handlePlanTypeChange = (selectedPlan: string) => {
        if (selectedPlan === ALL_PLANS_LABEL) {
          setShowAllPlans(true);     // show all 4 cards
          return;
        }
        const mappedValue = planTypeMapping[selectedPlan];
        setPlanType(mappedValue);    // set the selected plan code
        setShowAllPlans(false);      // collapse to a single card
      };
      

    const handleClaimChange = (selectedPlan: string) => {
        // Map the selected option to its corresponding code.
        const mappedValue = planTypeMapping[selectedPlan];
        setPlanType(mappedValue);
    };
    const handleCurrentPolicyAvailableChange = (
        selectedPolicyAvailable: string,
    ) => {
        setSelectedCurrentPolicy(selectedPolicyAvailable);
        // console.log('selected policy  ', selectedPolicyAvailable);
        // console.log(
        //     'selected policy selectedCurrentPolicy ',
        //     selectedCurrentPolicy,
        // );
    };
    const handleNCBChange = (selectedNCB_2: string) => {
        setSelectedNCB(selectedNCB_2);
        // console.log('selected policy  ', selectedPolicyAvailable);
        // console.log(
        //     'selected policy selectedCurrentPolicy ',
        //     selectedCurrentPolicy,
        // );
    };

    // const [duePremium, setDuePremium] = useState<number | null>(null);
    // console.log('duePremium duePremium ' + duePremium);

    const getNextDate = (dateStr: string): string => {
        const date = new Date(dateStr);
        // date.setDate(date.getDate() + 1);
        return date.toISOString().split('T')[0];
    };
    const convertPolicyStartDate = (policyStartDateStr: string): string => {
        // Convert the input string to a Date object.
        const date = new Date(policyStartDateStr);
        // Add 1 days.
        // date.setDate(date.getDate() + 1);
        // Return the date in YYYY-MM-DD format.
        return date.toISOString().split('T')[0];
    };
    // console.log('policyStartDate jsdkfjs ' + policyStartDate);
    // console.log('policyStartDate fdgd ' + policyDateSelected);


    const payloadInitializer = async (code:string) => {
        const payload = {
            ProductCode: 'VPC001',
            ProductVersion: '1.0',
            EffectiveDate: effectiveDate,
            ExpiryDate: getExpiryDate(effectiveDate ?? ''),
            PlanType: code,
            duePremium: 
                quotesByPlan[code] != null
                    ? Number(
                          quotesByPlan[code],
                      )
                    : null,
                    
            PolicyCustomerList: [
                {
                    ProposerName:
                        stepWholeData.data?.PolicyCustomerList?.[0]
                            ?.ProposerName ?? '',
                    IsInsured: 'Y',
                    IsPolicyHolder: 'Y',
                    IsOrgParty: 'Y',
                    Mobile:
                        stepWholeData.data?.PolicyCustomerList?.[0]?.Mobile ??
                        '',
                    Email:
                        stepWholeData.data?.PolicyCustomerList?.[0]?.Email ??
                        '',
                    Address:
                        stepWholeData.data?.PolicyCustomerList?.[0]?.Address ??
                        '',
                    Occupation:
                        stepWholeData.data?.PolicyCustomerList?.[0]
                            ?.Occupation ?? '',
                    Phone:
                        stepWholeData.data?.PolicyCustomerList?.[0]?.Phone ??
                        '',
                },
            ],
            PolicyLobList: [
                {
                    ProductCode: 'VPC001',
                    PolicyRiskList: [
                        {
                            ProductElementCode: 'R00004',
                            EngineNo: engineSize,
                            Make: selectedBrand || 'Default Make',
                            Model: selectedCarModel || 'Default Model',
                            ManufactureDate:
                                dayjs(yearManufacture).format('YYYY-MM-DD'),
                            // ChassisNo: formData.chassisNo,
                            // RegistrationNo: formData.registrationNo,
                            EngineCapacity: engineSize,
                            IsVehiclePurchaseWithTaxAllowance: 'Y',
                            IsVehiclePartAlteredFromOriginalSpec: 'Y',
                            DetailsOfAlteredVehicleSpec: 'fdsfdsfsdf',
                            InLast3YearsAnyLossesOrClaim:
                                selectedClaimsType === 'Yes' ? 'Y' : 'N',
                            ClaimsDescription: claimDescription,
                            VehicleDrivenBy: 'fdsfdsf',
                            LicenseRevoked: 'Y',
                            LicenseRevokedReason: 'fsdfdsf',
                            VehicleUsed24Hrs: 'Y',
                            DoYouHaveALoanOrFinanceOnThisVehicle: 'Y',
                            WorkingHrsIncludeTravelToFromWork: 'Y',
                            WithinPhnomPenh: 'Y',
                            SocialDomesticPleasure: 'Y',
                            InConnectionOccupationBusiness: 'Y',
                            Other: 'fdsfdsf',
                            PlaceOfVehicleParkedAtNight: 'fdsfdsf',
                            VehicleParked: 'fdsfdsf',
                            IsYourCarWellMaintained: 'fdsfdsf',
                            CommercialAdPaintVehicle: 'Y',
                            PaintingValue: '1000',
                            DiscountType: 'NCD',
                            SumInsuredOption: sumInsured,
                            // DriverExperience: formData.yearsDriving,
                            DrivingLicenceType: 'LIGHT',
                            PrevInsuranceList: [
                                {
                                    IsCurrentPolicyAvailable:
                                        selectedCurrentPolicy === 'Yes'
                                            ? 'Y'
                                            : 'N',
                                    PreviousPolicyInsuranceCompany: 'DIGIT',
                                    PrevPolicyExpiryDate: '2021-09-08',
                                    PrevPolicyNCB:
                                        selectedNCB?.replace('%', '') ?? '',
                                },
                            ],
                        },
                    ],
                },
            ],
        };

        return payload;
    }

    const updatingStepData = async (code: string, signal: AbortSignal) => {
        const payload = await payloadInitializer(code);
        console.log("[payload hhhhh] ",payload)
        const quoteStepId = getCookie('quote_step_id');
    
        try {
            const { data } = await RielInterceptor.post(
                `/api/service/step-upload?user=${userEmail}`,
                {
                    id: quoteStepId,
                    step: '1',
                    data: payload,
                },
                { signal }
            );
        } catch (error) {
            console.error('Error submitting proposal:', error);
        }
    };
    


useEffect(() => {
    
    const controller = new AbortController();
    
    const runUpdate = async () => {
        try {
            if (!planType) return;
            console.log("plantype of damns", planType);
            await updatingStepData(planType, controller.signal);
        } catch (err) {
            // if (err.name === "AbortError") return;
            console.error("Error updating step data proposal:", err);
        }
    };

    runUpdate();

    return () => controller.abort(); // cleanup
}, [
    engineSize,
    sumInsured,
    isDateSelected,
    expiryDate,
    planType,
    selectedClaimsType,
    claimDescription,
    selectedCurrentPolicy,
    selectedNCB,
    policyStartDate,
]);





    const handleSubmit = async (code:string) => {
        // Create an AbortController to cancel if needed
        console.log("hit ",planType)
        console.log("hit code ",code)
        setPlanType(code)
        const controller = new AbortController();
        if (!engineSize) {
            return ToastError('Please select an engine size.');
        }
        if (!stepWholeData) {
            console.log('stepWholeData ', stepWholeData);
            // Handle the case when stepWholeData is null
            return ToastError('Data is not available. Please try again later.');
        }

        // if (policyDateSelected) {
        // } else {
        //     ToastError('You have to select your policy start date');
        // }
        //step uploader
        setDuePremium(String(quotesByPlan[code]) ?? '')
        
        const payload = await payloadInitializer(code);

        console.log('payload vat qoute ', payload);
        const quoteStepId = getCookie('quote_step_id');

        try {
            const { data: apiResp } = await RielInterceptor.post<{
                result: any;
                message?: string;
            }>(
                `/api/service/step-upload?user=${userEmail}`,
                {
                    id: quoteStepId,
                    step: '2',
                    data: payload,
                },
                {
                    //   params: { user: localStorage.getItem('user_email') },
                    signal: controller.signal,
                },
            );
        } catch (error) {
            console.error('Error submitting proposal:', error);
        }

        // end step uploade
        setIsUpdatingQuotation(false);
        setShowAllPlans(false);
        router.push('/car/qoute/confirmation');
    };



    const disabledFutureDate = (current: any) => {
        const today = new Date();
        const constDate = new Date(today);
        constDate.setDate(today.getDate() + 1);
        return current && current.toDate() < constDate;
    };



    useEffect(() => {
        setToken(localStorage.getItem('token'));
        setUserEmail(localStorage.getItem('user_email'));
    }, []);

    useEffect(() => {
        // console.log('data. EffectDate frm hfddh ' + effectiveDate);
        // console.log('data. sumInsured frm hh ' + sumInsured);
        // console.log('data. duePremium frm hh ' + duePremium);

        const fetchQuotation = async () => {
            // Create an AbortController to cancel if needed
            const controller = new AbortController();
            if (!engineSize) {
                return ToastError('Please select an engine size.');
            }

            //step uploader
            const payload = {
                ProductCode: 'VPC001',
                ProductVersion: '1.0',
                EffectiveDate: effectiveDate,
                ExpiryDate: getExpiryDate(effectiveDate ?? ''),
                PlanType: planType,
                PolicyCustomerList: [
                    {
                        // ProposerName: formData.fullName,
                        IsInsured: 'Y',
                        IsPolicyHolder: 'Y',
                        IsOrgParty: 'Y',
                        // Mobile: formData.mobile,
                        // Email: formData.email,
                        // Address: formData.address,
                        // Occupation: formData.occupation,
                        // Phone: formData.mobile,
                    },
                ],
                PolicyLobList: [
                    {
                        ProductCode: 'VPC001',
                        PolicyRiskList: [
                            {
                                ProductElementCode: 'R00004',
                                EngineNo: engineSize,
                                Make: selectedBrand || 'Default Make',
                                Model: selectedCarModel || 'Default Model',
                                ManufactureDate:
                                    dayjs(yearManufacture).format('YYYY-MM-DD'),
                                // ChassisNo: formData.chassisNo,
                                // RegistrationNo: formData.registrationNo,
                                EngineCapacity: engineSize,
                                IsVehiclePurchaseWithTaxAllowance: 'Y',
                                IsVehiclePartAlteredFromOriginalSpec: 'Y',
                                DetailsOfAlteredVehicleSpec: 'fdsfdsfsdf',
                                InLast3YearsAnyLossesOrClaim:
                                    selectedClaimsType === 'Yes' ? 'Y' : 'N',
                                ClaimsDescription: claimDescription,
                                VehicleDrivenBy: 'fdsfdsf',
                                LicenseRevoked: 'Y',
                                LicenseRevokedReason: 'fsdfdsf',
                                VehicleUsed24Hrs: 'Y',
                                DoYouHaveALoanOrFinanceOnThisVehicle: 'Y',
                                WorkingHrsIncludeTravelToFromWork: 'Y',
                                WithinPhnomPenh: 'Y',
                                SocialDomesticPleasure: 'Y',
                                InConnectionOccupationBusiness: 'Y',
                                Other: 'fdsfdsf',
                                PlaceOfVehicleParkedAtNight: 'fdsfdsf',
                                VehicleParked: 'fdsfdsf',
                                IsYourCarWellMaintained: 'fdsfdsf',
                                CommercialAdPaintVehicle: 'Y',
                                PaintingValue: '1000',
                                DiscountType: 'NCD',
                                SumInsuredOption: sumInsured,
                                // DriverExperience: formData.yearsDriving,
                                DrivingLicenceType: 'LIGHT',
                                PrevInsuranceList: [
                                    {
                                        IsCurrentPolicyAvailable:
                                            selectedCurrentPolicy === 'Yes'
                                                ? 'Y'
                                                : 'N',
                                        PreviousPolicyInsuranceCompany: 'DIGIT',
                                        PrevPolicyExpiryDate: '2021-09-08',
                                        PrevPolicyNCB:
                                            selectedNCB?.replace('%', '') ?? '',
                                    },
                                ],
                            },
                        ],
                    },
                ],
            };

            // end step uploade

            try {
                // Compute dates as before
                const EffectDate = convertPolicyStartDate(
                    policyStartDate ?? '',
                );
                setIsUpdatingQuotation(true);
                setIsQuoteLoading(true);
                const { data: payload } = await RielInterceptor.post<{
                    data: { DuePremium: number; [k: string]: any };
                }>(
                    '/api/service/quotation',
                    {
                        ProductCode: 'VPC001',
                        ProductVersion: '1.0',
                        EffectiveDate: effectiveDate || '2024-12-09',
                        ExpiryDate: getExpiryDate(effectiveDate ?? ''),
                        PlanType: planType,
                        PolicyLobList: [
                            {
                                ProductCode: 'VPC001',
                                PolicyRiskList: [
                                    {
                                        ProductElementCode: 'R00004',
                                        EngineCapacity: engineSize.toString(),
                                        SumInsuredOption: sumInsured,
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        params: { user: localStorage.getItem('user_email') },
                        signal: controller.signal,
                    },
                );

                // console.log(
                //     'data.data.DuePremium →',
                //     JSON.stringify(payload, null, 2),
                // );

                if (typeof payload.data.DuePremium !== 'undefined') {
                    setDuePremium(payload.data.DuePremium.toString());
                    // console.log('DuePremium:', payload.data.DuePremium);
                    // console.log('EffectDate:', EffectDate);
                    // console.log('sumInsured:', sumInsured);
                    // console.log('duePremium state:', duePremium);
                }
                setIsQuoteLoading(false);
            } catch (err: any) {
                if (axios.isCancel(err) || err.name === 'CanceledError') {
                    console.warn('Request canceled');
                } else {
                    console.error('Error fetching quotation:', err);
                }
            } finally {
                controller.abort();
            }
        };

        if (engineSize && sumInsured) {
            // fetchQuotation();
        }
        setIsDateSelected(false);
    }, [
        engineSize,
        sumInsured,
        isDateSelected,
        expiryDate,
        planType,
        selectedClaimsType,
        claimDescription,
        selectedCurrentPolicy,
        selectedNCB,
        policyStartDate
    ]);

    const formatNumber = (num: any) => {
        const numStr = Number(num).toFixed(2).split('.');
        let integerPart = numStr[0];
        let lastThree = integerPart.slice(-3);
        let otherNumbers = integerPart.slice(0, -3);

        if (otherNumbers !== '') {
            lastThree = ',' + lastThree;
        }
        let formattedIntegerPart =
            otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;
        const decimalPart = '.' + numStr[1];

        return formattedIntegerPart + decimalPart;
    };

    const engineSizeOptions = useMemo<string[]>(() => {
        // If engineSize is null, fall back to empty string or omit entirely.
        const first = engineSize ?? '';
        return [first, '3500', '4000'];
    }, [engineSize]);

    // for mapping the playtype
    const reversedPlanTypeMapping = useMemo(() => {
        // Flip { label: code } → { code: label }
        return Object.fromEntries(
            Object.entries(planTypeMapping).map(([label, code]) => [
                code,
                label,
            ]),
        );
    }, []);

    const getPlanLabel = (code: string) => {
        return reversedPlanTypeMapping[code] || code;
    };

    // for 4 plantype quote data
    const planEntries = useMemo(
        () =>
            planTypeOptions.map((label) => ({
                label,
                code: planTypeMapping[label],
            })),
        [], // planTypeOptions/planTypeMapping are static here
    );

    // 4-quote state
    const [quotesByPlan, setQuotesByPlan] = useState<
        Record<string, number | null>
    >({});
    const [loadingByPlan, setLoadingByPlan] = useState<Record<string, boolean>>(
        {},
    );
    const [errorByPlan, setErrorByPlan] = useState<
        Record<string, string | null>
    >({});
    const [showAllPlans, setShowAllPlans] = useState(true);

    //   Fetching all 4 quotes together
    useEffect(() => {
        if (!engineSize || !sumInsured || !effectiveDate) return;
      
        if (!engineSize) {
          ToastError('Please select an engine size.'); // side effect only
          return;                                      // <-- return void, not the ToastError result
        }
      
        // Decide what to fetch: all 4 initially, otherwise just the selected one
        const requestedPlans = showAllPlans
          ? planEntries.map((p) => p.code)
          : planType
            ? [planType]
            : [];
      
        if (requestedPlans.length === 0) return;
      
        // init loading & clear errors for the requested plans
        setLoadingByPlan((prev) => {
          const next = { ...prev };
          requestedPlans.forEach((code) => (next[code] = true));
          return next;
        });
      
        setErrorByPlan((prev) => {
          const next = { ...prev };
          requestedPlans.forEach((code) => (next[code] = null));
          return next;
        });
      
        const controller = new AbortController();
      

        (async () => {
          const results = await Promise.all(
            requestedPlans.map(async (code) => {
              try {
                const { data: payload } = await RielInterceptor.post<{
                  data: { DuePremium: number };
                }>(
                  '/api/service/quotation',
                  {
                    ProductCode: 'VPC001',
                    ProductVersion: '1.0',
                    EffectiveDate: effectiveDate,
                    ExpiryDate: effectiveDate ? getExpiryDate(effectiveDate) : '',
                    PlanType: code,
                    PolicyLobList: [
                      {
                        ProductCode: 'VPC001',
                        PolicyRiskList: [
                          {
                            ProductElementCode: 'R00004',
                            EngineCapacity: String(engineSize),
                            SumInsuredOption: sumInsured,
                          },
                        ],
                      },
                    ],
                  },
                  {
                    params: { user: localStorage.getItem('user_email') ?? '' },
                    signal: controller.signal,
                  },
                );
      
                return { code, due: payload.data.DuePremium };
              } catch (e: any) {
                // Optional: treat cancellations specially
                if (axios.isCancel?.(e)) return { code, canceled: true as const };
                return { code, error: e?.message || 'Failed to fetch quote' };
              }
            }),
          );
      
          setQuotesByPlan((prev) => {
            const next = { ...prev };
            results.forEach((r) => {
              if ('due' in r) next[r.code] = r.due!;
            });
            return next;
          });
      
          setLoadingByPlan((prev) => {
            const next = { ...prev };
            requestedPlans.forEach((code) => (next[code] = false));
            return next;
          });
      
          setErrorByPlan((prev) => {
            const next = { ...prev };
            results.forEach((r) => {
              if ('error' in r) next[r.code] = r.error!;
            });
            return next;
          });
        })();
      
        // cleanup
        return () => controller.abort();
      }, [
        engineSize,
        sumInsured,
        effectiveDate,
        showAllPlans,
        planType,
        planEntries,
        selectedClaimsType,
        claimDescription,
        selectedNCB,
        selectedCurrentPolicy
         // optional: omit if it's stable via useMemo([])
      ]);
      

      const [inputValue, setInputValue] = useState("");
      
      useEffect(() => {
          // If >= 3 characters → debounce 300ms
          // If < 3 characters → debounce 800ms
          const delay = inputValue.length >= 3 ? 1800 : 3200;
      
          const handler = setTimeout(() => {
              setClaimDescription(inputValue); 
          }, delay);
      
          return () => clearTimeout(handler); // cleanup
      }, [inputValue]);
      


    // keep store.duePremium in sync with the selected plan’s quote (if available)
    useEffect(() => {
        if (planType && quotesByPlan[planType] != null) {
            setDuePremium(String(quotesByPlan[planType]));
        }
    }, [planType, quotesByPlan, duePremium]);

    const stepNumber: number = 2;


    const invitedproposal_ = getCookie('invitedproposal');
            // const quote_step_id = getCoo..kie('quote_step_id');
    if (invitedproposal_) {
        document.cookie ="invitedproposal=; Path=/; Max-Age=0; SameSite=Lax";
    }
    return (
        <div className='w-full bg-transparent relative font-arboria'>
            <div className='absolute w-full top-0 right-0 h-[553px] flex justify-end bg-[linear-gradient(180deg,_rgba(19,_81,_156,_0.3)_0%,_rgba(116,_181,_255,_0)_100%)]'>
                <Image src={righthead} alt='righthead' />
            </div>
            <TheHeader />

            <div className='w-full max-md:bg[#F5F5F5] relative max-w-[1174px] px-4 sm:px-5 md:px-8 min-[1200px]:px-0 py-0 mx-auto z-[2]'>
                {/* Main Container */}
                <QuoteButton stepFromProps={stepNumber} />
                <div className='w-full mt-4 md:mt-8'>
                    {/* Vehicle Information */}
                    <div className='flex items-start md:items-center gap-4 pb-[18px] md:pb-8 '>
                        <Image
                            src={BackIcon}
                            alt='back'
                            className='md:hidden cursor-pointer'
                            // onClick={() => router.back()}
                        />
                        <Image
                            src={maruti}
                            alt='Car Icon'
                            className='w-12 h-12 max-md:hidden'
                        />
                        <div className='flex flex-col'>
                            <h2 className='text-lg md:text-2xl text-heading leading-none md:text-primary font-medium'>
                                {selectedBrand || 'Maruti Alto 800'}
                            </h2>
                            <div className='flex flex-row items-center gap-4'>
                                <p className='text-black'>
                                    Active Policy Start Date:{' '}
                                    <span className='font-medium md:text-primary'>
                                        {policyStartDate}
                                    </span>
                                </p>
                                <button>
                                    <Image
                                        onClick={showModal}
                                        src={edit}
                                        alt='edit'
                                    />
                                    <Modal
                                        open={open}
                                        title='Policy start date'
                                        onOk={handleOk}
                                        onCancel={handleCancel}>
                                        <Calendar
                                            fullscreen={false}
                                            onChange={(value) => {
                                                setPolicyStartDate(
                                                    value?.format(
                                                        'MMM DD, YYYY',
                                                    ),
                                                );
                                                setEffectiveDate(
                                                    getNextDate(
                                                        value?.format(
                                                            'YYYY-MM-DD',
                                                        ),
                                                    ),
                                                );
                                                setPolicyDateSelected(true);
                                            }}
                                            disabledDate={disabledFutureDate}
                                        />
                                    </Modal>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Form Section for large screen*/}
                    <div className='gap-10 mb-8 flex flex-wrap bg-red-00 w-[calc(100%-0px)] justify-between max-md:hidden'>
                        <div className='flex flex-wrap gap-5'>

                        
                        <div className='flex flex-col gap-2'>
                            <h6 className='text-[9px] text-black uppercase leading-none pl-2'>
                                In Last 3 Years Any losses Or Claim
                            </h6>

                            <div className='w-full bg-orange-0 flex h-10 rounded-[6px] bg-white py-1'>
                                <div className='flex w-[35%] flex-row bg-green-00 items-center justify-between gap-4 px-5'>
                                    <TheSelect
                                        label='Claim'
                                        value={selectedClaimsType || 'No'}
                                        options={claimOptions}
                                        onValueChange={setSelectedClaimsType}
                                        labelClassName='block text-[12px] font-normal leading-none'
                                        triggerClassName='w-[65px] border-none h-[25px] text-[12px] text-primary bg-[#1E96FC1A] rounded-[5px] font-medium'
                                    />
                                </div>

                                {/* <div className='flex flex-row items-center justify-between gap-4 px-5 border-r border-r-[#1E96FC80]'>
                                    <TheSelect
                                        label='NCD'
                                        value={selectedNCB ?? ''}
                                        options={NCBOptions}
                                        onValueChange={handleNCBChange}
                                        labelClassName='block text-[12px] font-normal leading-none'
                                        triggerClassName='w-[65px] border-none h-[25px] text-[12px] text-primary bg-[#1E96FC1A] rounded-[5px] font-medium'
                                    />
                                </div> */}

                                <div className='flex !w-full bg-red-00 flex-row items-center justify-between gap-4 px-5'>
                                    <TheSelect
                                        label='Is Current Policy Available'
                                        value={selectedCurrentPolicy ?? ''}
                                        options={CurrentPolicyAvailableOptions}
                                        onValueChange={
                                            handleCurrentPolicyAvailableChange
                                        }
                                        labelClassName='block text-[12px] font-normal leading-none'
                                        triggerClassName='w-[65px] border-none h-[25px] text-[12px] text-primary bg-[#1E96FC1A] rounded-[5px] font-medium'
                                    />
                                </div>
                            </div>
                            {selectedClaimsType === 'Yes' && (
                                <div className='w-[400px] bg-orange-00 flex h-10 rounded-[6px] bg-white py-1 items-center px-5 gap-4'>
                                    <p className='block text-[12px] font-normal leading-none'>
                                        Claims Description :
                                    </p>
                                    <input
                                        className='outline-none'
                                        type='text'
                                        value={claimDescription ?? ''}
                                        onChange={(e) => setInputValue(e.target.value)}
                                    />
                                </div>
                            )}
                        </div>


                        
                        <div className='w-72 bg '>
                                    <div className='text-[9px] text-black font-normal leading-none uppercase pl-2 mb-2'>
                                        Sum Insured
                                    </div>
                                    <div className="rounded-[6px] bg-white py-1 h-10 px-2 flex flex-col">

                                    
                                    <div className='flex justify-between items-center'>
                                        <p className='text-[10px] text-primary font-medium'>
                                            $10,000
                                        </p>
                                        <p className='text-[10px] text-primary font-medium'>
                                            $1,00,000
                                        </p>
                                    </div>
                                    <Slider
                                        value={[
                                            10000 +
                                                (Number(sumInsured) - 1) * 1000,
                                        ]}
                                        onValueChange={(value: number[]) => {
                                            const mappedValue =
                                                (value[0] - 10000) / 1000 + 1;
                                            setSumInsured(
                                                mappedValue.toString(),
                                            );
                                        }}
                                        defaultValue={[10000]}
                                        min={10000}
                                        max={100000}
                                        step={1000}
                                        className='mt-[9px]'
                                    />
                                    </div>
                                </div>

                                </div>



                        {/* Engine Size */}
                        <div className='flex flex-col justify-between'>
                            {engineSize && (
                                <TheSelect
                                    label='Engine Size'
                                    disabled
                                    defaultValue={engineSize ?? ''}
                                    options={engineSizeOptions}
                                    labelClassName='text-[9px] text-black font-normal leading-none uppercase leading-none'
                                    triggerClassName='w-[140px] border-none h-10 bg-[#1E96FC33] rounded-[6px] text-[18px] text-primary font-medium'
                                />
                            )}
                        </div>
                    </div>


                    <div className='md:hidden flex flex-col gap-3 mb-[22px] w-full py-5 px-2 borde bg-[#F5F5F5] rounded-md max-md:shadow-[0_4px_4px_0_#98989840]'>
                        <div className='flex flex-wrap gap-3'>
                            <div className='flex flex-col gap-1'>
                                {sumInsured && (
                                    <TheSelect
                                        label='Sum Insured'
                                        value={sumInsured ?? ''}
                                        options={sumInsuredOptions}
                                        onValueChange={(arg) =>
                                            setSumInsured(arg)
                                        }
                                        labelClassName='text-[8px] text-[#13519C] font-medium leading-none uppercase'
                                        triggerClassName='text-primary border-[0.5px] border-[#D0D0D0] rounded-[5px]'
                                    />
                                )}
                            </div>
                            <div className='flex flex-col gap-1'>
                                {engineSize && (
                                    <TheSelect
                                        disabled
                                        label='Engine Size'
                                        defaultValue={engineSize ?? ''}
                                        options={engineSizeOptions}
                                        labelClassName='text-[8px] text-[#13519C] font-medium leading-none uppercase'
                                        triggerClassName='text-primary border-[0.5px] border-[#D0D0D0] rounded-[5px]'
                                    />
                                )}
                            </div>
                            <div className='flex flex-col gap-1'>
                                <TheSelect
                                    label='Is Current Policy Available'
                                    value={selectedCurrentPolicy ?? ''}
                                    options={CurrentPolicyAvailableOptions}
                                    onValueChange={
                                        handleCurrentPolicyAvailableChange
                                    }
                                    labelClassName='text-[8px] text-[#13519C] font-medium leading-none uppercase'
                                    triggerClassName='text-primary border-[0.5px] border-[#D0D0D0] rounded-[5px]'
                                />
                            </div>
                            {/* <div className='flex flex-col gap-1'>
                                <TheSelect
                                    label='NCD'
                                    value={selectedNCB ?? ''}
                                    options={NCBOptions}
                                    onValueChange={handleNCBChange}
                                    labelClassName='text-[8px] text-[#13519C] font-medium leading-none uppercase'
                                    triggerClassName='text-primary border-[0.5px] border-[#D0D0D0] rounded-[5px]'
                                />
                            </div> */}
                            <div className='flex flex-col gap-1'>
                                <TheSelect
                                    label='Claim'
                                    value={selectedClaimsType || 'No'}
                                    onValueChange={setSelectedClaimsType}
                                    options={claimOptions}
                                    labelClassName='text-[8px] text-[#13519C] font-medium leading-none uppercase'
                                    triggerClassName='text-primary border-[0.5px] border-[#D0D0D0] rounded-[5px]'
                                />
                            </div>
                            {selectedClaimsType === 'Yes' && (
                            <div className='w-full md:hidden bg-orange-00 border-[0.5px] border-[#D0D0D0] h-10 rounded-[6px] truncate flex py-1 items-center px-5 gap-4'>
                                <p className='text-[12px] text-[#13519C] font-medium leading-none uppercase '>
                                    Claims Description :
                                </p>
                                <input
                                value={claimDescription ?? ''}
                                onChange={(e) => setInputValue(e.target.value)}
                                    className='outline-none bg-transparent'
                                    type='text'
                                    name=''
                                    id=''
                                />
                            </div>
                        )}
                            <div className='flex flex-col gap-1 w-full'>
                                {planType && (
                                    <>


                                        {/*  select itself, without the built-in label */}
                                        <PlanTypeCardSelect
                                                legend='PLAN TYPE'
                                                options={planTypeSelectOptions}
                                                selectedLabel={showAllPlans ? ALL_PLANS_LABEL : getPlanLabel(planType ?? '')}
                                                onSelect={handlePlanTypeChange} // label → code ( mapper)
                                                name='planTypeDesktop'
                                            />
                                    </>
                                )}
                            </div>
                        </div>
                        
                    </div>

                    <div className='w-full grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_278px] gap-10'>
                        <div className='grid grid-cols-1 lg:grid-cols-[230px_minmax(0,1fr)] gap-10'>
                            <div className='max-md:hidden'>
                                <div className='flex flex-col gap-1'>
                                    {planType && (
                                        <>
                                            {/* <TheSelect
                                                // label='Plan Type'
                                                value={getPlanLabel(planType)}
                                                options={planTypeOptions}
                                                itemClassName='truncate block'
                                                contentClassName='!max-w-[calc(100vw-80px)]'
                                                labelClassName='text-[9px] text-black font-normal leading-none uppercase'
                                                triggerClassName='border-none bg-white text-primary font-medium text-sm rounded-[6px] [&>span]:truncate [&>span]:block bg'
                                                onValueChange={
                                                    handlePlanTypeChange
                                                }
                                            /> */}
                                            <PlanTypeCardSelect
                                                legend='PLAN TYPE'
                                                options={planTypeSelectOptions}
                                                selectedLabel={showAllPlans ? ALL_PLANS_LABEL : getPlanLabel(planType ?? '')}
                                                onSelect={handlePlanTypeChange} // label → code ( mapper)
                                                name='planTypeDesktop'
                                            />
                                        </>
                                    )}
                                </div>

                            </div>

                            {/* Plans List */}
                            <div className='flex flex-col gap-4'>
                                {showAllPlans
                                    ? // Show all 4 plans initially
                                      planEntries.map(({ label, code }) => (
                                          <QuotePlanCard
                                              key={code}
                                              insurerLogo={fortegeneral}
                                              heroImage={insurance}
                                              closeIcon={closeIcon}
                                              phoneIcon={tele}
                                              policyInfoIcon={policyInfo}
                                              sumInsuredIndex={sumInsured ?? ''}
                                              planTypeLabel={label}
                                              policyStartDate={policyStartDate}
                                              duePremium={
                                                  quotesByPlan[code] != null
                                                      ? Number(
                                                            quotesByPlan[code],
                                                        )
                                                      : null
                                              }
                                              isQuoteLoading={
                                                  !!loadingByPlan[code]
                                              }
                                              clauses={clauses}
                                              onPayNow={() => {
                                                  // selecting the plan and proceeding
                                                  setPlanType(code);
                                                  
                                                  // ensure duePremium in store is ready
                                                  console.log("code ",code)
                                                  if (
                                                      quotesByPlan[code] != null
                                                  ) {
                                                      setDuePremium(
                                                          String(
                                                              quotesByPlan[
                                                                  code
                                                              ],
                                                          ),
                                                      );
                                                  }
                                                  handleSubmit(code);
                                              }}
                                          />
                                      ))
                                    : // After user selects a plan type, show only that card
                                      !!planType && (
                                          <QuotePlanCard
                                              key={planType}
                                              insurerLogo={fortegeneral}
                                              heroImage={insurance}
                                              closeIcon={closeIcon}
                                              phoneIcon={tele}
                                              policyInfoIcon={policyInfo}
                                              sumInsuredIndex={sumInsured ?? ''}
                                              // human label for the selected code
                                              planTypeLabel={getPlanLabel(
                                                  planType,
                                              )}
                                              policyStartDate={policyStartDate}
                                              duePremium={
                                                  quotesByPlan[planType] != null
                                                      ? Number(
                                                            quotesByPlan[
                                                                planType
                                                            ],
                                                        )
                                                      : duePremium
                                                        ? Number(duePremium)
                                                        : null
                                              }
                                              isQuoteLoading={
                                                  !!loadingByPlan[planType]
                                              }
                                              clauses={clauses}
                                              onPayNow={() => handleSubmit(planType ?? '')}
                                          />
                                      )}
                            </div>
                        </div>

                        <div className='relative bg-[linear-gradient(180deg,_#1E96FC_0%,_rgba(19,_81,_156,_0)_100%)] flex rounded-[10px] p-[1px]'>
                            <div className='p-6 flex-1 bg-white z-10 rounded-[9.5px]'>
                                <h3 className='text-lg text-[#13519C] font-semibold mb-4'>
                                    Why Rielverse?
                                </h3>
                                <ul className='space-y-4 text-[12px] font-medium py-2'>
                                    {whyRielverse.map(({ icon, text }) => (
                                        <li
                                            key={text}
                                            className='flex items-center gap-2'>
                                            <div className='flex justify-center size-[21px] bg-[#1E96FC17] rounded'>
                                                <Image src={icon} alt={text} />
                                            </div>
                                            <p className='text-xs text-[#464646]'>
                                                {text}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <CarFooter />
        </div>
    );
}
