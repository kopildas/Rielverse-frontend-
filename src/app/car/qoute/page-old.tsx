// 'use client';

// import { useEffect, useState } from 'react';
// import { Header } from '@/components';
// import Image from 'next/image';
// import { useCarStore } from '@/store/carStore';
// import righthead from '../../../../public/Icons/Reilverse_Assets/bg_right.svg';
// import maruti from '../../../../public/Icons/Reilverse_Assets/maruticar.svg';
// import edit from '../../../../public/Icons/Reilverse_Assets/edit (6) 1.svg';
// import arrow from '../../../../public/Icons/Reilverse_Assets/arrowdownblue.svg';
// import arrowright from '../../../../public/Icons/Reilverse_Assets/arrowright.svg';
// import fortegeneral from '../../../../public/Icons/Reilverse_Assets/fortegeneral.svg';
// import instant from '../../../../public/Icons/Reilverse_Assets/instantlogo.svg';
// import claim from '../../../../public/Icons/Reilverse_Assets/claimlogo.svg';
// import transparent from '../../../../public/Icons/Reilverse_Assets/transparentlogo.svg';
// import application from '../../../../public/Icons/Reilverse_Assets/applicationlogo.svg';
// import { DatePicker, Calendar, Button, Modal, Space } from 'antd';
// import insurance from "../../../../public/Icons/Reilverse_Assets/forte.png";
// import closeIcon from "../../../../public/Icons/Reilverse_Assets/closeIcon.svg";
// import policyInfo from "../../../../public/Icons/Reilverse_Assets/policyInfo.svg";
// import tele from "../../../../public/Icons/Reilverse_Assets/telePhone.svg";
// import { TiChevronRight } from "react-icons/ti";
// // import linkPolicyPage from "../../../assets/policy_pdf.pdf";


// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from '@/components/ui/dialog';
// import CarFooter from '@/components/footer/CarFooter';
// import { useRouter } from 'next/navigation';

// export default function Page() {
//   const [open, setOpen] = useState<boolean>(false);
//   const [policyDetails, setPolicyDetails] = useState<boolean>(false);
//   const [basicDetails, setBasicDetails] = useState<boolean>(true);
//   const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
//   const [activeType, setType] = useState([{
//     name: "Third Party Liability Only",
//     Code: "TPLO",
// }]);
//   function basicDetailsShow() {
//     setBasicDetails(true)
//     setPolicyDetails(false)
// }

// const showModal = () => {
//   // setIsModalOpen(true);
//   setOpen(true);
// };
// const showBenifitModal = () => {
//   setIsModalOpen(true);
//   // setOpen(true);
// };

// const dontShowModal = () => {
//   setIsModalOpen(false);
// };


// function policyDetailsShow() {
//     setBasicDetails(false)
//     setPolicyDetails(true)
// }



//   const handleOk = () => {
//     setOpen(false);
//   };

//   const handleCancel = () => {
//     setOpen(false);
//   };

//   let {
//     selectedBrand,
//     planType,
//     setPlanType,
//     engineSize,
//     setSumInsured,
//     sumInsured,
//     setDuePremium,
//     duePremium,
//     effectiveDate,
//     setEffectiveDate,
//     setPolicyStartDate,
//     policyStartDate,setEngineSize
//   } = useCarStore();
//   // const [duePremium, setDuePremium] = useState<number | null>(null);

//   const router = useRouter();


//   const getNextDate = (dateStr: string): string => {
//     const date = new Date(dateStr);
//     date.setDate(date.getDate() + 1);
//     return date.toISOString().split('T')[0];
//   };
//   const convertPolicyStartDate = (policyStartDateStr: string): string => {
//     // Convert the input string to a Date object.
//     const date = new Date(policyStartDateStr);
//     // Add 14 days.
//     date.setDate(date.getDate() + 14);
//     // Return the date in YYYY-MM-DD format.
//     return date.toISOString().split('T')[0];
//   };
// console.log("policyStartDate "+policyStartDate)
//   const handleSubmit = () => {
//     setEffectiveDate(getNextDate(convertPolicyStartDate(policyStartDate)))
//     router.push('/car/qoute/confirmation');
//   };

//   // Helper function to format a Date as "dd MMM yyyy"
//   const formatDate = (date: Date) => {
//     const options: Intl.DateTimeFormatOptions = {
//       day: '2-digit',
//       month: 'short',
//       year: 'numeric',
//     };
//     return date.toLocaleDateString('en-US', options);
//   };

