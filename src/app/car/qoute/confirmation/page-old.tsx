// 'use client';

// import { Header } from '@/components';
// import Image from 'next/image';
// import React, { useEffect, useState } from 'react';
// import { useCarStore } from '@/store/carStore';
// import righthead from '../../../../../public/Icons/Reilverse_Assets/bg_right.svg';
// import vectorarrow from '../../../../../public/Icons/Reilverse_Assets/Vectorarrow.svg';
// import vectorright from '../../../../../public/Icons/Reilverse_Assets/vectorright.svg';
// import CarFooter from '@/components/footer/CarFooter';
// import insurance from '../../../../../public/Icons/Reilverse_Assets/forte.png';
// import { FileUp } from 'lucide-react';
// import closeIcon from '../../../../../public/Icons/Reilverse_Assets/closeIcon.svg';
// import edit_icon from '../../../../../public/Icons/Reilverse_Assets/edit (6) 1.svg';
// import white_vector from '../../../../../public/Icons/Reilverse_Assets/Vector white.svg';
// import arrow from '../../../../../public/Icons/Reilverse_Assets/Vector white.svg';

// import {
//     Dialog,
//     DialogContent,
//     DialogDescription,
//     DialogFooter,
//     DialogHeader,
//     DialogTitle,
//     DialogClose,
// } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';

// import { coustomerDetails } from '@/utils/constants';
// import { Calendar, DatePicker, Modal } from 'antd';
// import { ApiResponse } from '@/types/quotes';
// import { ToastError, ToastSuccess } from '@/components/ui/custom/toast';

// import { useRouter } from 'next/navigation';

// const ConfirmationPage = () => {
//     const [formData, setFormData] = useState({
//         fullName: '',
//         email: '',
//         mobile: '',
//         // manufactureDate: '',
//         address: '',
//         // policyStartDate: '',
//         yearsDriving: '',
//         registrationNo: '',
//         chassisNo: '',
//         engineNo: '',
//         occupation: '',
//     });
//     const [error, setError] = useState<string | null>(null);

//     const [dialogOpen, setDialogOpen] = useState(false);
//     const [token, setToken] = useState<string | null>(null);
//     const [userEmail, setUserEmail] = useState<string | null>(null);
//     const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
//     const [open, setOpen] = useState<boolean>(false);
//     const [ShareQuote, setShareQuote] = useState<boolean>(false);
//     const [proposalData, setProposalData] = useState<ApiResponse | null>(null);
//     const {
//         selectedBrand,
//         modelSearch,
//         engineSize,
//         planType,
//         sumInsured,
//         yearManufacture,
//         duePremium,
//         setYearManufacture,
//         setAmount,
//         setPolicyNo,
//         effectiveDate,
//         setEffectiveDate,
//     } = useCarStore();

//     const showingQuoteModal = () => {
//         setShareQuote(!ShareQuote);
//     };

//     // for counter
//     const [count, setCount] = useState(10);
//     const router = useRouter();

//     useEffect(() => {
//         if (ShareQuote) {
//             const timer = setInterval(() => {
//                 setCount((prevCount) => {
//                     if (prevCount <= 1) {
//                         clearInterval(timer);
//                         router.push('/');
//                         return 0;
//                     }
//                     return prevCount - 1;
//                 });
//             }, 1000);
//             return () => clearInterval(timer);
//         }
//     }, [ShareQuote, router]);

//     // Helper function to get the next day
//     const getNextDate = (dateStr: string): string => {
//         const date = new Date(dateStr);
//         date.setDate(date.getDate() + 1);
//         return date.toISOString().split('T')[0];
//     };

//     // Helper function to get the expiry date (1 year after effective date)
//     const getExpiryDate = (effectiveDate: string): string => {
//         const date = new Date(effectiveDate);
//         date.setFullYear(date.getFullYear() + 1);
//         return date.toISOString().split('T')[0];
//     };

//     let expiryDate = effectiveDate ? getExpiryDate(effectiveDate) : '';

