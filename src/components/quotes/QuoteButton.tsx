import RielInterceptor from '@/lib/interceptor';
import { useCarStore,resetCarStore } from '@/store/carStore';
import dayjs from 'dayjs';
import { useRouter, usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';


interface QuoteButtonProps {
    stepFromProps: number;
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

const QuoteButton: React.FC<QuoteButtonProps> = ({ stepFromProps }) => {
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
    isUpdatingQuotation, setIsUpdatingQuotation
} = useCarStore();  
  
  const items = [
        'GET A QUOTE',
        'YOURE QUOTE',
        'FINAL DETAILS',
        'REVIEW',
        'PAY',
    ];
    // console.log("stepFromProps before set ",stepFromProps)
    const router = useRouter();
    const pathname = usePathname();               // ← current route
    const [activeStep, setActiveStep] = useState(1);
    const [firstTimeLoad, SetFirstTimeLoad] = useState<Boolean>(true);
    useEffect(() => {
        if (pathname === '/car') {
          setActiveStep(1);
        } else if (pathname === '/car/qoute') {
          setActiveStep(2);
        } else if (pathname === '/car/qoute/confirmation') {
          setActiveStep(3);
        } else {
          setActiveStep(1);  // fallback
        }
      }, [pathname]);

    function getCookie(name: string): string | undefined {
      const match = document.cookie
          .split('; ')
          .find((c) => c.startsWith(name + '='));
      if (!match) return undefined;
      return decodeURIComponent(match.split('=')[1]);
  }


      // Helper function to get the expiry date (1 year after effective date)
      const getExpiryDate = (effectiveDate: string): string => {
        const date = new Date(effectiveDate);
        date.setFullYear(date.getFullYear() + 1);
        return date.toISOString().split('T')[0];
    };



    async function getStepData(): Promise<any> {
        try {
          const token = getCookie('token');
          const quoteStepId = getCookie('quote_step_id');
          const userEmail = getCookie('user_email');
          const invitedproposal_ = getCookie('invitedproposal');
            
      
          if (!token || !userEmail) {
            router.push('/login')
            throw new Error('Missing authentication identifiers');
          }
          if (!quoteStepId && !invitedproposal_) {
            resetCarStore();
            
            localStorage.removeItem('quote_step_id');
            localStorage.removeItem('car_payment_context');
            router.push('/car')
            throw new Error('Missing quote identifiers');
            
          }
      
          const url =
            `/api/service/get-quote-step-upload/${quoteStepId}` +
            `?user=${encodeURIComponent(userEmail)}`;
      
          const resp = await fetch(
            `${process.env.NEXT_PUBLIC_TEST_SERVER}${url}`,
            {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
              },
            }
          );
          
          
          if (!resp.ok) {
            // server returned an error status
            const text = await resp.text();
            throw new Error(`Server responded ${resp.status}: ${text}`);
          }
      
          const stepData = await resp.json();
          // console.log('stepData.data.duePremium ', stepData.message);
          
          return stepData;
        } catch (error) {
          console.error('Failed to fetch step data:', error);
          // Option A: re-throw so callers know
          throw error;
          // Option B: return null or a default object
          // return null;
        }
      }
      


  useEffect(()=>{
      getStepData();
    if(firstTimeLoad){
        SetFirstTimeLoad(false)
    }
  },[])



  const go_back_step = async (i: number, currentStep: number) => {
    // console.log("get back clicked", i);
    // console.log("get back clicked currentStep", currentStep);
  
    if (currentStep < i) {
      return;
    }
  
    try {
      // 1️ Fetch existing step data
      const stepResult = await getStepData();
      // console.log("step from go back", stepResult.message);
      const saved = localStorage.getItem('car_payment_context');
      const ctx = saved ? JSON.parse(saved) : null;
      if(stepResult.message === 'Step not found' || ctx)
      {
        resetCarStore();
        localStorage.removeItem('quote_step_id');
        localStorage.removeItem('car_payment_context');
        router.push('/car')
        // console.log("resp step btn ")
      }else{
          const d = stepResult.step.data;
          const risk = d.PolicyLobList[0].PolicyRiskList[0];
      
          // 2️ Prepare form values
          const formData: QuoteFormValues = {
            fullName: d.PolicyCustomerList[0]?.ProposerName || '',
            mobile: d.PolicyCustomerList[0]?.Mobile || '',
            email: d.PolicyCustomerList[0]?.Email || '',
            address: d.PolicyCustomerList[0]?.Address || '',
            occupation: d.PolicyCustomerList[0]?.Occupation || '',
            chassisNo: risk.ChassisNo || '',
            registrationNo: risk.RegistrationNo || '',
            yearsDriving: String(risk.DriverExperience || ''),
          };
      
          // 3️ Build payload
          const payload = {
            ProductCode: 'VPC001',
            ProductVersion: '1.0',
            EffectiveDate: effectiveDate || d.EffectiveDate,
            ExpiryDate: getExpiryDate(effectiveDate ?? d.EffectiveDate),
            PlanType: planType || d.planType,
            PolicyCustomerList: [
              {
                ProposerName: formData.fullName,
                IsInsured: 'Y',
                IsPolicyHolder: 'Y',
                IsOrgParty: 'Y',
                Mobile: formData.mobile,
                Email: formData.email,
                Address: formData.address,
                Occupation: formData.occupation,
                Phone: formData.mobile,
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
                      d.PolicyLobList[0].PolicyRiskList[0].EngineCapacity,
                    Make:
                      selectedBrand ||
                      d.PolicyLobList[0].PolicyRiskList[0].Make,
                    Model:
                      selectedCarModel ||
                      d.PolicyLobList[0].PolicyRiskList[0].Model,
                    ManufactureDate: dayjs(
                      yearManufacture ||
                        d.PolicyLobList[0].PolicyRiskList[0].ManufactureDate
                    ).format('YYYY-MM-DD'),
                    ChassisNo: formData.chassisNo,
                    RegistrationNo: formData.registrationNo,
                    EngineCapacity:
                      engineSize ||
                      d.PolicyLobList[0].PolicyRiskList[0].EngineCapacity,
                    InLast3YearsAnyLossesOrClaim: selectedClaimsType
                      ? selectedClaimsType === 'Yes'
                        ? 'Y'
                        : 'N'
                      : d.PolicyLobList[0].PolicyRiskList[0]
                          .InLast3YearsAnyLossesOrClaim,
                    ClaimsDescription:
                      claimDescription ||
                      d.PolicyLobList[0].PolicyRiskList[0].ClaimsDescription,
                    // …other fixed fields…
                    SumInsuredOption:
                      sumInsured ||
                      d.PolicyLobList[0].PolicyRiskList[0].SumInsuredOption,
                    DriverExperience: formData.yearsDriving,
                    PrevInsuranceList: [
                      {
                        IsCurrentPolicyAvailable:
                          selectedCurrentPolicy ||
                          (d.PolicyLobList[0].PolicyRiskList[0]
                            .PrevInsuranceList[0].IsCurrentPolicyAvailable ===
                          'Yes'
                            ? 'Y'
                            : 'N'),
                        PreviousPolicyInsuranceCompany: 'DIGIT',
                        PrevPolicyExpiryDate: '2021-09-08',
                        PrevPolicyNCB: d.PolicyLobList[0].PolicyRiskList[0]
                        .PrevInsuranceList[0].PrevPolicyNCB,
                      },
                    ],
                  },
                ],
              },
            ],
          };
      
          // 4️ Send to API, conditionally including `data`
          const go_back_step_number = i;
          // 4️ Send to API, conditionally including `data`
          const body: any = {
            id: localStorage.getItem('quote_step_id') || stepResult.step._id,
            step: go_back_step_number,
            data: go_back_step_number === 0 
              ? {
                  ProductCode: '',
                  ProductVersion: '',
                  EffectiveDate: '',
                  ExpiryDate: '',
                  PlanType: '',
                  PolicyCustomerList: [
                    {
                      ProposerName: '',
                      IsInsured: 'Y',
                      IsPolicyHolder: 'Y',
                      IsOrgParty: 'Y',
                      Mobile: '',
                      Email: '',
                      Address: '',
                      Occupation: '',
                      Phone: '',
                    },
                  ],
                  PolicyLobList: [
                    {
                      ProductCode: '',
                      PolicyRiskList: [
                        {
                          ProductElementCode: '',
                          EngineNo: '',
                          Make: '',
                          Model: '',
                          ManufactureDate: '',
                          ChassisNo: '',
                          RegistrationNo: '',
                          EngineCapacity: '',
                          InLast3YearsAnyLossesOrClaim: '',
                          ClaimsDescription: '',
                          SumInsuredOption: '',
                          DriverExperience: '',
                          PrevInsuranceList: [
                            {
                              IsCurrentPolicyAvailable: '',
                              PreviousPolicyInsuranceCompany: '',
                              PrevPolicyExpiryDate: '',
                              PrevPolicyNCB: '',
                            },
                          ],
                        },
                      ],
                    },
                  ],
                }
              : { ...payload, duePremium: d.duePremium },
          };

      
          await RielInterceptor.post(
            `/api/service/step-upload?user=${localStorage.getItem(
              'user_email'
            )}`,
            body,
            { signal: new AbortController().signal }
          );
      
          // 5️ Navigate and reset if needed
          if (go_back_step_number === 0) {
            resetCarStore();
            router.push('/car');
          } else if (go_back_step_number === 1) {
            router.push('/car/qoute');
          } else if (go_back_step_number === 2 && d.duePremium && isUpdatingQuotation===false) {
          //  console.log("isUpdatingQuotation ",isUpdatingQuotation)
            router.push('/car/qoute/confirmation');
          }
    }
    } catch (error) {
      console.error('Failed to go back a step:', error);
      // Optionally, show user a toast or alert here:
      // alert('Something went wrong. Please try again.');
    }
  };
  

    return (
        <div className=' mb-5'>
            <nav className='breadcrumb' aria-label='breadcrumb'>
                <ul className='breadcrumb__list flex'>
                    {items.map((item, i) => (
                        <li
                            key={i}
                            onClick={() => void go_back_step(i, activeStep)}
                            className={`breadcrumb__item cursor-pointer ${activeStep === i + 1 ? 'mr-2 -ml-[34px]  md:mr-0 !bg-[#1E96FC] w-[140px]' : '!bg-[#708ABB73] breadcrumb__item_mobile md:breadcrumb__item  w-[60px]'} md:w-[180px] flex items-center justify-center relative ${i !== 0 ? '-ml-9 md:-ml-5' : ' ml-[3px] md:ml-0 md:mr-'}  `}>
                            <div
                                className={`absolute w-5 h-full ${activeStep === i + 1 ? '!bg-[#0053A1]' : '!bg-[#708ABB73]'} right-[1.3rem] md:right-6`}></div>
                            <div
                                className={`breadcrumb__item_2 md:w-[175px] flex items-center mr-[2px] justify-center pr-7 brd_crmb_item_txt ${activeStep === i + 1 ? '!text-[#1E96FC] w-[135px] !font-bold' : '!text-[#708ABB73] md:!text-[#708ABB73] w-[55px] breadcrumb__item_2_mobile md:breadcrumb__item_2 '}  `}>
                                <div
                                    className={` ${activeStep === i + 1 ? 'block' : 'hidden md:block'}`}>
                                    {item}
                                     {/* {activeStep} i {i} */}
                                </div>
                                <div
                                    className={` ${activeStep === i + 1 ? 'hidden' : 'md:hidden block'}`}>
                                    {i + 1}
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
};

export default QuoteButton;