//   const currentDate = new Date();
//   const previousDate = new Date(currentDate);
//   previousDate.setDate(currentDate.getDate() - 1);
//   // effectiveDate = formatDate(previousDate);

//   const disabledFutureDate = (current: any) => {
//     const today = new Date();
//     const constDate = new Date(today);
//     constDate.setDate(today.getDate() - 1);
//     return current && current.toDate() < constDate;
//   };

//   const expiryDateObj = new Date(currentDate);
//   expiryDateObj.setFullYear(expiryDateObj.getFullYear() + 1);
//   expiryDateObj.setDate(expiryDateObj.getDate() - 1);
//   const expiryDate = formatDate(expiryDateObj);

//   const [token, setToken] = useState<string | null>(null);
//   const [userEmail, setUserEmail] = useState<string | null>(null);


//   const getExpiryDate = (effectiveDate: string): string => {
//     const date = new Date(effectiveDate);
//     date.setFullYear(date.getFullYear() + 1);
//     return date.toISOString().split('T')[0];
// };




//   useEffect(() => {
//     setToken(localStorage.getItem('token'));
//     setUserEmail(localStorage.getItem('user_email'));
//   }, []);

//   useEffect(() => {
//     const fetchQuotation = async () => {
//       try {
//         const EffectDate = getNextDate(convertPolicyStartDate(policyStartDate));

//         const res = await fetch(
//           `${process.env.NEXT_PUBLIC_TEST_SERVER}/api/service/quotation?user=${localStorage.getItem('user_email')}`,
//           {
//             method: 'POST',
//             headers: {
//               'Content-Type': 'application/json',
//               Authorization: `Bearer ${localStorage.getItem('token')}`,
//             },
//             body: JSON.stringify({
//               ProductCode: 'VPC001',
//               ProductVersion: '1.0',
//               EffectiveDate: EffectDate || '2024-12-09',
//               ExpiryDate: getExpiryDate(EffectDate),
//               // EffectiveDate: effectiveDate,
//               // ExpiryDate: expiryDate,
//               PlanType: planType,
//               PolicyLobList: [
//                 {
//                   ProductCode: 'VPC001',
//                   PolicyRiskList: [
//                     {
//                       ProductElementCode: 'R00004',
//                       EngineCapacity: engineSize.toString(),
//                       SumInsuredOption: (
//                         (Number(sumInsured) - 10000) / 1000 +
//                         1
//                       ).toString(),
//                     },
//                   ],
//                 },
//               ],
//             }),
//           },
//         );
//         const data = await res.json();
//         // console.log(' data.data.DuePremium ' + data.data.DuePremium);
//         if (data && data.data && typeof data.data.DuePremium !== 'undefined') {
//           setDuePremium(data.data.DuePremium);
//         }
//       } catch (error) {
//         console.error('Error fetching quotation:', error);
//       }
//     };

//     if (engineSize && sumInsured) {
//       fetchQuotation();
//     }
//   }, [engineSize, sumInsured, effectiveDate,policyStartDate, expiryDate, planType]);


//   const formatNumber = (num:any) => {
//     const numStr = Number(num).toFixed(2).split('.');
//     let integerPart = numStr[0];
//     let lastThree = integerPart.slice(-3);
//     let otherNumbers = integerPart.slice(0, -3);

//     if (otherNumbers !== '') {
//         lastThree = ',' + lastThree;
//     }
//     let formattedIntegerPart = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
//     const decimalPart = '.' + numStr[1];

//     return formattedIntegerPart + decimalPart;
// }


//   return (
//     <div className='bg-gradient-to-b from-[#BCCEE4] to-transparent h-96 bg-white relative'>
//       <Image
//         className='absolute right-0 top-0'
//         src={righthead}
//         alt='righthead'
//       />
//       <Header />
//       <div className='w-full max-w-[1300px] p-8 mx-auto'>
//         {/* Main Container */}
//         <div className='w-full mt-20 md:mt-40'>
//           {/* Vehicle Information */}
//           <div className='flex items-center gap-4 mb-8'>
//             <Image src={maruti} alt='Car Icon' className='w-12 h-12' />
//             <div className='flex flex-col'>
//               <h2 className='text-2xl text-[#1A45D6] font-semibold'>
//                 {selectedBrand || 'Maruti Alto 800'}
//               </h2>
//               <div className='flex flex-row items-center gap-4'>
//                 <p className='text-gray-800'>
//                   Active Policy Start Date:{' '}
//                   <span className='font-medium'>{policyStartDate}</span>
//                 </p>
//                 <button>
//                   <>
//                     <Space>
//                       <Image onClick={showModal} src={edit} alt='edit' />