//     //   useEffect(() => {
//     //     // if(formData.manufactureDate){
//     //     //     setYearManufacture(formData.manufactureDate)
//     //     // }
//     //     // if(formData.policyStartDate){
//     //     //     setEffectiveDate(getNextDate(formData.policyStartDate))
//     //     //     expiryDate=  getExpiryDate(formData.policyStartDate)
//     //     // }
//     //     // if(effectiveDate){
//     //     //     setEffectiveDate(getNextDate(effectiveDate))
//     //     //     expiryDate=  getExpiryDate(effectiveDate)
//     //     // }
//     //     // if(yearManufacture){
//     //     //     setYearManufacture(yearManufacture)
//     //     // }

//     //   }, [formData.manufactureDate,formData.policyStartDate]);

//     const showBenifitModal = async () => {
//         for (const key in formData) {
//             if (!formData[key as keyof typeof formData]) {
//                 setError('Please fill in all required fields.');
//                 return;
//             }
//         }

//         console.log('effectiveDateeffectiveDate ' + effectiveDate);
//         // for proposal api
//         const payload = {
//             ProductCode: 'VPC001',
//             ProductVersion: '1.0',
//             EffectiveDate: getNextDate(effectiveDate),
//             ExpiryDate: getExpiryDate(effectiveDate),
//             PlanType: planType,
//             PolicyCustomerList: [
//                 {
//                     ProposerName: formData.fullName,
//                     IsInsured: 'Y',
//                     IsPolicyHolder: 'Y',
//                     IsOrgParty: 'Y',
//                     Mobile: formData.mobile,
//                     Email: formData.email,
//                     Address: formData.address,
//                     Occupation: formData.occupation,
//                     Phone: formData.mobile,
//                 },
//             ],
//             PolicyLobList: [
//                 {
//                     ProductCode: 'VPC001',
//                     PolicyRiskList: [
//                         {
//                             ProductElementCode: 'R00004',
//                             EngineNo: formData.engineNo,
//                             Make: modelSearch || 'Default Make',
//                             Model: yearManufacture || 'Default Model',
//                             ManufactureDate: yearManufacture,
//                             ChassisNo: formData.chassisNo,
//                             RegistrationNo: formData.registrationNo,
//                             EngineCapacity: engineSize,
//                             IsVehiclePurchaseWithTaxAllowance: 'Y',
//                             IsVehiclePartAlteredFromOriginalSpec: 'Y',
//                             DetailsOfAlteredVehicleSpec: 'fdsfdsfsdf',
//                             InLast3YearsAnyLossesOrClaim: 'N',
//                             ClaimsDescription: '',
//                             VehicleDrivenBy: 'fdsfdsf',
//                             LicenseRevoked: 'Y',
//                             LicenseRevokedReason: 'fsdfdsf',
//                             VehicleUsed24Hrs: 'Y',
//                             DoYouHaveALoanOrFinanceOnThisVehicle: 'Y',
//                             WorkingHrsIncludeTravelToFromWork: 'Y',
//                             WithinPhnomPenh: 'Y',
//                             SocialDomesticPleasure: 'Y',
//                             InConnectionOccupationBusiness: 'Y',
//                             Other: 'fdsfdsf',
//                             PlaceOfVehicleParkedAtNight: 'fdsfdsf',
//                             VehicleParked: 'fdsfdsf',
//                             IsYourCarWellMaintained: 'fdsfdsf',
//                             CommercialAdPaintVehicle: 'Y',
//                             PaintingValue: '1000',
//                             DiscountType: 'NCD',
//                             SumInsuredOption: (
//                                 (Number(sumInsured) - 10000) / 1000 +
//                                 1
//                             ).toString(),
//                             DriverExperience: formData.yearsDriving,
//                             DrivingLicenceType: 'LIGHT',
//                             PrevInsuranceList: [
//                                 {
//                                     IsCurrentPolicyAvailable: 'Y',
//                                     PreviousPolicyInsuranceCompany: 'DIGIT',
//                                     PrevPolicyExpiryDate: '2021-09-08',
//                                     PrevPolicyNCB: '20',
//                                 },
//                             ],
//                         },
//                     ],
//                 },
//             ],
//         };

//         try {
//             const res = await fetch(
//                 `${process.env.NEXT_PUBLIC_TEST_SERVER}/api/service/proposal-application?user=${userEmail}`,
//                 {
//                     method: 'POST',
//                     headers: {
//                         'Content-Type': 'application/json',
//                         Authorization: token ? `Bearer ${token}` : '',
//                     },
//                     body: JSON.stringify(payload),
//                 },
//             );
//             // const data = await res.json();
//             const data: ApiResponse = await res.json();
//             console.log(' data from propo: ' + data);
//             setProposalData(data);
//             ToastSuccess('proposal send successfuly..');
//         } catch (error: any) {
//             console.error('Error submitting proposal application:', error);
//             setError('An error occurred while submitting your application.');
//             ToastError(error.message || 'An error occurred');
//         }

