'use client';

import CarFooter from '@/components/footer/CarFooter';
import { useCarStore,resetCarStore } from '@/store/carStore';
import { FileUp } from 'lucide-react';
import Image from 'next/image';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import arrow from '../../../../../public/Icons/Reilverse_Assets/Vector white.svg';
import righthead from '../../../../../public/Icons/Reilverse_Assets/bg_right.svg';
import closeIcon from '../../../../../public/Icons/Reilverse_Assets/closeIcon.svg';
import insurance from '../../../../../public/Icons/Reilverse_Assets/forte.png';
import vectorright from '../../../../../public/Icons/Reilverse_Assets/vectorright.svg';

import { Button } from '@/components/ui/button';
import debounce from 'lodash/debounce';

import TheHeader from '@/components/landingPage/the-header';
import QuoteButton from '@/components/quotes/QuoteButton';
import { ToastError, ToastSuccess } from '@/components/ui/custom/toast';
import { TheModal } from '@/components/ui/dialog';
import { Form, FormWrapper } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { TheSelect } from '@/components/ui/select';
import {
    QuoteConfirmationSchema,
    defaultValues,
    quoteConfirmationFormFields,
} from '@/features/quote/constants';
import RielInterceptor from '@/lib/interceptor';
import { ApiResponse, ProposalResult,SpecificProposalResult,SpecificProposalResultApiResponse } from '@/types/quotes';
import { coustomerDetails } from '@/utils/constants';
import { zodResolver } from '@hookform/resolvers/zod';
import { Modal } from 'antd';
import axios from 'axios';
import crypto from 'crypto';
import dayjs from 'dayjs';
import { useRouter, useSearchParams } from 'next/navigation';
import Script from 'next/script';
import { useForm } from 'react-hook-form';
// import Base64 from 'crypto-js/enc-base64';
declare const AbaPayway: {
    checkout: () => void;
};

declare global {
    interface Window {
        AbaPayway?: { checkout: () => void };
    }
}

export interface QuoteFormValues {
    fullName: string;
    mobile: string;
    email: string;
    address: string;
    occupation: string;
    chassisNo: string;
    registrationNo: string;
    yearsDriving: string;
}