//                       {/* <Button
//                         type='primary'
//                         onClick={() => {
//                           Modal.confirm({
//                             title: 'Confirm',
//                             content: 'Bla bla ...',
//                             footer: (_, { OkBtn, CancelBtn }) => (
//                               <>
//                                 <Button>Custom Button</Button>
//                                 <CancelBtn />
//                                 <OkBtn />
//                               </>
//                             ),
//                           });
//                         }}>
//                         Open Modal Confirm
//                       </Button> */}
//                     </Space>
//                     <Modal
//                       open={open}
//                       title='Title'
//                       onOk={handleOk}
//                       onCancel={handleCancel}
//                      >
//                       <Calendar
//                         fullscreen={false}
//                         onSelect={handleCancel}
//                         onChange={(value) =>
//                           setPolicyStartDate(value?.format('MMM DD, YYYY'))
//                         }
//                         // onChange={(value) => handleYearsClick(value)}
//                         disabledDate={disabledFutureDate}
//                       />
                      
//                     </Modal>
//                   </>
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Form Section */}
//           <div className='gap-10 mb-8 flex flex-wrap w-full'>
//             <div className='flex flex-col gap-2'>
//               <h6 className='text-[14px] font-medium pl-2'>
//                 In Last 3 Years AnyLosses Or Claim
//               </h6>
//               <div className='max-w-[350px] flex flex-row items-center justify-center h-[50px] rounded-[6px] bg-white p-4 gap-4 z-10'>
//                 <div className='flex flex-row items-center justify-center gap-4'>
//                   <label className='block text-[12px] font-medium'>NCB</label>
//                   <select
//                     id='ncb'
//                     className='w-[65px] h-[30px] px-2 text-[12px] text-blue-800 bg-[#E8ECFB] rounded-[5px] appearance-none focus:ring-blue-500 focus:border-blue-500'
//                     style={{
//                       backgroundImage: `url(${arrow.src})`,
//                       backgroundPosition: 'right 10px center',
//                       backgroundRepeat: 'no-repeat',
//                       backgroundSize: '16px',
//                     }}>
//                     <option value='20%'>20%</option>
//                     <option value='25%'>25%</option>
//                     <option value='30%'>30%</option>
//                   </select>
//                 </div>
//                 <div className='flex flex-row items-center justify-center gap-4'>
//                   <label className='block text-[12px] font-medium'>Claim</label>
//                   <select
//                     id='claim'
//                     className='w-[65px] h-[30px] px-2 text-[12px] text-blue-800 bg-[#E8ECFB] rounded-[5px] appearance-none focus:ring-blue-500 focus:border-blue-500'
//                     style={{
//                       backgroundImage: `url(${arrow.src})`,
//                       backgroundPosition: 'right 10px center',
//                       backgroundRepeat: 'no-repeat',
//                       backgroundSize: '16px',
//                     }}>
//                     <option value='No'>No</option>
//                     <option value='Yes'>Yes</option>
//                   </select>
//                 </div>
//               </div>
//             </div>

//             {/* Plan Type */}
//             <div className='flex flex-col gap-2'>
//               <label className='text-[14px] font-medium pl-2'>Plan Type</label>
//               <select
//                 id='plantype'
//                 className='w-[300px] h-[50px] rounded-[6px] text-[14px] text-blue-700 font-semibold focus:ring-blue-500 focus:border-blue-500 px-4'
//                 style={{
//                   appearance: 'none',
//                   backgroundImage: `url(${arrow.src})`,
//                   backgroundPosition: 'right 10px center',
//                   backgroundRepeat: 'no-repeat',
//                   backgroundSize: '26px',
//                 }}
//                 onChange={(e) => setPlanType(e.target.value)}
//                 defaultValue={planType}>
//                 <option value='TPLO'>Third Party Liability Only</option>
//                 <option value='COMP'>
//                   Coverage Comprehensive: Third Party Liability + Own Damage +
//                   Theft/Total Loss
//                 </option>
//                 <option value='TPLO+AD+PL'>
//                   Third Party Liability + Accident to Authorized Driver(AD) +
//                   Passenger Liability(PL)
//                 </option>
//                 <option value='COMP+AD+PL'>
//                   Coverage Comprehensive: Third Party Liability + Own Damage +
//                   Theft/Total Loss + Accident to Authorized Driver(AD) +
//                   Passenger Liability(PL)
//                 </option>
//               </select>
//             </div>