//         setError(null);
//         setIsModalOpen(true);
//         // setOpen(true);
//     };

//     const dontShowModal = () => {
//         setIsModalOpen(false);
//     };

//     const handleOk = () => {
//         setOpen(false);
//     };

//     const handleCancel = () => {
//         setIsModalOpen(false);
//         setOpen(false);
//     };

//     console.log('yearManufacture ' + yearManufacture);
//     console.log('effectiveDate ' + effectiveDate);

//     const {
//         startDate,
//         quoteNo,
//         name: defaultName,
//         address: defaultAddress,
//         occupation,
//         scope,
//     } = coustomerDetails;

//     useEffect(() => {
//         // This code runs only on the client
//         setToken(localStorage.getItem('token'));
//         setUserEmail(localStorage.getItem('user_email'));
//     }, []);

//     const vehicleRisk = {
//         makeAndModel:
//             proposalData?.result?.ProposalDetails.PolicyLobList[0]
//                 ?.PolicyRiskList[0]?.Make || 'Default Make & Model',
//         manufactureDate:
//             proposalData?.result?.ProposalDetails.PolicyLobList[0]
//                 ?.PolicyRiskList[0]?.ManufactureDate || '2021-09-08',
//         chassisNo:
//             proposalData?.result?.ProposalDetails.PolicyLobList[0]
//                 ?.PolicyRiskList[0]?.ChassisNo || 'ABC1234567890',
//         engineNo:
//             proposalData?.result?.ProposalDetails.PolicyLobList[0]
//                 ?.PolicyRiskList[0]?.EngineNo || 'XYZ0987654321',
//         registrationNo:
//             proposalData?.result?.ProposalDetails.PolicyLobList[0]
//                 ?.PolicyRiskList[0]?.RegistrationNo || 'REG1234567',
//         engineCapacity:
//             proposalData?.result?.ProposalDetails.PolicyLobList[0]
//                 ?.PolicyRiskList[0]?.EngineCapacity || engineSize,
//         prevInsuranceList:
//             proposalData?.result?.ProposalDetails.PolicyLobList[0]
//                 ?.PolicyRiskList[0]?.PrevInsuranceList[0]?.PrevPolicyNCB || 0,
//     };

//     const vehicleDetails = [
//         { title: 'Make & Model', value: vehicleRisk.makeAndModel },
//         { title: 'Manufacture Date', value: vehicleRisk.manufactureDate },
//         { title: 'Chassis No', value: vehicleRisk.chassisNo },
//         { title: 'Engine No', value: vehicleRisk.engineNo },
//         { title: 'Registration No', value: vehicleRisk.registrationNo },
//         { title: 'Engine Capacity', value: `${vehicleRisk.engineCapacity} CC` },
//         {
//             title: 'Previous Policy NCB',
//             value: `${vehicleRisk.prevInsuranceList || 0}%`,
//         },
//         { title: 'Sum Insured', value: `$${sumInsured}` },
//     ];

//     // Helper to update form data
//     const handleChange = (field: string, value: any) => {
//         setFormData((prev) => ({ ...prev, [field]: value }));
//     };

//     const handleDialogTriggerClick = () => {
//         // Validate that all fields are filled.
//         for (const key in formData) {
//             if (!formData[key as keyof typeof formData]) {
//                 setError('Please fill in all required fields.');
//                 return;
//             }
//         }

//         setError(null);
//         setDialogOpen(true);
//     };

//     // Called when the final "Confirm and pay" button is clicked inside the dialog.
//     const handleConfirmPayment = async () => {
//         // Hardcoded payload for testing

//         try {
//             // console.log('Proposal Application response:', data);

//             const duePremiumFromResponse =
//                 proposalData?.result?.ProposalDetails.DuePremium;
//             const proposalNo = proposalData?.result?.ProposalNo;

//             // console.log("duePremiumFromResponse "+duePremiumFromResponse)
//             // console.log("proposalNo "+proposalNo)