const ConfirmationPage = () => {
    const [error, setError] = useState<string | null>(null);
    const params = useSearchParams();
    const router = useRouter();
    const redirectValue = params.get('redirect');

    // Extract only the pathname from redirectValue
    const cleanRedirectValue = redirectValue
        ? redirectValue.split('?')[0] // remove query params
        : null;
    const [dialogOpen, setDialogOpen] = useState(false);
    const [token, setToken] = useState<string | null>(null);
    const [firstNameState, setfirstNameState] = useState<string | null>(null);
    const [mobileState, setMobileState] = useState<string | null>(null);
    const [userEmail, setUserEmail] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [open, setOpen] = useState<boolean>(false);
    const [ShareQuote, setShareQuote] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [currentStep, setCurrentStep] = useState<number>(0);

    const [proposalData, setProposalData] = useState<
    SpecificProposalResultApiResponse['result'] | null
    >(null);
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
        setSelectedNCB,
        selectedNCB,
    } = useCarStore();

    const formRef = useRef<HTMLFormElement | null>(null);

    const indianFormatter = new Intl.NumberFormat('en-IN', {
        maximumFractionDigits: 2,
    });

    const [paywayReady, setPaywayReady] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            if (typeof window !== 'undefined' && window.AbaPayway?.checkout) {
                setPaywayReady(true);
                clearInterval(timer);
            }
        }, 100);
        return () => clearInterval(timer);
    }, []);

    const form = useForm({
        defaultValues,
        resolver: zodResolver(QuoteConfirmationSchema),
    });
    let { control, watch, reset, getValues } = form;
    // let stepNumber: number = 3;
    const [stepNumber, setStepNumber] = useState<number>(3);

    const payloadInitializer = async () => {
        const formData = getValues();
        let awaited_data = await steData(1);
        const invitedproposal_ = getCookie('invitedproposal');
        let d = awaited_data.data;
        if(!d){
            d = awaited_data;
        }
// console.log("d.duePremium ?? d.DuePremium ", d )

        const payload = {
            ProductCode: 'VPC001',
            ProductVersion: '1.0',
            EffectiveDate: effectiveDate || d.EffectiveDate,
            ExpiryDate: getExpiryDate(effectiveDate ?? d.EffectiveDate),
            PlanType: planType || d.planType,
            duePremium: d.duePremium ?? d.DuePremium,
            PolicyCustomerList: [
                {
                    ProposerName: firstNameState,
                    IsInsured: 'Y',
                    IsPolicyHolder: 'Y',
                    IsOrgParty: 'Y',
                    Mobile: mobileState,
                    Email: formData.email,
                    Address: formData.address,
                    Occupation: formData.occupation,
                    Phone: mobileState,
                },
            ],
            PolicyLobList: [
                {
                    ProductCode: 'VPC001',
                    PolicyRiskList: [
                        {
                            ProductElementCode: 'R00004',
                            EngineNo:
                                engineSize ||
                                d.PolicyLobList[0].PolicyRiskList[0]
                                    .EngineCapacity,
                            Make:
                                selectedBrand ||
                                d.PolicyLobList[0].PolicyRiskList[0].Make,
                            Model:
                                selectedCarModel ||
                                d.PolicyLobList[0].PolicyRiskList[0].Model,
                            ManufactureDate: dayjs(
                                yearManufacture ||
                                    d.PolicyLobList[0].PolicyRiskList[0]
                                        .ManufactureDate,
                            ).format('YYYY-MM-DD'),
                            ChassisNo: formData.chassisNo,
                            RegistrationNo: formData.registrationNo,
                            EngineCapacity:
                                engineSize ||
                                d.PolicyLobList[0].PolicyRiskList[0]
                                    .EngineCapacity,
                            IsVehiclePurchaseWithTaxAllowance: 'Y',
                            IsVehiclePartAlteredFromOriginalSpec: 'Y',
                            DetailsOfAlteredVehicleSpec: 'fdsfdsfsdf',
                            InLast3YearsAnyLossesOrClaim: selectedClaimsType
                                ? selectedClaimsType === 'Yes'
                                    ? 'Y'
                                    : 'N'
                                : d.PolicyLobList[0].PolicyRiskList[0]
                                      .InLast3YearsAnyLossesOrClaim,
                            ClaimsDescription:
                                claimDescription ||
                                d.PolicyLobList[0].PolicyRiskList[0]
                                    .ClaimsDescription,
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
                            SumInsuredOption:
                                sumInsured ||
                                d.PolicyLobList[0].PolicyRiskList[0]
                                    .SumInsuredOption,
                            DriverExperience: formData.yearsDriving,
                            DrivingLicenceType: 'LIGHT',
                            PrevInsuranceList: [
                                {
                                    IsCurrentPolicyAvailable:
                                        selectedCurrentPolicy ||
                                        d.PolicyLobList[0].PolicyRiskList[0]
                                            .PrevInsuranceList[0]
                                            .IsCurrentPolicyAvailable === 'Yes'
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

        return [payload, awaited_data];
    };

    function getCookie(name: string): string | undefined {
        const match = document.cookie
            .split('; ')
            .find((c) => c.startsWith(name + '='));
        if (!match) return undefined;
        return decodeURIComponent(match.split('=')[1]);
    }
    // debouncedUpload is for not updating the store data
    async function steData(debouncedUpload: number) {
        //  Grab  cookies
        const token = getCookie('token');
        const quoteStepId = getCookie('quote_step_id');
        const invitedproposal_ = getCookie('invitedproposal');
        const invitedproposal_test = getCookie('invitedproposal_test');
        // console.log("invitedproposal ",invitedproposal_)
        // console.log("invitedproposal_test ",invitedproposal_test)
        const userEmail = getCookie('user_email');
        // console.log("userEmail ttkt ",userEmail)
        let d;
        let step_from_api;

        const url =
            `/api/service/get-quote-step-upload/${quoteStepId}` +
            `?user=${encodeURIComponent(userEmail ?? '')}`;
            const saved = localStorage.getItem('car_payment_context');
            const ctx = saved ? JSON.parse(saved) : null;
            // console.log("from locallll ",ctx);
            

        if(ctx){
            d=ctx.ProposalData.ProposalDetails;
            step_from_api=4;
            setProposalData(ctx.ProposalData);
        }
        else if (!invitedproposal_) {
            try {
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

                // console.log("resp checking.. ",step);
    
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
    
                // console.log('stepstepstep s', step);
    
                d = step.data;
    
                if (debouncedUpload) {
                    return step;
                }
                // 1) Plan / dates
                setCurrentStep(step.step);
                setStepNumber(step.step);
                step_from_api = step.step;
            } catch (error) {
                console.error('Failed to fetch proposal:', error);
                // router.push('/car');
                if (debouncedUpload && d) {
                    return d;
                }
            }
        } else {
            try {
                const response = await RielInterceptor.get(
                    `/api/service/get-specific-proposal/${invitedproposal_}?user=${localStorage.getItem('user_email')}`,
                );


                d= response.data.data._doc.ProposalDetails;
                // console.log('Specific Proposal Response:', d);
                step_from_api=3;
                if (debouncedUpload) {
                    return d;
                }
            } catch (error) {
                console.error('Failed to fetch specific proposal:', error);
            }
        }

        setPlanType(d.PlanType);
        setEffectiveDate(d.EffectiveDate ? d.EffectiveDate : effectiveDate);
        // store expects policyStartDate as YYYY‑MM‑DD too:
        setPolicyStartDate(d.EffectiveDate ? d.EffectiveDate : effectiveDate);
        setDuePremium(d.DuePremium || d.duePremium);

        // console.log('on mount d.duePremium ', d.DuePremium);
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
        // 2b) if captured make/model/manufacture in step 2…
        if (risk.Make && risk.Model && risk.ManufactureDate) {
            setSelectedBrand(risk.Make);
            setSelectedCarModel(risk.Model);
            setYearManufacture(risk.ManufactureDate);
        }
        setfirstNameState(d.PolicyCustomerList[0]?.ProposerName || '');
        setMobileState(d.PolicyCustomerList[0]?.Mobile || '');

        // 2️ prepare form values:
        const formDefaults: QuoteFormValues = {
            fullName: d.PolicyCustomerList[0]?.ProposerName || '',
            mobile: d.PolicyCustomerList[0]?.Mobile || '',
            email: d.PolicyCustomerList[0]?.Email || '',
            address: d.PolicyCustomerList[0]?.Address || '',
            occupation: d.PolicyCustomerList[0]?.Occupation || '',
            chassisNo: risk.ChassisNo || '',
            registrationNo: risk.RegistrationNo || '',
            yearsDriving: String(risk.DriverExperience || ''),
        };

        // 3 reset the form so those values appear in inputs:
        reset(formDefaults);

        if (step_from_api === 3) {
            handleSubmit();
            // document.cookie ="invitedproposal=; Path=/; Max-Age=0; SameSite=Lax";
        }

        return d;
    }

    // for update the plantype
    useEffect(() => {
        steData(0);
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
    }, [reset, watch]);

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
            if (currentStep >= 2) {
                return;
            }

            // --- NEW LOGIC: if URL contains invitedproposal then always go to confirmation --- //
            const hasInvitedProposal =
                window.location.search.includes('invitedproposal=');
                // console.log("cleanRedirectValue ",hasInvitedProposal)
            if (hasInvitedProposal) {
                router.push('/car/qoute/confirmation');
                return;
            } else {
                const quoteStepId = getCookie('quote_step_id');
                const invitedproposal_ = getCookie('invitedproposal');
                if(!quoteStepId && !invitedproposal_){
                    router.push(`/car`);
                }
                // document.cookie ="invitedproposal=; Path=/; Max-Age=0; SameSite=Lax";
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

    const showingQuoteModal = async () => {
        const willOpen = !ShareQuote;

        setShareQuote(willOpen);

        if (willOpen) {
            try {
                await RielInterceptor.post(
                    `/api/service/send-email-to-user?user=${localStorage.getItem('user_email')}`,
                    {
                        data: proposalData,
                    },
                );
                const invitedproposal_ = getCookie('invitedproposal');
            // const quote_step_id = getCookie('quote_step_id');
            if (invitedproposal_) {
                document.cookie ="invitedproposal=; Path=/; Max-Age=0; SameSite=Lax";
            }
            } catch (error) {
                console.error('Email sending failed:', error);
            }
        }
    };

    // for counter
    const [count, setCount] = useState(10);

    // console.log('yearManufacture from conf ' + yearManufacture);
    // console.log('effectiveDate from conf ' + effectiveDate);
    // console.log('selectedCarModel from conf ' + selectedCarModel);

    // for form step upload
    // const form = useForm({
    //     defaultValues,
    //     resolver: zodResolver(QuoteConfirmationSchema),
    // });

    const duePremiumRef = useRef(duePremium);
    useEffect(() => {
        duePremiumRef.current = duePremium;
    }, [duePremium]);

    // Build a debounced uploader once
    const debouncedUpload = useRef(
        debounce(async (formData: QuoteFormValues) => {
            // reconstruct the exact payload shape API wants:
            const [payload, awaited_data] = await payloadInitializer();
            let d = awaited_data;
            const quoteStepId = getCookie('quote_step_id');
            if (duePremium == null) return;
            // console.log('on mount d.duePremium  kkk ', d.duePremium);

            // then fire API call
            await RielInterceptor.post(
                `/api/service/step-upload?user=${localStorage.getItem('user_email')}`,
                {
                    id: quoteStepId,
                    step: '2',
                    data: {
                        ...payload,
                        duePremium: d.DuePremium || d.duePremium,
                        ProposalData:
                            proposalData || awaited_data.awaited_data || '',
                    },
                },
            );
        }, 500 /* ms debounce delay */),
    ).current;

    // Watch the form and invoke the debounced uploader
    useEffect(() => {
        const sub = watch((newVals, { name, type }) => {
            if (type === 'change') {
                debouncedUpload(newVals as QuoteFormValues);
            }
        });
        return () => sub.unsubscribe();
    }, [watch, debouncedUpload]);

    useEffect(() => {
        if (ShareQuote) {
            const timer = setInterval(() => {
                setCount((prevCount) => {
                    if (prevCount <= 1) {
                        clearInterval(timer);
                        // router.push('/');
                        setShareQuote(!ShareQuote);
                        return 0;
                    }
                    return prevCount - 1;
                });
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [ShareQuote, router]);

    // Helper function to get the next day
    const getNextDate = (dateStr: string): string => {
        const date = new Date(dateStr);
        date.setDate(date.getDate() + 1);
        return date.toISOString().split('T')[0];
    };

    // Helper function to get the expiry date (1 year after effective date)
    const getExpiryDate = (effectiveDate: string): string => {
        const date = new Date(effectiveDate);
        date.setFullYear(date.getFullYear() + 1);
        return date.toISOString().split('T')[0];
    };


    let proposalResult: React.SetStateAction<SpecificProposalResult | null>;
    let d: any;

    const handleSubmit = form.handleSubmit(async (formData) => {
        // console.log("loading")
        if (loading) return;
        // console.log("loading not..")
        const saved = localStorage.getItem('car_payment_context');
        const ctx = saved ? JSON.parse(saved) : null;
        // console.log("loading not..",ctx)
        let [payload, awaited_data] = [null, null];

        if(ctx){
            d=ctx.ProposalData.ProposalDetails;
            // setProposalData(d)
            // setProposalData(proposalResult);
            // console.log('d fom -aaaa awaited_data', d);
        }else{
            [payload, awaited_data] = await payloadInitializer();
            d = awaited_data;
        }

        // console.log('d fom relaod ', awaited_data);
        // console.log('d fom -aaaa ', payload);

        if (duePremium == null) return;

        // console.log('from handleSubmit payloadInitializer ', d);

        setLoading(true);
        const controller = new AbortController();

        if (d.step < 3 && !ctx) {
            try {
                // 1️⃣ Send POST via Axios interceptor
                const { data: apiResp } = await RielInterceptor.post<{
                    result: any;
                    message?: string;
                }>('/api/service/proposal-application', payload, {
                    params: { user: localStorage.getItem('user_email') },
                    signal: controller.signal,
                });

                // 2️⃣ Handle success
                proposalResult = apiResp.result;
                setProposalData(proposalResult);
                ToastSuccess('Proposal sent successfully.');

                setError(null);
            } catch (err: any) {
                // 3️⃣ Centralized error handling
                if (axios.isCancel(err) || err.name === 'CanceledError') {
                    console.error('Request canceled');
                } else {
                    console.error('Error submitting proposal:', err);
                    setError(
                        'An error occurred while submitting your application.',
                    );
                    ToastError(
                        err.response?.data?.message ||
                            err.message ||
                            'An error occurred',
                    );
                }
                setLoading(false);
                controller.abort();
                return;
            }
        } else {
            proposalResult = d.data;
            // console.log('proposalResult you d', d);
            if(!ctx){
                setProposalData(proposalResult);
            }
        }

        try {
            // start step uploader
            if (proposalResult) {
                const quoteStepId = getCookie('quote_step_id');
                const { data: apiResp } = await RielInterceptor.post<{
                    result: any;
                    message?: string;
                }>(
                    `/api/service/step-upload?user=${localStorage.getItem('user_email')}`,
                    {
                        id: quoteStepId,
                        step: '3',
                        data: {
                            ...payload || {},
                            duePremium: d.DuePremium || d.duePremium,
                            ProposalData: proposalResult,
                        },
                    },
                    {
                        //   params: { user: localStorage.getItem('user_email') },
                        signal: controller.signal,
                    },
                );
                persistPaymentContext({
                              
                              duePremium: d.DuePremium || d.duePremium,
                              ProposalData: proposalResult,
                            });
            }
        } catch (error) {
            console.error('Error submitting proposal:', error);
        } finally {
            // end step uploade

            setLoading(false);
            controller.abort();
            setIsModalOpen(true);
            

            // if(invitedproposal_ && !quote_step_id){
            // document.cookie =`quote_step_id=${encodeURIComponent(invitedproposal_)}; Path=/; Max-Age=${60 * 60 * 24 * 365}; SameSite=Lax`;
            // }
        }
    });

    const handleOk = () => {
        setOpen(false);
    };

    const {
        startDate,
        quoteNo,
        name: defaultName,
        address: defaultAddress,
        occupation,
        scope,
    } = coustomerDetails;

    useEffect(() => {
        // This code runs only on the client
        setToken(localStorage.getItem('token'));
        setUserEmail(localStorage.getItem('user_email'));
    }, []);

    const vehicleRisk = useMemo(() => {
        // console.log("proposalData brush",proposalData)
        return {
            makeAndModel:
                proposalData?.ProposalDetails?.PolicyLobList[0]
                    ?.PolicyRiskList[0]?.Make || 'Default Make & Model',
            Model:
                proposalData?.ProposalDetails?.PolicyLobList[0]
                    ?.PolicyRiskList[0]?.Model || 'Default Make & Model',
            manufactureDate:
                proposalData?.ProposalDetails?.PolicyLobList[0]
                    ?.PolicyRiskList[0]?.ManufactureDate || '2021-09-08',
            chassisNo:
                proposalData?.ProposalDetails?.PolicyLobList[0]
                    ?.PolicyRiskList[0]?.ChassisNo || 'ABC1234567890',
            engineNo:
                proposalData?.ProposalDetails?.PolicyLobList[0]
                    ?.PolicyRiskList[0]?.EngineNo || 'XYZ0987654321',
            registrationNo:
                proposalData?.ProposalDetails?.PolicyLobList[0]
                    ?.PolicyRiskList[0]?.RegistrationNo || 'REG1234567',
            engineCapacity:
                proposalData?.ProposalDetails?.PolicyLobList[0]
                    ?.PolicyRiskList[0]?.EngineCapacity || engineSize,
            prevInsuranceList:
                proposalData?.ProposalDetails?.PolicyLobList[0]
                    ?.PolicyRiskList[0]?.PrevInsuranceList[0]?.PrevPolicyNCB ||
                0,
        };
    }, [proposalData]);

    const vehicleDetails = useMemo(() => {
        return [
            {
                title: 'Make & Model',
                value: vehicleRisk.makeAndModel + ' & ' + vehicleRisk.Model,
            },
            { title: 'Manufacture Date', value: vehicleRisk.manufactureDate },
            { title: 'Chassis No', value: vehicleRisk.chassisNo },
            { title: 'Engine No', value: vehicleRisk.engineNo },
            { title: 'Registration No', value: vehicleRisk.registrationNo },
            {
                title: 'Engine Capacity',
                value: `${vehicleRisk.engineCapacity} CC`,
            },
            {
                title: 'Previous Policy NCB',
                value: `${vehicleRisk.prevInsuranceList || 0}%`,
            },
            {
                title: 'Sum Insured',
                value: `$${indianFormatter.format(Number(10000 + (Number(sumInsured) - 1) * 1000))}`,
            },
        ];
    }, [vehicleRisk, sumInsured]);

    // Helper to update form data
    // const handleChange = (field: string, value: any) => {
    //     setFormData((prev) => ({ ...prev, [field]: value }));
    // };

    // const handleDialogTriggerClick = () => {
    //     // Validate that all fields are filled.
    //     for (const key in formData) {
    //         if (!formData[key as keyof typeof formData]) {
    //             setError('Please fill in all required fields.');
    //             return;
    //         }
    //     }

    //     setError(null);
    //     setDialogOpen(true);
    // };

    // const isScriptLoaded = useRef(false);

    // useEffect(() => {
    //     // Avoid injecting more than once
    //     if (isScriptLoaded.current) return;
    //     isScriptLoaded.current = true;

    //     const script = document.createElement('script');
    //     script.src =
    //         'https://checkout.payway.com.kh/plugins/checkout2-0.js';
    //     script.async = true;
    //     script.onload = () => {
    // console.log('AvaPay script loaded!');
    //         // Now window.AvaPay.checkout should be available
    //     };
    //     script.onerror = () => {
    //         console.error('Failed to load `AvaPay` script');
    //     };
    //     document.body.appendChild(script);

    //     return () => {
    //         document.body.removeChild(script);
    //     };
    // }, []);

    const [pluginReady, setPluginReady] = useState(false);

    useEffect(() => {
        const script = document.createElement('script');
        // script.src = 'https://checkout.payway.com.kh/plugins/checkout2-0.js';
        script.src =
            'https://checkout-sandbox.payway.com.kh/api/payment-gateway/v1/payments/purchase';
        script.async = true;
        script.onload = () => {
            setPluginReady(true); // Now safe to use window.AvaPay
        };
        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, []);

    const openAbaPopup = (fields: Record<string, string>) => {
        let form = document.getElementById(
            'aba_merchant_request',
        ) as HTMLFormElement | null;

        if (!form) {
            const container = document.getElementById('aba_main_modal');
            if (!container) {
                throw new Error('ABA container not found');
            }
            form = document.createElement('form');
            form.id = 'aba_merchant_request';
            form.method = 'POST';
            form.target = 'aba_webservice';
            form.action =
                'https://checkout.payway.com.kh/api/payment-gateway/v1/payments/purchase?lang=en';
            form.style.display = 'none';
            container.appendChild(form);
        }

        // Clear and append exact fields PayWay expects
        form.innerHTML = '';
        Object.entries(fields).forEach(([name, value]) => {
            const input = document.createElement('input');
            input.type = 'hidden';
            input.name = name;
            input.value = String(value ?? '');
            form!.appendChild(input);
        });

        if (
            !window.AbaPayway ||
            typeof window.AbaPayway.checkout !== 'function'
        ) {
            throw new Error('PayWay plugin not ready');
        }

        // This opens the PayWay popup
        // console.log('window aba paysfsdkfj');
        // window.AbaPayway.checkout();
    };

    const now = new Date();
    const req_time =
        now.getUTCFullYear().toString() +
        String(now.getUTCMonth() + 1).padStart(2, '0') +
        String(now.getUTCDate()).padStart(2, '0') +
        String(now.getUTCHours()).padStart(2, '0') +
        String(now.getUTCMinutes()).padStart(2, '0') +
        String(now.getUTCSeconds()).padStart(2, '0');

    const merchant_id: string = process.env
        .NEXT_PUBLIC_ABA_MERCHANT_ID as string;
    let amountno = duePremium ? Number(duePremium) + 1 : 0;
    const payment_option = 'abapay_khqr';
    const return_url = Buffer.from('httpmple/api/payway/callback').toString(
        'base64',
    );
    // const continue_success_url = `/api/service/payment/success/`;
    const currency = 'USD';

    const generateTranId = () => {
        const timestamp = Date.now().toString(); // e.g., "1693938123456"
        const randomSuffix = Math.floor(Math.random() * 1000000)
            .toString()
            .padStart(6, '0');
        return (timestamp + randomSuffix).substring(0, 20);
    };

    const tran_id = generateTranId();

    // console.log('merchant_id ', merchant_id);

    const apiKey = process.env.NEXT_PUBLIC_ABA_API_KEY as string;
    // console.log("apiKey ",apiKey)
    let amount = Number(amountno).toFixed(2);
    // pull values from  form or state
    const formData = getValues();
    const firstname = (firstNameState && firstNameState.split(' ')[0]) || '';
    const lastname =
        (firstNameState && firstNameState.split(' ').slice(1).join(' ')) || '';
    const email = formData.email || '';
    // const phone = formData.mobile || '';

    // const items = btoa(JSON.stringify([]));

    // const shipping = 0;
    const type = 'purchase';
    const cancel_url = '';
    const return_deeplink = btoa(
        JSON.stringify({
            ios_scheme: 'ys://',
            android_scheme: 'yodroid://',
        }),
    );
    // const custom_fields = '';
    // const return_params = '';
    const continue_success_url = `${process.env.NEXT_PUBLIC_TEST_SERVER}/api/service/payment/success/${tran_id}/${email}`;

    const lifetime = 33;
    // const additional_params = '';
    // const google_pay_token = '';
    const skip_success_page = 1;

    const concatenatedFields =
        req_time +
        merchant_id +
        tran_id +
        amount +
        firstname +
        lastname +
        email +
        // phone +
        type +
        payment_option +
        return_url +
        cancel_url +
        continue_success_url +
        return_deeplink +
        currency +
        lifetime +
        skip_success_page;
    // const b4hash = fields.join('');
    const hash = crypto
        .createHmac('sha512', apiKey)
        .update(concatenatedFields, 'utf8')
        .digest('base64');

    // console.log('hash ', hash);
    // console.log('concatenatedFields ', concatenatedFields);
    useEffect(() => {
        // Check if the formRef is attached and the form is rendered
        if (formRef.current) {
            // Now formRef.current is accessible
            // console.log("Form is rendered and formRef is available:", formRef.current);
        }
    }, [formRef]);

    const handleCustomSubmit = async (event: {
        preventDefault: () => void;
    }) => {
        event.preventDefault(); // Prevent the default form submission

        // Check if formRef.current is not null before proceeding
        // console.log("form ref before ",formRef)
        // if (formRef.current) {
        // const formData = new FormData(formRef.current);

        // console.log('formData of aba pay way : ', formData);
        // Create headers and set Content-Type to multipart/form-data
        const headers = new Headers();
        headers.append('Content-Type', 'multipart/form-data');

        try {
            // Send the form data as multipart/form-data
            // const response = await fetch('https://checkout.payway.com.kh/api/payment-gateway/v1/payments/purchase?lang=en', {
            //     method: 'POST',
            //     body: formData, // Pass the form data directly
            //     headers: headers, // Set headers including Content-Type
            // });
            // // Check the response and handle it accordingly
            // if (response.ok) {
            //     // Handle successful response
            //     const data = await response.json();
            //     // console.log(data);
            // } else {
            //     // Handle failure
            //     console.error('Error submitting form');
            // }
        } catch (error) {
            console.error('Error during form submission:', error);
        }
        // } else {
        //     console.error('Form reference is null');
        // }
    };


    const persistPaymentContext = (data: {
        
        duePremium: any;
        ProposalData: any;
        
      }) => {
        try {
          const key = 'car_payment_context';
          localStorage.setItem(key, "kopi");
          localStorage.setItem(key, JSON.stringify({
            // payload: data.payload ?? null,
            duePremium: data.duePremium ?? null,
            ProposalData: data.ProposalData ?? null,
            // paymentURL: data.paymentURL ?? null,
            savedAt: new Date().toISOString(),
          }));
        //   console.log('proposalResult 3 yoooh ');
        } catch (e) {
          console.error('Failed to save payment context to localStorage', e);
        }
      };
      



    // Called when the final "Confirm and pay" button is clicked inside the dialog.
    // const handleConfirmPayment = async () => {
    //     const headers = new Headers();
    //     headers.append('Content-Type', 'multipart/form-data');
        
    //     if (loading) return;
    
    //     // Save data to localStorage
    //     localStorage.setItem('key', "123445");
    
    //     // Use setTimeout to delay AbaPayway.checkout() slightly
    //     setTimeout(async () => {
    //         // This part will execute after a small delay
    //         try {
    //             // Call payloadInitializer() to fetch the necessary data
    //             // const [payload, awaited_data] = await payloadInitializer();
    //             console.log('proposalResult 4 yoooh', payload);
    
    //             // Save additional data in localStorage
    //             // localStorage.setItem('hanuman343', "123445");
    
    //             // Proceed with AbaPayway checkout after the data is initialized
    //             AbaPayway.checkout();
    //             if (window.AbaPayway && typeof window.AbaPayway.checkout === 'function') {
    //             } else {
    //                 console.error("AbaPayway.checkout is not available!");
    //             }
    
    //             // Close the modal once the checkout is triggered
    //             setIsModalOpen(false);
    //         } catch (error) {
    //             console.error("Error during payload initialization:", error);
    //         }
    //     }, 1000); // Delay by 1 second (adjust as necessary)
    // };
    

const handleConfirmPayment = async () => {
        const headers = new Headers();
        headers.append('Content-Type', 'multipart/form-data');
        if (loading) return;
        setIsModalOpen(false);

        AbaPayway.checkout();

        if (!engineSize) {
            return ToastError('Please select an engine size.');
        }
        setLoading(true);
        const controller = new AbortController();

        let proposalApiData: any;

        try {
            // Extract data from proposalData
            const duePremium = proposalData?.ProposalDetails?.DuePremium ?? proposalData?.ProposalDetails?.duePremium;
        
            const proposalNo = proposalData?.ProposalNo;

            // Build payload
            const paymentPayload = {
                ProposalNo: proposalNo,
                trxID: tran_id,
                Quote: {
                    ProductCode: 'VPC001',
                    ProductVersion: '1.0',
                    EffectiveDate: effectiveDate,
                    ExpiryDate: getExpiryDate(effectiveDate ?? ''),
                    PlanType: planType,
                    selectedNCB: selectedNCB,
                    sumInsured: 10000 + (Number(sumInsured) - 1) * 1000,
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
                amount: duePremium,
            };

            // Send request via interceptor
            proposalApiData = await RielInterceptor.post<{
                url?: string;
                [key: string]: any;
            }>('/api/service/payment-init', paymentPayload, {
                params: { user: userEmail },
                signal: controller.signal,
            });

            // console.log('proposalApiData ', proposalApiData);

            const invitedproposal_ = getCookie('invitedproposal');
            if (invitedproposal_) {
                document.cookie ="invitedproposal=; Path=/; Max-Age=0; SameSite=Lax";
            }

        } catch (err: any) {
            // Handle cancellation vs other errors
            if (axios.isCancel(err) || err.name === 'CanceledError') {
                console.error('Request canceled');
            } else {
                console.error('Error initiating payment:', err);
                setError('An error occurred while processing payment.');
                ToastError(
                    err.response?.data?.message ||
                        err.message ||
                        'An error occurred',
                );
            }
        }

        try {
            // start step uploader
            const [payload, awaited_data] = await payloadInitializer();
            d = awaited_data;
            

            if (d && proposalApiData.data.url) {
                const quoteStepId = getCookie('quote_step_id');
                const { data: apiResp } = await RielInterceptor.post<{
                    result: any;
                    message?: string;
                }>(
                    `/api/service/step-upload?user=${localStorage.getItem('user_email')}`,
                    {
                        id: quoteStepId,
                        step: '4',
                        data: {
                            ...payload,
                            duePremium: d.duePremium || d.DuePremium,
                            ProposalData: d.ProposalData,
                            paymentURL: proposalApiData.data.url,
                        },
                    },
                    {
                        //   params: { user: localStorage.getItem('user_email') },
                        signal: controller.signal,
                    },
                );
            }
        } catch (error) {
            console.error('Error submitting quote step:', error);
        } finally {
            setLoading(false);
            controller.abort();
        }
    };




    
    
    // const handleConfirmPayment = async () => {
    //     const headers = new Headers();
    //     headers.append('Content-Type', 'multipart/form-data');
    //     if (loading) return;
    //     setIsModalOpen(false);
    //     localStorage.setItem('key', "shfjs")
    //     AbaPayway.checkout();

    //     const [payload, awaited_data] = await payloadInitializer();
    //         d = awaited_data;

    //         const dp = d?.duePremium ?? d?.DuePremium;

    //     //     // paymentURL from axios response
    //         const paymentURL = "proposalApiData?.data?.url";
          
    //         persistPaymentContext({
    //           payload,
    //           duePremium: dp,
    //           ProposalData: d?.ProposalData,
    //           paymentURL,
    //         });
          
    //         console.log('proposalResult 4 yoooh ');


    //     if (!engineSize) {
    //         return ToastError('Please select an engine size.');
    //     }
    //     setLoading(true);
    //     const controller = new AbortController();

    //     let proposalApiData: any;

    //     try {
    //         // Extract data from proposalData
    //         const duePremium = proposalData?.ProposalDetails?.DuePremium ?? proposalData?.ProposalDetails?.duePremium;
        
    //         const proposalNo = proposalData?.ProposalNo;

    //         // Build payload
    //         const paymentPayload = {
    //             ProposalNo: proposalNo,
    //             trxID: tran_id,
    //             Quote: {
    //                 ProductCode: 'VPC001',
    //                 ProductVersion: '1.0',
    //                 EffectiveDate: effectiveDate,
    //                 ExpiryDate: getExpiryDate(effectiveDate ?? ''),
    //                 PlanType: planType,
    //                 selectedNCB: selectedNCB,
    //                 sumInsured: 10000 + (Number(sumInsured) - 1) * 1000,
    //                 PolicyLobList: [
    //                     {
    //                         ProductCode: 'VPC001',
    //                         PolicyRiskList: [
    //                             {
    //                                 ProductElementCode: 'R00004',
    //                                 EngineCapacity: engineSize.toString(),
    //                                 SumInsuredOption: sumInsured,
    //                             },
    //                         ],
    //                     },
    //                 ],
    //             },
    //             amount: duePremium,
    //         };

    //         // Send request via interceptor
    //         proposalApiData = await RielInterceptor.post<{
    //             url?: string;
    //             [key: string]: any;
    //         }>('/api/service/payment-init', paymentPayload, {
    //             params: { user: userEmail },
    //             signal: controller.signal,
    //         });

    //         console.log('proposalApiData ', proposalApiData);

    //         const invitedproposal_ = getCookie('invitedproposal');
    //         if (invitedproposal_) {
    //             document.cookie ="invitedproposal=; Path=/; Max-Age=0; SameSite=Lax";
    //         }

    //         // 2) Prepare HMAC + FormData payload
    //         //             const amountInCents = Math.round(duePremium * 100);
    //         //             const now = new Date();
    //         //             const req_time = [
    //         //                 now.getUTCFullYear(),
    //         //                 String(now.getUTCMonth() + 1).padStart(2, "0"),
    //         //                 String(now.getUTCDate()).padStart(2, "0"),
    //         //                 String(now.getUTCHours()).padStart(2, "0"),
    //         //                 String(now.getUTCMinutes()).padStart(2, "0"),
    //         //                 String(now.getUTCSeconds()).padStart(2, "0"),
    //         //               ].join("");
    //         //         const trxId = "1750146257537"
    //         //         const backend = process.env.NEXT_PUBLIC_TEST_SERVER

    //         //         const success_url = `${backend}/api/service/payment/success/${trxId}`;
    //         //         const cancel_url = `${backend}/api/service/payment/cancel/${trxId}`;

    //         //         const hashString = `${req_time}${process.env.NEXT_PUBLIC_ABA_MERCHANT_ID}${trxId}${amountInCents}${success_url}${cancel_url}`;
    //         //         const hash = `mkjO5mNu78AFNcQxPPXMlk913gc9lK7Iw7R60uYogts2jgHGMW8rJ8+mfiaTDb+5KykMDxeHvrdZgXE4piibUA==`;
    //         //         // const hash = CryptoJS.HmacSHA512(hashString, apiKey).toString(CryptoJS.enc.Base64);

    //         //         const formData = new FormData();
    //         //         formData.append("req_time", req_time);
    //         //         formData.append("merchant_id", "rielverse");
    //         //         formData.append("tran_id", trxId);
    //         //         formData.append("amount", amountInCents.toString());
    //         //         formData.append("continue_success_url", success_url);
    //         //         formData.append("cancel_url", cancel_url);
    //         //         formData.append("hash", hash);

    //         //         // 3) Submit to the payment gateway
    //         //         const paymentResponse = await fetch(`https://checkout-sandbox.payway.com.kh/api/payment-gateway/v1/payments/purchase`, {
    //         //           method: "POST",
    //         //           body: formData,
    //         //           // Do NOT set Content-Type; browser will handle the multipart boundary
    //         //         });

    //         //         const result = await paymentResponse.json();

    //         // console.log("result of ava ",result)

    //         // Redirect if URL returned
    //         // if (resp.url) {
    //         //     window.location.href = resp.url;
    //         // } else {
    //         //     setError('Payment URL not received.');
    //         // }
    //     } catch (err: any) {
    //         // Handle cancellation vs other errors
    //         if (axios.isCancel(err) || err.name === 'CanceledError') {
    //             console.error('Request canceled');
    //         } else {
    //             console.error('Error initiating payment:', err);
    //             setError('An error occurred while processing payment.');
    //             ToastError(
    //                 err.response?.data?.message ||
    //                     err.message ||
    //                     'An error occurred',
    //             );
    //         }
    //     }

    //     try {
    //         // start step uploader
    //         const [payload, awaited_data] = await payloadInitializer();
    //         d = awaited_data;

    //         const dp = d?.duePremium ?? d?.DuePremium;

    //         // paymentURL from axios response
    //         const paymentURL = proposalApiData?.data?.url;
          
    //         persistPaymentContext({
    //           payload,
    //           duePremium: dp,
    //           ProposalData: d?.ProposalData,
    //           paymentURL,
    //         });
          
    //         console.log('proposalResult 4 yoooh ');
    //         // console.log('payload 4 ', payload);
    //         // console.log('d from step 4 ', d);
    //         // console.log(
    //         //     'proposalApiData.data.url 4 ',
    //         //     proposalApiData.data.url,
    //         // );

    //         // if (d && proposalApiData.data.url) {
    //         //     const quoteStepId = getCookie('quote_step_id');
    //         //     const { data: apiResp } = await RielInterceptor.post<{
    //         //         result: any;
    //         //         message?: string;
    //         //     }>(
    //         //         `/api/service/step-upload?user=${localStorage.getItem('user_email')}`,
    //         //         {
    //         //             id: quoteStepId,
    //         //             step: '4',
    //         //             data: {
    //         //                 ...payload,
    //         //                 duePremium: d.duePremium || d.DuePremium,
    //         //                 ProposalData: d.ProposalData,
    //         //                 paymentURL: proposalApiData.data.url,
    //         //             },
    //         //         },
    //         //         {
    //         //             //   params: { user: localStorage.getItem('user_email') },
    //         //             signal: controller.signal,
    //         //         },
    //         //     );
    //         // }
    //     } catch (error) {
    //         console.error('Error submitting quote step:', error);
    //     } finally {
    //         // if (proposalApiData.data.url) {
    //         // window.location.href = proposalApiData.data.url;
    //         // openAbaPopup({
    //         //     req_time: "20250810T142310Z",
    //         //     merchant_id: "rielverse",
    //         //     tran_id: "1750146257537",
    //         //     amount: "10.00",
    //         //     payment_option: "abapay_khqr",
    //         //     continue_success_url: "https://your-backend/success/1750146257537",
    //         //     cancel_url: "https://your-backend/cancel/1750146257537",
    //         //     currency: "USD",
    //         //     return_params: "any-string-you-need",
    //         //     hash: "ZyDmMe/kznbY2e...ZB6tMnqv57V06T13du8807dcbPTg=="
    //         //   });
    //         // }
    //         setLoading(false);
    //         controller.abort();
    //     }
    // };

    const disabledPrevDate = (current: any) => {
        const today = new Date();
        const constDate = new Date(today);
        constDate.setDate(today.getDate() - 1);
        return current && current.toDate() < constDate;
    };

    const disabledFutureDate = (current: any) => {
        const today = new Date();
        return current && current.toDate() > today;
    };

    type PlanCode = 'TPLO' | 'COMP' | 'TPLO+AD+PL' | 'COMP+AD+PL';

    const planTypeMapping: Record<PlanCode, string> = {
        TPLO: 'Third Party Liability Only',
        COMP: 'Coverage Comprehensive: Third Party Liability + Own Damage + Theft/Total Loss',
        'TPLO+AD+PL':
            'Third Party Liability + Accident to Authorized Driver(AD) + Passenger Liability(PL)',
        'COMP+AD+PL':
            'Coverage Comprehensive: Third Party Liability + Own Damage + Theft/Total Loss + Accident to Authorized Driver(AD) + Passenger Liability(PL)',
    };

    const planTypeLabel = planType
        ? (planTypeMapping[planType as PlanCode] ?? planType)
        : '';

    return (
        <div className='bg-transparent relative font-arboria'>
            <Script
                id='aba-payway'
                src='https://checkout-sandbox.payway.com.kh/api/payment-gateway/v1/payments/purchase' // live (not UAT)
                strategy='afterInteractive'
            />
            <div className='absolute w-full max-md:hidden top-0 right-0 h-[553px] flex justify-end bg-[linear-gradient(180deg,_rgba(19,_81,_156,_0.3)_0%,_rgba(116,_181,_255,_0)_100%)]'>
                <Image src={righthead} alt='righthead' />
            </div>
            <TheHeader />
            <div className='w-full  relative max-w-[1174px] px-4 sm:px-5 md:px-8 min-[1200px]:px-0 py-0 mx-auto z-[2]'>
                <QuoteButton stepFromProps={stepNumber + 1} />
            </div>
            <div className='w-full h-auto max-w-[1174px] flex flex-col md:flex-row gap-4 px-4 sm:px-5 md:px-8 min-[1200px]:px-0 mx-auto pt-4 md:pt-8'>
                {/* Left Section - Form */}
                <div className='w-full md:w-3/4 bg-[linear-gradient(180deg,_#13519C_0%,_rgba(19,_81,_156,_0)_100%)] rounded-[15px] p-[1px] flex flex-col '>
                    <div className='bg-white flex-1 z-10 rounded-[14.5px]  px-4 md:px-6 lg:px-[30px] py-7'>
                        <div className='mb-6 md:mb-10'>
                            <h1 className='text-base md:text-xl lg:text-2xl text-black font-medium leading-none'>
                                Confirmation
                            </h1>
                            <p className='text-black text-xs md:text-sm leading-none'>
                                Our insurance consultant will call you to
                                confirm the order after it has been submitted.
                            </p>
                        </div>

                        <Form {...form}>
                            <form
                                id='confirm-quote'
                                className='grid grid-cols-1 md:grid-cols-2 gap-y-7 gap-x-7 lg:gap-x-24 max-w-[626px]'
                                onSubmit={handleSubmit}>
                                {quoteConfirmationFormFields.map((formField) => (
    <FormWrapper
        key={formField.model}
        form={form}
        name={formField.model}
        formItemClass={formField.className}
        label={
            <>
                <span className="block leading-none text-sm md:text-base font-medium text-black">
                    {formField.label}
                </span>
                <span className="block leading-none font-normal text-[10px] text-black">
                    Need Help ?
                </span>
            </>
        }
        render={({ field }) => {
            const saved = localStorage.getItem('car_payment_context');
            const ctx = saved ? JSON.parse(saved) : null;
            const isDisabled = ctx !== null; // Check if ctx is available to disable fields

            return formField.type === 'select' ? (
                <div>
                    <TheSelect
                        value={field.value}
                        options={formField.options}
                        triggerClassName="border-primary h-[35px] bg-red-00 !w-full text-sm rounded-[6px]"
                        onValueChange={(value) => {
                            if (!isDisabled) {
                                field.onChange(value);
                            }
                        }}
                        disabled={isDisabled} // Disable the select field
                    />
                </div>
            ) : (
                <Input
                    {...field}
                    className="text-sm"
                    disabled={isDisabled} // Disable the input field
                />
            );
        }}
    />
))}

                            </form>
                        </Form>
                    </div>
                </div>

                {/* Right Section - Summary */}
                <div className='w-full min-w-[250px] md:min-w-[300px] md:w-1/4 z-10 h-fit bg-[linear-gradient(180deg,_#13519C_0%,_rgba(19,_81,_156,_0)_100%)] rounded-[15px] p-[1px]'>
                    <div className='bg-white z-10 rounded-[14.5px] px-4 md:px-6 py-7'>
                        <div className=''>
                            <div className='flex justify-between items-center gap-3'>
                                <p className='text-sm md:text-base font-medium text-black leading-none'>
                                    Plan Type
                                </p>
                                <p className='text-base md:text-xl font-medium text-black leading-none'>
                                    {duePremium
                                        ? ` $${indianFormatter.format(Number(duePremium))}`
                                        : `Loading..`}
                                </p>
                            </div>

                            <p className='text-sm md:text-base font-medium text-[#102770] mt-2'>
                                {planTypeLabel}
                            </p>
                        </div>
                        <div className='border border-[#C7C7C7] border-dashed mt-2'></div>
                        {/* <div className='pt-4'>
                            <div className='flex justify-between pb-[100px] text-xs md:text-sm'>
                                <p className='text-[#343434] font-medium'>
                                    {planTypeLabel}
                                </p>
                                <p className='text-black'>
                                    {duePremium
                                        ? ` $${duePremium}`
                                        : `Loading..`}
                                </p>
                            </div>
                        </div> */}
                        <div className='border border-[#C7C7C7] border-dashed  mt-2'></div>
                        <div className='pt-4 flex flex-col gap-1 mb-14'>
                            <div className='flex justify-between text-xs md:text-sm'>
                                <p className='text-[#343434] font-medium'>
                                    Sub-total
                                </p>
                                <p className='text-black'>
                                    {duePremium
                                        ? `$${indianFormatter.format(Number(duePremium))}`
                                        : `Loading..`}
                                </p>
                            </div>
                            <div className='flex justify-between text-xs md:text-sm text-black'>
                                <p>+ Admin Fee</p>
                                <p>$1</p>
                            </div>
                        </div>
                        <div className='flex flex-col gap-1'>
                            <div className='flex justify-between font-medium'>
                                <p className='text-[#343434] text-base md:text-xl'>
                                    Final Price 
                                </p>
                                <p className='text-[#102770] text-base md:text-2xl'>
                                    {duePremium
                                        ? `$${indianFormatter.format(Number(duePremium) + 1)}`
                                        : `Loading..`}
                                </p>
                            </div>
                            <p className='text-[10px] md:text-xs text-gray-500'>
                                By continuing, you agree to our{' '}
                                <a
                                    href='#'
                                    className='text-[#102770] underline'>
                                    Privacy Policy
                                </a>{' '}
                                and{' '}
                                <a
                                    href='#'
                                    className='text-[#102770] underline'>
                                    T&C
                                </a>
                                .
                            </p>
                            <Button
                                form='confirm-quote'
                                type='submit'
                                className='flex items-center justify-between w-[175px] mt-5 h-[40px] px-4 py-2 bg-[#13519C] text-white text-[10px] md:text-[12px] rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2'
                                style={{
                                    backgroundImage: `url(${vectorright.src})`,
                                    backgroundPosition: 'right 10px center',
                                    backgroundRepeat: 'no-repeat',
                                    backgroundSize: '16px',
                                }}>
                                {loading ? 'Please wait...' : 'Confirm and pay'}
                            </Button>
                            {error && (
                                <p className='text-red-500 text-xs'>{error}</p>
                            )}
                            <p className='text-[10px]'>Terms & Conditions*</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Conditionally render the Dialog if dialogOpen is true */}

            {ShareQuote && (
                <Modal
                    open={ShareQuote}
                    onOk={handleOk}
                    onCancel={showingQuoteModal}
                    className='!w-[40%] h-auto bg-fuchsia-00 '
                    cancelButtonProps={{ style: { display: 'block' } }}
                    okButtonProps={{ style: { display: 'none' } }}
                    closable={false}>
                    <div className='w-full rounded-lg redirect_home_frm_car_conf h-96 flex flex-col items-center text-center justify-center'>
                        <p className=' redirect_1st_font_87324 font-'>
                            Email sent to your inbox successfully.
                        </p>
                        {/* <p className=' redirect_font_87324 font- py-4'>
                            Redirecting To <br /> Home Page
                        </p> */}
                        <p className='redirect_2_font_87324 mt-'>
                            {count} second{count !== 1 && 's'}
                        </p>
                    </div>
                </Modal>
            )}

            <TheModal
                open={isModalOpen}
                contentClassName='sm:max-w-[95%] xl:max-w-[90%] sm:max-w-[1278px] !p-0 !m-0'
                closeIcon={
                    <Image
                        alt=''
                        src={closeIcon}
                        className='w-7 h-7 cursor-pointer'
                    />
                }
                dismissible={false}
                onOpenChange={(arg: boolean | ((prevState: boolean) => boolean)) => {

                    setIsModalOpen(arg)
                    // resetCarStore();
                    // router.push(`/car`);
                    
                }}
                >
                <div className='font-arboria'>
                    <div className='w-[152px] ml-4 md:ml-6 flex h-[65px] rounded-b-[10px] bg-[linear-gradient(180deg,_rgba(19,_81,_156,_0)_0%,_#13519C_100%)] p-[1px]'>
                        <div className='flex items-center justify-center flex-1 rounded-b-[9.5px] bg-white overflow-hidden'>
                            <Image
                                alt='close'
                                src={insurance}
                                className={'w-9/12'}
                            />
                        </div>
                    </div>

                    <div className='px-4 md:px-6'>
                        <div className='flex flex-col lg:flex-row gap-2 md:gap-0 justify-between my-8 '>
                            <div className='flex flex-col lg:flex-row text-sm md:text-base font-medium gap-2 md:gap-5'>
                                <p className='text-black'>
                                    PERIOD OF INSURANCE :
                                </p>
                                <p className=' text-[#13519C]'>
                                    {`${dayjs(effectiveDate).format('DD MMMM YYYY')} TO ${dayjs(proposalData?.ProposalDetails?.ExpiryDate).format('DD MMMM YYYY')}`}
                                </p>
                            </div>
                            <div className='flex gap-3 flex-col md:text-right bg-rose-00 items-start justify-start md:items-end md:justify-end md:gap-2'>
                                <p className='text-sm md:text-base font-medium'>
                                    Quote No :{}
                                    <span className='text-[#13519C]'>
                                        {proposalData?.ProposalDetails?.ProposalNo || proposalData?.ProposalNo}
                                    </span>{' '}
                                </p>
                                <button
                                    onClick={showingQuoteModal}
                                    className='w-[136px] h-8 rounded-md border border-[#13519C] text-[#13519C] flex items-center md:ml-[80px]  '>
                                    <FileUp className='w-4 h-4 mx-2' />
                                    Share Quote
                                </button>
                            </div>
                        </div>
                        <div className='flex flex-col justify-start text-sm md:text-base font-medium text-left gap-5'>
                            <div className='flex '>
                                <p className='w-[250px]'>INSURED NAME :</p>
                                <p className='text-[#13519c]'>
                                    {proposalData?.ProposalDetails?.PolicyCustomerList[0]?.ProposerName ||
                                        defaultName}
                                </p>
                            </div>
                            <div className='flex '>
                                <p className='w-[250px]'>ADDRESS:</p>
                                <p className='text-[#13519c] text-left'>
                                    {proposalData?.ProposalDetails?.PolicyCustomerList[0]?.Address ||
                                        defaultAddress}
                                </p>
                            </div>
                            <div className='flex'>
                                <p className='w-[250px]'>OCCUPATION :</p>
                                <p className='text-[#13519c]'>
                                    {proposalData?.ProposalDetails?.PolicyCustomerList[0]?.Occupation ||
                                        defaultAddress}
                                </p>
                            </div>
                            <div className='flex'>
                                <p className='w-[250px]'>SCOPE OF COVER : </p>
                                <p className='text-[#13519c]'>{scope}</p>
                            </div>
                            <p className='w-[170px]'>VEHICLE(S) :</p>
                        </div>

                        <div className='w-full p-[2px] flex rounded-[10px] bg-[linear-gradient(180deg,_#1E96FC_0%,_rgba(255,_255,_255,_0)_86.39%)] my-2'>
                            <div className='w-full flex-1 bg-white rounded-[9.5px]'>
                                <div className='flex max-[650px]:items-center px-3 gap-3 items-start max-[800px]:pt-3 pt-4 flex-wrap xl:flex-nowrap'>
                                    {vehicleDetails.map((value, index) => (
                                        <div
                                            key={index}
                                            className={
                                                'w-[calc(50%-10px)] md:w-[163px] xl:w-[12.5%] borders-4 group h-[100px] flex items-center text-base'
                                            }>
                                            <div
                                                className={
                                                    'w-full flex flex-col justify-center items-center text-center text-xs md:text-sm font-medium pr-1'
                                                }>
                                                <p className=''>
                                                    {value.title}
                                                </p>

                                                <p className='text-[#13519C] mt-2'>
                                                    {value.value}
                                                </p>
                                            </div>
                                            <div className='w-0.5 h-[100px] bg-gradient-to-b from-[#13519C] to-transparent group-even:max-md:hidden group-last:opacity-0 translate-x-1' />
                                        </div>
                                    ))}
                                </div>

                                <div className='flex justify-end w-[calc(100%-54px)] h-auto m-7'>
                                    <div className='flex aba-modal-content flex-col text-start'>
                                        <form
                                            ref={formRef}
                                            method='POST'
                                            target='aba_webservice'
                                            action='https://checkout-sandbox.payway.com.kh/api/payment-gateway/v1/payments/purchase' //  prod endpoint
                                            onSubmit={handleCustomSubmit}
                                            id='aba_merchant_request'>
                                            <input
                                                name='req_time'
                                                value={req_time}
                                                type='hidden'
                                            />
                                            <input
                                                name='merchant_id'
                                                value={merchant_id}
                                                type='hidden'
                                            />
                                            <input
                                                name='tran_id'
                                                value={tran_id}
                                                type='hidden'
                                            />
                                            <input
                                                name='amount'
                                                value={amount}
                                                type='hidden'
                                            />
                                            {/* <input
                                                name='items'
                                                value={items}
                                                type='hidden'
                                            />
                                            <input
                                                name='shipping'
                                                value={shipping}
                                                type='hidden'
                                            /> */}
                                            <input
                                                name='firstname'
                                                value={firstname}
                                                type='hidden'
                                            />
                                            <input
                                                name='lastname'
                                                value={lastname}
                                                type='hidden'
                                            />
                                            <input
                                                name='email'
                                                value={email}
                                                type='hidden'
                                            />
                                            {/* <input name="phone" value={phone} type="hidden" /> */}
                                            <input
                                                name='type'
                                                value='purchase'
                                                type='hidden'
                                            />

                                            <input
                                                name='payment_option'
                                                value={payment_option}
                                                type='hidden'
                                            />
                                            <input
                                                name='return_url'
                                                value={return_url}
                                                type='hidden'
                                            />
                                            <input
                                                name='cancel_url'
                                                value={cancel_url}
                                                type='hidden'
                                            />
                                            <input
                                                name='continue_success_url'
                                                value={continue_success_url}
                                                type='hidden'
                                            />
                                            <input
                                                name='return_deeplink'
                                                value={return_deeplink}
                                                type='hidden'
                                            />
                                            <input
                                                name='currency'
                                                value={currency}
                                                type='hidden'
                                            />
                                            {/* <input
                                                name='custom_fields'
                                                value={custom_fields}
                                                type='hidden'
                                            />
                                            <input
                                                name='return_params'
                                                value={return_params}
                                                type='hidden'
                                            /> */}
                                            {/* <input
                                                name='payout'
                                                value={payout}
                                                type='hidden'
                                            /> */}
                                            <input
                                                name='lifetime'
                                                value={lifetime}
                                                type='hidden'
                                            />
                                            {/* <input
                                                name='additional_params'
                                                value={additional_params}
                                                type='hidden'
                                            />
                                            <input
                                                name='google_pay_token'
                                                value={google_pay_token}
                                                type='hidden'
                                            /> */}
                                            <input
                                                name='skip_success_page'
                                                value={skip_success_page}
                                                type='hidden'
                                            />
                                            <input
                                                name='hash'
                                                value={hash}
                                                type='hidden'
                                            />
                                            {/* <input name="items" value="..." type="hidden" /> */}
                                            {/* <input name="is_plugin_js" value="true" type="hidden" /> */}
                                            {/* Add any other required fields */}
                                            <button
                                                // onClick={() => AbaPayway.checkout()}
                                                type='submit'
                                                className=' flex justify-between items-center text-[#fff] px-4 w-[175px] h-[40px] rounded-lg bg-[#13519c] cursor-pointer  '
                                                onClick={handleConfirmPayment}>
                                                <span>
                                                    {loading
                                                        ? 'Please wait...'
                                                        : 'Confirm & Pay'}
                                                </span>
                                                <Image
                                                    src={arrow}
                                                    alt=''
                                                    className='w-8 h-6'
                                                />
                                            </button>
                                            {/* <button onClick={() => AbaPayway.checkout()} type='button'>Submit</button> */}
                                        </form>

                                        <span className='text-[10px] text-[#102770] '>
                                            Terms & Conditions*
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </TheModal>
            <CarFooter />
            <div id='aba_main_modal' className='aba-modal'>
                {/* <div className="aba-modal-content">
    <form
      method="POST"
      target="aba_webservice"
      action="https://checkout-sandbox.payway.com.kh/api/payment-gateway/v1/payments/purchase"
      id="aba_merchant_request"
      style={{ display: "none" }}
    />
  </div> */}
            </div>
        </div>
    );
};

export default ConfirmationPage;