//             {/* Sum Insured Slider */}
//             <div>
//               <label className='block text-gray-700 font-medium mb-2'>
//                 Sum Insured
//               </label>
//               <input
//                 type='range'
//                 min='10000'
//                 max='100000'
//                 step='1000'
//                 value={sumInsured}
//                 onChange={(e) => setSumInsured(e.target.value)}
//                 className='w-full max-w-[200px]'
//               />

//               <div className='flex justify-between text-sm text-gray-500 mt-2'>
//                 {sumInsured ? (
//                   <span>${sumInsured} USD</span>
//                 ) : (
//                   <>
//                     <span>$10,000 USD</span>
//                     <span>$75,000 USD</span>
//                   </>
//                 )}
//               </div>
//             </div>

//             {/* Engine Size */}
//             <div className='flex flex-col gap-2'>
//               <label className='text-[14px] font-medium pl-2'>
//                 Engine Size
//               </label>
//               <select
//                 id='engine'
//                 onChange={(e) => setEngineSize(e.target.value)}
//                 className='w-[140px] h-[50px] rounded-[6px] text-[18px] text-blue-700 font-semibold focus:ring-blue-500 focus:border-blue-500 px-4'
//                 // disabled
//                 style={{
//                   appearance: 'none',
//                   backgroundImage: `url(${arrow.src})`,
//                   backgroundPosition: 'right 10px center',
//                   backgroundRepeat: 'no-repeat',
//                   backgroundSize: '26px',
//                 }}>
//                 <option value='3000'>{engineSize}</option>
//                 <option value='3500'>3500</option>
//                 <option value='4000'>4000</option>
//               </select>
//             </div>
//           </div>