//             // Build the payload for the payment-init API
//             const paymentPayload = {
//                 ProposalNo: proposalNo,
//                 Quote: {
//                     ProductCode: 'VPC001',
//                     ProductVersion: '1.0',
//                     EffectiveDate: '2024-12-09',
//                     ExpiryDate: '2025-12-08',
//                     PlanType: planType,
//                     PolicyLobList: [
//                         {
//                             ProductCode: 'VPC001',
//                             PolicyRiskList: [
//                                 {
//                                     ProductElementCode: 'R00004',
//                                     EngineCapacity: engineSize.toString(), // using dynamic engineSize
//                                     SumInsuredOption: (
//                                         (Number(sumInsured) - 10000) / 1000 +
//                                         1
//                                     ).toString(),
//                                 },
//                             ],
//                         },
//                     ],
//                 },
//                 amount: duePremiumFromResponse,
//             };

//             // Call the payment-init API
//             const paymentRes = await fetch(
//                 `${process.env.NEXT_PUBLIC_TEST_SERVER}/api/service/payment-init?user=${userEmail}`,
//                 {
//                     method: 'POST',
//                     headers: {
//                         'Content-Type': 'application/json',
//                         Authorization: token ? `Bearer ${token}` : '',
//                     },
//                     body: JSON.stringify(paymentPayload),
//                 },
//             );
//             const paymentData = await paymentRes.json();
//             // console.log('Payment Init response:', paymentData);

//             if (paymentData.url) {
//                 window.location.href = paymentData.url;
//             } else {
//                 setError('Payment URL not received.');
//             }

//             // Optionally, close the dialog after successful submission.
//             setDialogOpen(false);
//         } catch (error) {
//             console.error('Error submitting proposal application:', error);
//             setError('An error occurred while submitting your application.');
//         }
//     };

//     const disabledPrevDate = (current: any) => {
//         const today = new Date();
//         const constDate = new Date(today);
//         constDate.setDate(today.getDate() - 1);
//         return current && current.toDate() < constDate;
//     };

//     const disabledFutureDate = (current: any) => {
//         const today = new Date();
//         return current && current.toDate() > today;
//     };

//     return (
//         <div className='w-full bg-gradient-to-b from-[#BCCEE4] to-transparent h-96 bg-white'>
//             <Image
//                 className='absolute right-0 top-0'
//                 src={righthead}
//                 alt='righthead'
//             />
//             <Header />
//             <div className='w-full h-auto max-w-[1300px] px-8 flex flex-col md:flex-row gap-4 mx-auto pt-20 md:pt-40'>
//                 {/* Left Section - Form */}
//                 <div className='w-full md:w-3/4 bg-gradient-to-b from-[#1A45D6] to-white rounded-[10px] p-[1px] flex flex-col '>
//                     <div className='bg-white z-10 rounded-[11px] p-4 md:p-8 lg:p-12'>
//                         <div className='flex flex-col gap-2 mb-6 md:mb-10'>
//                             <h2 className='text-[16px] md:text-[20px] lg:text-[24px] font-bold'>
//                                 Confirmation
//                             </h2>
//                             <p className='text-gray-700 text-[12px] md:text-[14px]'>
//                                 Our insurance consultant will call you to
//                                 confirm the order after it has been submitted.
//                             </p>
//                         </div>
//                         <div className='grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10'>
//                             {[
//                                 {
//                                     label: 'Full Name',
//                                     field: 'fullName',
//                                     placeholder: 'Name',
//                                     type: 'text',
//                                 },
//                                 {
//                                     label: 'Email ID',
//                                     field: 'email',
//                                     placeholder: 'ID',
//                                     type: 'email',
//                                 },
//                                 {
//                                     label: 'Mobile No',
//                                     field: 'mobile',
//                                     placeholder: 'Phone',
//                                     type: 'tel',
//                                 },
                                
//                             ].map((field, idx) => (
//                                 <div key={idx} className='flex flex-col'>
//                                     <label className='font-semibold text-[13px] md:text-[14px] lg:text-[16px] pb-1'>
//                                         {field.label}
//                                     </label>
//                                     <p className='text-[8px] md:text-[10px] pb-1'>
//                                         Need Help ?
//                                     </p>
//                                     {field.label == 'Manufacture Date' ? (
//                                         <>
//                                             {' '}
//                                             <DatePicker
//                                                 picker='date'
//                                                 format='YYYY/MM/DD'
//                                                 placeholder='2005-06-21'
//                                                 // value={
//                                                 //     formData[
//                                                 //         field.field as keyof typeof formData
//                                                 //     ]
//                                                 // }
//                                                 disabledDate={
//                                                     disabledFutureDate
//                                                 }
//                                                 onChange={(value) =>
//                                                     setYearManufacture(
//                                                         value?.format(
//                                                             'YYYY-MM-DD',
//                                                         ),
//                                                     )
//                                                 }
//                                                 className='text-[12px] md:text-[16px] border border-blue-600 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-400 outline-none'
//                                             />
//                                         </>
//                                     ) : (
//                                         <>
//                                             {' '}
//                                             <input
//                                                 type={field.type}                                         required
//                                                 placeholder={field.placeholder}
//                                                 value={
//                                                     formData[
//                                                         field.field as keyof typeof formData
//                                                     ]
//                                                 }
//                                                 onChange={(e) =>
//                                                     handleChange(
//                                                         field.field,
//                                                         e.target.value,
//                                                     )
//                                                 }
//                                                 className='text-[12px] md:text-[16px] border border-blue-600 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-400 outline-none'
//                                             />
//                                         </>
//                                     )}
//                                 </div>
//                             ))}

//                             <div className='col-span-1 md:col-span-2 flex flex-col'>
//                                 <label className='font-semibold text-[13px] md:text-[14px] lg:text-[16px] pb-1'>
//                                     Address
//                                 </label>
//                                 <p className='text-[8px] md:text-[10px] pb-1'>
//                                     Need Help ?
//                                 </p>
//                                 <input
//                                     type='text'
//                                     placeholder='Address'
//                                     value={formData.address}
//                                     onChange={(e) =>
//                                         handleChange('address', e.target.value)
//                                     }
//                                     className='text-[12px] md:text-[16px] border border-blue-600 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-400 outline-none'
//                                 />
//                             </div>

//                             {/* <div className='flex flex-col'>
//                                 <label className='font-semibold text-[13px] md:text-[14px] lg:text-[16px] pb-1'>
//                                     Policy Start Date?
//                                 </label>
//                                 <p className='text-[8px] md:text-[10px] pb-1'>
//                                     Need Help ?
//                                 </p>
//                                 <DatePicker
//                                     placeholder='16-06-2005'
//                                     // onSelect={handleCancel}
//                                     picker='date'
//                                     format='YYYY-MM-DD'
//                                     disabledDate={disabledPrevDate}
//                                     // value={formData.policyStartDate}
//                                     onChange={(value) =>
//                                         setEffectiveDate(
//                                             value?.format('YYYY-MM-DD'),
//                                         )
//                                     }
//                                     className='text-[12px] md:text-[16px] border border-blue-600 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-400 outline-none'
//                                 />
//                             </div> */}

//                             <div className='flex flex-col'>
//                                 <label className='font-semibold text-[13px] md:text-[14px] lg:text-[16px] pb-1'>
//                                     Years of Driving
//                                 </label>
//                                 <p className='text-[8px] md:text-[10px] pb-1'>
//                                     Need Help ?
//                                 </p>
//                                 <div className='relative'>
//                                     <select
//                                         value={formData.yearsDriving}
//                                         onChange={(e) =>
//                                             handleChange(
//                                                 'yearsDriving',
//                                                 e.target.value,
//                                             )
//                                         }
//                                         className='text-[12px] md:text-[16px] w-[110px] appearance-none border border-blue-600 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-400 outline-none w-full'
//                                         style={{
//                                             backgroundImage: `url(${vectorarrow.src})`,
//                                             backgroundPosition:
//                                                 'right 10px center',
//                                             backgroundRepeat: 'no-repeat',
//                                             backgroundSize: '15px',
//                                         }}>
//                                         <option value=''>Select</option>
//                                         {[...Array(30)].map((_, i) => (
//                                             <option key={i} value={i + 1}>
//                                                 {i + 1}
//                                             </option>
//                                         ))}
//                                     </select>
//                                 </div>
//                             </div>