//           <div className='w-full flex flex-col md:flex-row gap-4'>
//             {/* Insurance Card */}
//             <div className='h-auto md:h-fit w-full md:w-3/4 bg-white p-2 md:p-6 rounded-lg shadow-md flex justify-between pb-8'>
//               <div className='flex flex-col md:flex-row gap-4 p-2'>
//                 <div className='bg-gradient-to-t from-[#1A45D6] to-white rounded-[13px] p-[1px]'>
//                   <div className='p-3 bg-white z-10 rounded-[14px]'>
//                     <Image
//                       src={fortegeneral}
//                       alt='Forte General insurance'
//                       className='w-[160px] h-[50px]'
//                     />
//                   </div>
//                 </div>
//                 <div className='flex flex-col gap-2 '>
//                   <div>
//                     <p className='text-gray-800 text-[10px] font-semibold'>
//                       SUM INSURED
//                     </p>
//                     <p className='text-[11px] text-[#1A45D6] font-medium'>
//                       ${sumInsured}
//                     </p>
//                   </div>
//                   <div>
//                     <p className='text-gray-800 text-[10px] font-semibold'>
//                       PLAN TYPE:{' '}
//                     </p>
//                     <p className='text-[11px] text-[#1A45D6] font-medium'>
//                       Third Party Liability Only
//                     </p>
//                   </div>
//                 </div>
//               </div>
//               <div className='flex flex-col items-start gap-2'>
//                 <div className='flex flex-row text-nowrap gap-2'>
//                   <p className='text-[10px] text-gray-700'>
//                     Policy Start Date :
//                   </p>
//                   <p className='text-[10px] text-gray-800'>{policyStartDate}</p>
//                 </div>
//                 <button
//                   onClick={handleSubmit}
//                   className='flex items-center justify-between w-[125px] h-[30px] px-4 py-2 bg-[#1A45D6] text-white text-[13px] rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2'>
//                   <span>${duePremium ? duePremium : '290'} USD</span>
//                   <span>&gt;</span>
//                 </button>
//                 <div onClick={showBenifitModal} className=' text-blue-800 cursor-pointer font-semibold text-[11px] hover:underline'>
//                     View Benefits & Breakup
//                   </div>
//                   <Modal open={isModalOpen}
//                 onOk={handleOk}
//                 onCancel={handleCancel}
//                 className='!w-[720px]'
//                 cancelButtonProps={{ style: { display: 'none' } }}
//                 okButtonProps={{ style: { display: 'none' } }}
//                 closable={false}
//             >
//                 <div className="flex justify-end">
//                     <Image src={closeIcon} alt="" className="cursor-pointer w-[22px]" onClick={dontShowModal} />
//                 </div>
//                 <div className="flex justify-between items-center font-[Arboria-Medium] md:flex-nowrap flex-wrap">
//                     <div className={'w-[200px] h-[77px] rounded-r-xl bg-gradient-to-l from-[#13519C] to-transparent p-[1.5px]'}>
//                         <div className={'flex items-center w-full h-full rounded-r-xl bg-white overflow-hidden'}>
//                             <Image alt="" src={insurance} className={'w-11/12'} />
//                         </div>
//                     </div>
//                     <div className="text-[12px] flex flex-col items-center justify-center" >
//                         <div className="text-[#000] font-medium">
//                             Policy Start Date
//                         </div>
//                         <span className="text-[#13519C] inline-block font-medium">
//                             {policyStartDate}
//                         </span>
//                     </div>
//                     <div className="flex flex-col">
//                         <span className="text-[11px] text-[#13519C] font-medium">Pay Now</span>
//                         <button
//                             className="w-[125px] h-10 rounded-xl bg-[#2983D3] text-white text-[16px] flex flex-col items-center justify-center my-1"
//                             onClick={handleSubmit}
//                         >
//                             {/* {duePremium == 0 ? "Loading.." : `${duePremium}$`} */}
//                             {`${duePremium}$`}
//                         </button>
//                         <span className="text-[10px] text-[#3D3D3D]">Premium Inclusive of Taxes</span>
//                     </div>
//                 </div>
//                 <div>
//                     <div className="bg-[#F5F5F6] py-3 px-6 mt-6 w-full rounded-lg font-[Arboria-Medium]">
//                         <div className="flex gap-7">
//                             <button onClick={() => basicDetailsShow()}
//                                 className={`${basicDetails === true ? 'text-[#13519C] bg-[#2983D3]/15 flex justify-center items-center gap-1 text-[11px] w-[130px] h-[34px] rounded-lg font-medium' : 'flex justify-center items-center gap-1 text-[#707070] bg-[#E6E6E6] text-[11px] w-[130px] h-[34px] rounded-lg font-normal'}`}>
//                                 Basic Details
//                             </button>
//                             <button onClick={() => policyDetailsShow()}
//                                 className={`${policyDetails === true ? 'text-[#13519C] bg-[#2983D3]/15 flex justify-center items-center gap-1 text-[11px] w-[130px] h-[34px] rounded-lg font-medium' : 'flex justify-center items-center gap-1 text-[#707070] bg-[#E6E6E6] text-[11px] w-[130px] h-[34px] rounded-lg font-normal'}`}>
//                                 Policy details <Image src={policyInfo} alt="policyInfo" />
//                             </button>
//                         </div>
//                         {/* basic details */}
//                         {basicDetails === true ?
//                             <>
//                                 <div className="bg-white shadow-lg rounded-lg p-6 w-full mt-4">
//                                     <h2 className="text-lg font-semibold mb-4">Basic Covers</h2>
//                                     {activeType.map((item, index) => {
//                                         return (
//                                             <div key={item.Code || index} className="flex justify-between items-center mb-2">
//                                                 <p className="capitalize text-gray-500 text-sm">{item.name}</p>
//                                                 <p className="capitalize font-semibold text-sm">{duePremium ? formatNumber(duePremium) : 0}$</p>
//                                                 {/*<p className="capitalize text-black text-sm">{formatNumber(convertToKHR(duePremium))}៛</p>*/}
//                                             </div>
//                                         );
//                                     })}
//                                     <div className="flex justify-between items-center mb-2">
//                                         <span className="text-sm text-gray-500">Admin fee amount</span>
//                                         <span className="text-sm font-semibold">$1.00</span>
//                                     </div>
//                                     <hr className="my-2"/>
//                                     <div className="flex justify-between items-center mb-2">
//                                         <span className="text-sm font-semibold">Total premium</span>
//                                         <span className="text-sm font-semibold">{duePremium ? formatNumber(duePremium + 1) : 0}$</span>
//                                     </div>
//                                     {/* <div className="text-sm text-gray-500 text-right">
//                                         {formatNumber(convertToKHR(duePremium + 1))}៛
//                                     </div> */}
//                                     <div className="text-sm text-gray-500 text-right">
//                                         {formatNumber(duePremium + 1)}$
//                                     </div>
//                                 </div>
//                             </>
//                             : null}