//                             {[
//                                 {
//                                     label: 'Registration No.',
//                                     field: 'registrationNo',
//                                     placeholder: 'TEMP',
//                                 },
//                                 {
//                                     label: 'Chassis No.',
//                                     field: 'chassisNo',
//                                     placeholder: 'MM7DK2W7ARW703387',
//                                 },
//                                 {
//                                     label: 'Engine No.',
//                                     field: 'engineNo',
//                                     placeholder: 'PE20370009',
//                                 },
//                                 {
//                                     label: 'Occupation',
//                                     field: 'occupation',
//                                     placeholder: 'Software Engineer',
//                                 },
//                             ].map((field, idx) => (
//                                 <div key={idx} className='flex flex-col'>
//                                     <label className='font-semibold text-[13px] md:text-[14px] lg:text-[16px] pb-1'>
//                                         {field.label}
//                                     </label>
//                                     <p className='text-[8px] md:text-[10px] pb-1'>
//                                         Need Help ?
//                                     </p>
//                                     <input
//                                         type='text'
//                                         placeholder={field.placeholder}
//                                         value={
//                                             formData[
//                                                 field.field as keyof typeof formData
//                                             ]
//                                         }
//                                         onChange={(e) =>
//                                             handleChange(
//                                                 field.field,
//                                                 e.target.value,
//                                             )
//                                         }
//                                         className='text-[12px] md:text-[16px] border border-blue-600 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-400 outline-none'
//                                     />
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </div>

//                 {/* Right Section - Summary */}
//                 <div className='w-full min-w-[250px] md:min-w-[300px] md:w-1/4 z-10 h-fit bg-gradient-to-b from-[#1A45D6] to-white rounded-[10px] p-[1px]'>
//                     <div className='bg-white z-10 rounded-[11px] p-4 md:p-8'>
//                         <div className='flex justify-between'>
//                             <div className='flex flex-col gap-3'>
//                                 <p className='text-[14px] md:text-[16px] lg:text-[18px] font-semibold'>
//                                     Policy Details
//                                 </p>
//                                 <p className='text-[14px] md:text-[16px] lg:text-[18px] font-semibold text-[#102770]'>
//                                     Comprehensive
//                                 </p>
//                             </div>
//                             <div className='flex items-center justify-center'>
//                                 <span className='font-semibold text-lg md:text-xl lg:text-2xl'>
//                                     ${duePremium}
//                                 </span>
//                             </div>
//                         </div>
//                         <div className='border-2 border-gray-400 border-dashed mt-2'></div>
//                         <div className='pt-4'>
//                             <div className='flex justify-between pb-[100px]'>
//                                 <p className='text-[12px] md:text-[14px]'>
//                                     Comprehensive
//                                 </p>
//                                 <p className='text-[12px] md:text-[14px]'>
//                                     ${duePremium}
//                                 </p>
//                             </div>
//                         </div>
//                         <div className='border-2 border-gray-400 border-dashed mt-2'></div>
//                         <div className='pt-4 flex flex-col gap-4 pb-6'>
//                             <div className='flex justify-between'>
//                                 <p className='text-[12px] md:text-[14px]'>
//                                     Sub-total
//                                 </p>
//                                 <p className='text-[12px] md:text-[14px]'>
//                                     ${duePremium}
//                                 </p>
//                             </div>
//                             <div className='flex justify-between'>
//                                 <p className='text-[12px] md:text-[14px]'>
//                                     + Admin Fee
//                                 </p>
//                                 <p className='text-[12px] md:text-[14px]'>$1</p>
//                             </div>
//                         </div>
//                         <div className='flex flex-col gap-3'>
//                             <div className='flex justify-between text-sm md:text-md lg:text-lg font-bold'>
//                                 <span className='text-[#343434]'>
//                                     Final Price
//                                 </span>
//                                 <span className='text-[#102770]'>
//                                     ${Number(duePremium) + 1}
//                                 </span>
//                             </div>
//                             <p className='text-[10px] md:text-xs text-gray-500 mt-2'>
//                                 By continuing, you agree to our{' '}
//                                 <a href='#' className='text-blue-500 underline'>
//                                     Privacy Policy
//                                 </a>{' '}
//                                 and{' '}
//                                 <a href='#' className='text-blue-500 underline'>
//                                     T&C
//                                 </a>
//                                 .
//                             </p>
//                             <Button
//                                 onClick={showBenifitModal}
//                                 className='flex items-center justify-between w-[175px] h-[40px] px-4 py-2 bg-[#13519C] text-white text-[10px] md:text-[12px] rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2'
//                                 style={{
//                                     backgroundImage: `url(${vectorright.src})`,
//                                     backgroundPosition: 'right 10px center',
//                                     backgroundRepeat: 'no-repeat',
//                                     backgroundSize: '16px',
//                                 }}>
//                                 Confirm and pay
//                             </Button>
//                             {error && (
//                                 <p className='text-red-500 text-xs'>{error}</p>
//                             )}
//                             <p className='text-[10px]'>Terms & Conditions*</p>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Conditionally render the Dialog if dialogOpen is true */}

//             {ShareQuote && (
//                 <Modal
//                     open={ShareQuote}
//                     onOk={handleOk}
//                     //   onCancel={showingQuoteModal}
//                     className='!w-[40%] h-auto bg-fuchsia-00 '
//                     cancelButtonProps={{ style: { display: 'none' } }}
//                     okButtonProps={{ style: { display: 'none' } }}
//                     closable={false}>
//                     <div className='w-full rounded-lg redirect_home_frm_car_conf h-96 flex flex-col items-center text-center justify-center'>
//                         <p className=' redirect_1st_font_87324 font-'>
//                             Email sent to your inbox successfully.
//                         </p>
//                         <p className=' redirect_font_87324 font- py-4'>
//                             Redirecting To <br /> Home Page
//                         </p>
//                         <p className='redirect_2_font_87324 mt-'>
//                             {count} second{count !== 1 && 's'}
//                         </p>
//                     </div>
//                 </Modal>
//             )}

//             {isModalOpen && (
//                 <Modal
//                     open={isModalOpen}
//                     onOk={handleOk}
//                     onCancel={handleCancel}
//                     className='!w-[80%]'
//                     cancelButtonProps={{ style: { display: 'none' } }}
//                     okButtonProps={{ style: { display: 'none' } }}
//                     closable={false}>
//                     <div>
//                         <div className='flex  font-[Arboria-Medium] flex-nowrap bg-[#FFFFFF] w-[100%] h-auto xl:h-[700px] rounded flex-col  '>
//                             <div className='flex 2xl:w- h-[77px] justify-between mx-7 items-center'>
//                                 <div
//                                     className={
//                                         'w-[200px] h-[77px] rounded-b-xl bg-gradient-to-t from-[#13519C] to-transparent p-[1.5px]'
//                                     }>
//                                     <div
//                                         className={
//                                             'flex items-center w-full h-full rounded-b-xl bg-white overflow-hidden'
//                                         }>
//                                         <Image
//                                             alt=''
//                                             src={insurance}
//                                             className={'w-11/12'}
//                                         />
//                                     </div>
//                                 </div>
//                                 <Image
//                                     alt=''
//                                     src={closeIcon}
//                                     className='w-7 h-7 cursor-pointer'
//                                     onClick={dontShowModal}
//                                 />
//                             </div>
//                             <div className='flex flex-col lg:flex-row gap-2 md:gap-0 justify-between px-5 md:px-0 lg:mx-7 my-8 '>
//                                 <div className='flex flex-col text-left gap- md:gap-2'>
//                                     <div className='flex flex-col lg:flex-row gap-2 md:gap-5'>
//                                         <span className='text-lg font-semibold'>
//                                             PERIOD OF INSURANCE :
//                                         </span>
//                                         <span className='text-lg inline-block font-semibold text-[#13519C]'>
//                                             {
//                                                 proposalData?.result
//                                                     ?.ProposalDetails
//                                                     .EffectiveDate
//                                             }{' '}
//                                             TO{' '}
//                                             {
//                                                 proposalData?.result
//                                                     ?.ProposalDetails.ExpiryDate
//                                             }
//                                         </span>
//                                     </div>
//                                 </div>
//                                 <div className='flex gap-3 flex-col md:text-right bg-rose-00 items-start justify-start md:items-end md:justify-end md:gap-2'>
//                                     <p className='text-lg font-semibold inline-block'>
//                                         Quote No :{''}
//                                         <span className='text-[#13519C]'>
//                                             {proposalData?.result?.ProposalNo}
//                                         </span>{' '}
//                                     </p>
//                                     <button
//                                         onClick={showingQuoteModal}
//                                         className='w-[136px] h-8 rounded-md border border-[#13519C] text-[#13519C] flex items-center md:ml-[80px]  '>
//                                         <FileUp className='w-4 h-4 mx-2' />
//                                         Share Quote
//                                     </button>
//                                 </div>
//                             </div>
//                             <div className='flex flex-col justify-start font-semibold text-lg w-[600px] mx-7 text-left gap-5'>
//                                 <div className='flex '>
//                                     <span className='w-[250px]'>
//                                         INSURED NAME :
//                                     </span>
//                                     <span className='text-[#13519c]'>
//                                         {proposalData?.result?.ProposalDetails
//                                             .PolicyCustomerList[0]
//                                             ?.ProposerName || defaultName}
//                                     </span>
//                                 </div>
//                                 <div className='flex '>
//                                     <span className='w-[250px]'>ADDRESS:</span>
//                                     <span className='text-[#13519c] text-left'>
//                                         {proposalData?.result?.ProposalDetails
//                                             .PolicyCustomerList[0]?.Address ||
//                                             defaultAddress}
//                                     </span>
//                                 </div>
//                                 <div className='flex'>
//                                     <span className='w-[250px]'>
//                                         OCCUPATION :
//                                     </span>
//                                     <span className='text-[#13519c]'>
//                                         {proposalData?.result?.ProposalDetails
//                                             .PolicyCustomerList[0]
//                                             ?.Occupation || defaultAddress}
//                                     </span>
//                                 </div>
//                                 <div className='flex'>
//                                     <span className='w-[250px]'>
//                                         SCOPE OF COVER :{' '}
//                                     </span>
//                                     <span className='text-[#13519c]'>
//                                         {scope}
//                                     </span>
//                                 </div>
//                                 <span className='w-[170px] font-semibold text-lg'>
//                                     VEHICLE(S) :
//                                 </span>
//                             </div>