//                     </div>
//                     {/* static listing */}
//                     {policyDetails === true ?
//                         <>
//                             <div className="w-full mt-6">
//                                 <div className="mb-3 card border p-3 rounded font-[Arboria-Medium]">
//                                     <div className="card-body">
//                                         <div className="card-title text-xl font-medium">Covers on Third Party</div>
//                                         <div className="list-group list-group-flush text-[14px]">
//                                             <div
//                                                 className="w-full border-b-[#00000021] border-b-2 py-2 flex gap-2 items-center">
//                                                 <TiChevronRight className="w-5"/>
//                                                 Death / Bodily injury: USD 10,000.00 for death/total disablement/bodily
//                                                 injury
//                                             </div>
//                                             <div
//                                                 className="w-full border-b-[#00000021] border-b-2 py-2 flex gap-2 items-center">
//                                                 <TiChevronRight className="w-5"/>
//                                                 Property damage: USD 10,000.00 for property damage
//                                             </div>
//                                             <div
//                                                 className="w-full border-b-[#00000021] border-b-2 py-2 flex gap-2 items-center">
//                                                 <TiChevronRight className="w-5"/>
//                                                 Cost of defense: USD 2,000.00 for cost of defense
//                                             </div>
//                                             <div className="w-full border-b-[#00000021] py-2 flex gap-2 items-center">
//                                                 <TiChevronRight className="w-[25px]"/>
//                                                 Annual Aggregate Limit: USD 100,000.00 total aggregate limit for any one
//                                                 accident or series of accident during the policy period
//                                             </div>
//                                         </div>
//                                     </div>
//                                     <div className="card-body">
//                                         <div className="card-title mt-4 text-xl font-medium">Deductible</div>
//                                         <small className="text-gray-400 text-sm mt-2 block">
//                                             Deductible is the amount you must contribute
//                                             to each and every claim.
//                                         </small>
//                                         <div className="list-group list-group-flush text-black mt-1">
//                                             <div className="list-group-item"><span>$50.00</span> each and every claim
//                                                 applicable to third party property damage only.
//                                             </div>
//                                         </div>
//                                     </div>
//                                     <div className="card-body my-5">
//                                         <a className="font-medium text-blue-600 underline dark:text-blue-500 hover:no-underline text-lg"
//                                           //  href={linkPolicyPage}
//                                            href='#'
//                                            target="_blank"
//                                            rel="noreferrer"
//                                         >
//                                             Exclusions
//                                         </a>
//                                     </div>
//                                     <div className="card-body">
//                                         <div className="card-title text-xl font-medium">Learn more
//                                             CLAUSES/WARRANTIES/ENDORSEMENTS
//                                         </div>
//                                         <div className="mb-3 list-group list-group-flush">
//                                             <div className="list-group-item border-b-[#00000021] border-b-2 p-2">
//                                                 Agreed Value Extension Clause
//                                             </div>
//                                             <div className="list-group-item border-b-[#00000021] p-2">
//                                                 Deductible all claims
//                                             </div>
//                                         </div>
//                                     </div>
//                                     <div className="card-body">
//                                         <div className="card-title text-base font-medium">
//                                             Read detail in the attachments below
//                                         </div>
//                                         <div className="mb-3 list-group list-group-flush">
//                                             <div className="list-group-item border-b-[#00000021] p-2 flex justify-between">
//                                                 <span>Policy Wording in English</span>
//                                                 <a
//                                                     className="text-blue-600 underline dark:text-blue-500 hover:text-blue-700 hover:underline text-base"
//                                                     // href={linkPolicyPage}
//                                                     href='#'
//                                                     target="_blank"
//                                                     rel="noreferrer"
//                                                 >
//                                                     Policy Wording
//                                                 </a>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>

//                             <div className="flex items-center flex-col font-[Arboria-Medium]">
//                                 <span className="text-[16px] text-[#000] font-normal">Need Assistance ?</span>
//                                 <span className="mt-2 flex items-center gap-2 text-[12px] text-[#13519C] font-normal">
//                                     <Image src={tele} alt="telephone"/> Request a Call Back
//                                 </span>
//                             </div>
//                         </>
//                         : null}
//                 </div>
//             </Modal>
//                 {/* <Dialog>
//                   <DialogTrigger className=' text-blue-800 font-semibold text-[11px] hover:underline'>
//                     View Benefits & Breakup
//                   </DialogTrigger>
//                   <DialogContent className='bg-white p-6 rounded-lg shadow-lg mw-full max-w-[650px] h-[600px]'>
//                     <DialogHeader>
//                       <DialogTitle>
//                         <div className='flex flex-row justify-between items-center'>
//                           <div className='bg-gradient-to-l from-[#1A45D6] to-white rounded-[13px] p-[1px]'>
//                             <div className='p-5 bg-white z-10 rounded-[14px]'>
//                               <Image
//                                 src={fortegeneral}
//                                 alt='Forte General insurance'
//                                 className='w-[120px] h-[40px]'
//                               />
//                             </div>
//                           </div>
//                           <div className='flex flex-col items-start gap-2'>
//                             <p className='text-[11px] text-[#13519C]'>
//                               Pay Now
//                             </p>
//                             <button
//                               className='flex items-center justify-between w-[125px] h-[35px] px-4 py-2 bg-[#1A45D6] text-white text-[16px] rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2'
//                               style={{
//                                 backgroundImage: `url(${arrowright.src})`,
//                                 backgroundPosition: 'right 10px center',
//                                 backgroundRepeat: 'no-repeat',
//                                 backgroundSize: '16px',
//                               }}>
//                               <span>$ {duePremium ? duePremium : '300'}</span>
//                             </button>
//                             <p className='text-[10px] text-[#8F8F8F]'>
//                               Premium Inclusive of Taxes
//                             </p>
//                           </div>
//                         </div>
//                       </DialogTitle>
//                     </DialogHeader>
//                     <div className='w-full bg-[#F5F5F6] space-y-4'>
//                       <div className='flex justify-between'>
//                         <span>Third Party</span>
//                         <span className='font-semibold'>$12,100.00</span>
//                       </div>
//                       <div className='flex justify-between'>
//                         <span>Admin Fee</span>
//                         <span className='font-semibold'>$65.00</span>
//                       </div>
//                       <div className='flex justify-between'>
//                         <span>Premium Details</span>
//                         <span className='font-semibold'>$49,755.90</span>
//                       </div>
//                       <div className='flex justify-between border-t pt-4'>
//                         <span className='font-bold'>Total Payable</span>
//                         <span className='font-bold'>$52,243.80</span>
//                       </div>
//                     </div>
//                     <div className='mt-6 text-center'>
//                       <button className='bg-blue-500 text-white px-4 py-2 rounded'>
//                         Request a Call Back
//                       </button>
//                     </div>
//                   </DialogContent>
//                 </Dialog> */}
//               </div>
//             </div>
//             {/* Why Rielverse Section */}
//             <div className='bg-gradient-to-b w-full md:w-1/4 from-[#1A45D6] to-white rounded-[10px] p-[1px]'>
//               <div className='p-6 bg-white z-10 rounded-[11px]'>
//                 <h3 className='text-lg text-[#13519C] font-semibold mb-4'>
//                   Why Rielverse?
//                 </h3>
//                 <ul className='space-y-4 text-[12px] font-medium py-2'>
//                   <li className='flex items-center gap-2'>
//                     <div className='flex justify-center w-[25px] h-[25px] bg-[#13519C26] rounded-md'>
//                       <Image src={instant} alt='instant' />
//                     </div>
//                     <p>Instant Policy Insurance</p>
//                   </li>
//                   <li className='flex items-center gap-2'>
//                     <div className='flex justify-center w-[25px] h-[25px] bg-[#13519C26] rounded-md'>
//                       <Image src={claim} alt='claim' />
//                     </div>
//                     <p>24×7 Claim Assistance</p>
//                   </li>
//                   <li className='flex items-center gap-2'>
//                     <div className='flex justify-center w-[25px] h-[25px] bg-[#13519C26] rounded-md'>
//                       <Image src={transparent} alt='transparent' />
//                     </div>
//                     <p>Transparent Comparisons</p>
//                   </li>
//                   <li className='flex items-center gap-2'>
//                     <div className='flex justify-center w-[25px] h-[25px] bg-[#13519C26] rounded-md'>
//                       <Image src={application} alt='application' />
//                     </div>
//                     <p>Application to Issuance</p>
//                   </li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <CarFooter />
//     </div>
//   );
// }