//                             <div className='px-5'>
//                                 <div
//                                     className={
//                                         'w-full  m pt-[3px] rounded-xl h-auto bg-gradient-to-t from-transparent to-[#13519C]  max-[800px]:mt-6 px- my-2  '
//                                     }>
//                                     <div
//                                         className={
//                                             'w-full h-auto bg-white flex  max-[650px]:items-center max-[650px]:gap-3 items-start max-[800px]:pt-3 pt-6 rounded-xl flex-wrap xl:flex-nowrap'
//                                         }>
//                                         {vehicleDetails.map((value, index) => (
//                                             <div
//                                                 key={index}
//                                                 className={
//                                                     'w- lg:w-[12.5%] bg-green-00 h-[100px] flex items-center mx-1 text-lg mb-'
//                                                 }>
//                                                 <div
//                                                     className={
//                                                         'w-full p-2 h-auto flex flex-col justify-center font-semibold font-arboria '
//                                                     }>
//                                                     <span className={' '}>
//                                                         {value.title}
//                                                     </span>

//                                                     <span
//                                                         className={
//                                                             ' max-[800px]:text-lg text-[#13519C] font-[400] mt-2'
//                                                         }>
//                                                         {value.value}
//                                                     </span>
//                                                 </div>
//                                                 <div
//                                                     className={`${
//                                                         index ===
//                                                         vehicleDetails.length -
//                                                             1
//                                                             ? `opacity-0`
//                                                             : ``
//                                                     } w-0.5 max-[650px]:hidden h-[100px] bg-gradient-to-b from-[#13519C] to-transparent mx-2`}></div>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 </div>
//                             </div>

//                             <div className='flex justify-end w-[cal(100%-54px)] h-auto m-7'>
//                                 <div className='flex flex-col text-start'>
//                                     <div
//                                         className=' flex justify-between items-center text-[#fff] px-4 w-[175px] h-[40px] rounded-lg bg-[#13519c] cursor-pointer  '
//                                         onClick={handleConfirmPayment}>
//                                         {' '}
//                                         <span>Confirm & Pay</span>
//                                         <Image
//                                             src={arrow}
//                                             alt=''
//                                             className='w-8 h-6'
//                                         />
//                                     </div>
//                                     <span className='text-[10px] text-[#102770] '>
//                                         Terms & Conditions*
//                                     </span>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </Modal>
//             )}
//             <CarFooter />
//         </div>
//     );
// };

// export default ConfirmationPage;
