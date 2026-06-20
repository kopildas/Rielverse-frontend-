// 'use client';

// import React, { useEffect, useRef, useState } from 'react';
// import { Header } from '@/components';
// import Image, { StaticImageData } from 'next/image';
// import searchicon from '../../../public/Icons/Reilverse_Assets/searchicon.svg';

// import righthead from '../../../public/Icons/Reilverse_Assets/bg_right.svg';
// import vectorarrow from '../../../public/Icons/Reilverse_Assets/Vectorarrow.svg';
// import { IoIosArrowForward } from 'react-icons/io';
// import CarFooter from '@/components/footer/CarFooter';
// import { useCarStore, Brand } from '@/store/carStore';
// import { ToastError } from '@/components/ui/custom/toast';
// import { useRouter } from 'next/navigation';
// import { Quotations } from '@/server/quotation';
// import { DatePicker, Modal } from 'antd';

// // importing all the car brand logos.

// import audi from '../../../public/Images/carLogos/audi.webp';
// import baic from '../../../public/Images/carLogos/baic.jpeg';
// import bestune from '../../../public/Images/carLogos/bestune.webp';
// import bmw from '../../../public/Images/carLogos/bmw.png';
// import byd from '../../../public/Images/carLogos/byd.png';
// import cadillac from '../../../public/Images/carLogos/cadillac.webp';
// import changan from '../../../public/Images/carLogos/changan.jpg';
// import chevrolet from '../../../public/Images/carLogos/chevrolet.jpg';
// import dongfeng from '../../../public/Images/carLogos/dongfeng.jpg';
// import ford from '../../../public/Images/carLogos/ford.webp';
// import forthing from '../../../public/Images/carLogos/forthing.webp';
// import gac from '../../../public/Images/carLogos/gac.jpg';
// import gmc from '../../../public/Images/carLogos/gmc.jpg';
// import greatwall from '../../../public/Images/carLogos/greatwall.webp';
// import hawtai from '../../../public/Images/carLogos/hawtai.webp';
// import honda from '../../../public/Images/carLogos/honda.webp';
// import hongqi from '../../../public/Images/carLogos/hongqi.webp';
// import huanghai from '../../../public/Images/carLogos/huanghai.png';
// import hummer from '../../../public/Images/carLogos/hummer.png';
// import hyundai from '../../../public/Images/carLogos/hyundai.webp';
// import isuzu from '../../../public/Images/carLogos/isuzu.jpg';
// import jaguar from '../../../public/Images/carLogos/jaguar.webp';
// import jeep from '../../../public/Images/carLogos/jeep.png';
// import kaiyi from '../../../public/Images/carLogos/kaiyi.jpeg';
// import kia from '../../../public/Images/carLogos/kia.webp';
// import landrover from '../../../public/Images/carLogos/landrover.webp';
// import lexus from '../../../public/Images/carLogos/lexus.jpg';
// import mazda from '../../../public/Images/carLogos/mazda.webp';
// import mg from '../../../public/Images/carLogos/mg.webp';
// import mini from '../../../public/Images/carLogos/mini.jpg';
// import mitsubishi from '../../../public/Images/carLogos/mitsubishi.svg';
// import nissan from '../../../public/Images/carLogos/nissan.png';
// import Peugeot from '../../../public/Images/carLogos/Peugeot.jpg';
// import porsche from '../../../public/Images/carLogos/porshce.webp';
// import soueast from '../../../public/Images/carLogos/soueast.webp';
// import ssangyong from '../../../public/Images/carLogos/ssangyong.webp';
// import suzuki from '../../../public/Images/carLogos/suzuki.jpg';
// import toyota from '../../../public/Images/carLogos/toyota.webp';
// import volkswagen from '../../../public/Images/carLogos/volkswagen.jpg';
// import volvo from '../../../public/Images/carLogos/volvo.webp';
// import zhongxing from '../../../public/Images/carLogos/zhongxing.png';
// import zotye from '../../../public/Images/carLogos/zotye.jpg';
// import subaru from '../../../public/Images/carLogos/subaru.webp';
// import maxus from '../../../public/Images/carLogos/maxus.webp';

// const carBrandLogos = [
//     {
//         brandName: 'BAIC',
//         brandLogoSrc: baic,
//     },
//     {
//         brandName: 'BYD',
//         brandLogoSrc: byd,
//     },
//     {
//         brandName: 'FORD',
//         brandLogoSrc: ford,
//     },
//     {
//         brandName: 'MITSUBISHI ',
//         brandLogoSrc: mitsubishi,
//     },
//     {
//         brandName: 'HONDA',
//         brandLogoSrc: honda,
//     },
//     {
//         brandName: 'LEXUS',
//         brandLogoSrc: lexus,
//     },
//     {
//         brandName: 'HYUNDAI ',
//         brandLogoSrc: hyundai,
//     },
//     {
//         brandName: 'BMW',
//         brandLogoSrc: bmw,
//     },
//     {
//         brandName: 'HUANGHAI',
//         brandLogoSrc: huanghai,
//     },
//     {
//         brandName: 'JEEP',
//         brandLogoSrc: jeep,
//     },
//     {
//         brandName: 'CHANGAN',
//         brandLogoSrc: changan,
//     },
//     {
//         brandName: 'JAGUAR ',
//         brandLogoSrc: jaguar,
//     },
//     {
//         brandName: 'NISSAN',
//         brandLogoSrc: nissan,
//     },
//     {
//         brandName: 'TOYOTA',
//         brandLogoSrc: toyota,
//     },
//     {
//         brandName: 'VOLVO',
//         brandLogoSrc: volvo,
//     },
//     {
//         brandName: 'PEUGEOT',
//         brandLogoSrc: Peugeot,
//     },
//     {
//         brandName: 'Audi',
//         brandLogoSrc: audi,
//     },
//     {
//         brandName: 'SSANGYONG',
//         brandLogoSrc: ssangyong,
//     },
//     {
//         brandName: 'MAZDA',
//         brandLogoSrc: mazda,
//     },
//     {
//         brandName: 'SOUEAST',
//         brandLogoSrc: soueast,
//     },
//     {
//         brandName: 'LAND ROVER',
//         brandLogoSrc: landrover,
//     },
//     {
//         brandName: 'Great Wall',
//         brandLogoSrc: greatwall,
//     },
//     {
//         brandName: 'GAC',
//         brandLogoSrc: gac,
//     },
//     {
//         brandName: 'FORTHING  ',
//         brandLogoSrc: forthing,
//     },
//     {
//         brandName: 'KIA',
//         brandLogoSrc: kia,
//     },
//     {
//         brandName: 'VOLKSWAGEN',
//         brandLogoSrc: volkswagen,
//     },
//     {
//         brandName: ' CHEVROLET',
//         brandLogoSrc: chevrolet,
//     },
//     {
//         brandName: 'MG',
//         brandLogoSrc: mg,
//     },
//     {
//         brandName: 'GMC',
//         brandLogoSrc: gmc,
//     },
//     {
//         brandName: 'KAIYI',
//         brandLogoSrc: kaiyi,
//     },
//     {
//         brandName: 'DONGFENG ',
//         brandLogoSrc: dongfeng,
//     },
//     {
//         brandName: 'SUZUKI',
//         brandLogoSrc: suzuki,
//     },
//     {
//         brandName: 'HAWTAI',
//         brandLogoSrc: hawtai,
//     },
//     {
//         brandName: 'HONGQI',
//         brandLogoSrc: hongqi,
//     },
//     {
//         brandName: 'PORSCHE',
//         brandLogoSrc: porsche,
//     },
//     {
//         brandName: 'ZOTYE',
//         brandLogoSrc: zotye,
//     },
//     {
//         brandName: 'BESTUNE',
//         brandLogoSrc: bestune,
//     },
//     {
//         brandName: 'HUMMER',
//         brandLogoSrc: hummer,
//     },
//     {
//         brandName: 'MINI',
//         brandLogoSrc: mini,
//     },
//     {
//         brandName: 'CADILLAC',
//         brandLogoSrc: cadillac,
//     },
//     {
//         brandName: 'ISUZU',
//         brandLogoSrc: isuzu,
//     },
//     {
//         brandName: 'ZHONGXING',
//         brandLogoSrc: zhongxing,
//     },
//     {
//         brandName: 'SUBARU',
//         brandLogoSrc: subaru,
//     },
//     {
//         brandName: 'MAXUS ',
//         brandLogoSrc: maxus,
//     },
// ];

// // Sum Insured Options array.
// const sumInsuredOptions = [
//     { description: 10000, id: 1 },
//     { description: 11000, id: 2 },
//     { description: 12000, id: 3 },
//     { description: 13000, id: 4 },
//     { description: 14000, id: 5 },
//     { description: 15000, id: 6 },
//     { description: 16000, id: 7 },
//     { description: 17000, id: 8 },
//     { description: 18000, id: 9 },
//     { description: 19000, id: 10 },
//     { description: 20000, id: 11 },
//     { description: 21000, id: 12 },
//     { description: 22000, id: 13 },
//     { description: 23000, id: 14 },
//     { description: 24000, id: 15 },
//     { description: 25000, id: 16 },
//     { description: 26000, id: 17 },
//     { description: 27000, id: 18 },
//     { description: 28000, id: 19 },
//     { description: 29000, id: 20 },
//     { description: 30000, id: 21 },
//     { description: 31000, id: 22 },
//     { description: 32000, id: 23 },
//     { description: 33000, id: 24 },
//     { description: 34000, id: 25 },
//     { description: 35000, id: 26 },
//     { description: 36000, id: 27 },
//     { description: 37000, id: 28 },
//     { description: 38000, id: 29 },
//     { description: 39000, id: 30 },
//     { description: 40000, id: 31 },
//     { description: 41000, id: 32 },
//     { description: 42000, id: 33 },
//     { description: 43000, id: 34 },
//     { description: 44000, id: 35 },
//     { description: 45000, id: 36 },
//     { description: 46000, id: 37 },
//     { description: 47000, id: 38 },
//     { description: 48000, id: 39 },
//     { description: 49000, id: 40 },
//     { description: 50000, id: 41 },
//     { description: 51000, id: 42 },
//     { description: 52000, id: 43 },
//     { description: 53000, id: 44 },
//     { description: 54000, id: 45 },
//     { description: 55000, id: 46 },
//     { description: 56000, id: 47 },
//     { description: 57000, id: 48 },
//     { description: 58000, id: 49 },
//     { description: 59000, id: 50 },
//     { description: 60000, id: 51 },
//     { description: 61000, id: 52 },
//     { description: 62000, id: 53 },
//     { description: 63000, id: 54 },
//     { description: 64000, id: 55 },
//     { description: 65000, id: 56 },
//     { description: 66000, id: 57 },
//     { description: 67000, id: 58 },
//     { description: 68000, id: 59 },
//     { description: 69000, id: 60 },
//     { description: 70000, id: 61 },
//     { description: 71000, id: 62 },
//     { description: 72000, id: 63 },
//     { description: 73000, id: 64 },
//     { description: 74000, id: 65 },
//     { description: 75000, id: 66 },
//     { description: 76000, id: 67 },
//     { description: 77000, id: 68 },
//     { description: 78000, id: 69 },
//     { description: 79000, id: 70 },
//     { description: 80000, id: 71 },
//     { description: 81000, id: 72 },
//     { description: 82000, id: 73 },
//     { description: 83000, id: 74 },
//     { description: 84000, id: 75 },
//     { description: 85000, id: 76 },
//     { description: 86000, id: 77 },
//     { description: 87000, id: 78 },
//     { description: 88000, id: 79 },
//     { description: 89000, id: 80 },
//     { description: 90000, id: 81 },
//     { description: 91000, id: 82 },
//     { description: 92000, id: 83 },
//     { description: 93000, id: 84 },
//     { description: 94000, id: 85 },
//     { description: 95000, id: 86 },
//     { description: 96000, id: 87 },
//     { description: 97000, id: 88 },
//     { description: 98000, id: 89 },
//     { description: 99000, id: 90 },
//     { description: 100000, id: 91 },
// ];

// export default function Page() {
//     const {
//         brands,
//         selectedBrand,
//         carModels,
//         brandSearch,
//         modelSearch,
//         yearManufacture,
//         engineSize,
//         sumInsured,
//         setBrands,
//         setSelectedBrand,
//         setCarModels,
//         setBrandSearch,
//         setModelSearch,
//         setYearManufacture,
//         setEngineSize,
//         setSumInsured,
//         planType,
//         setDuePremium,
//     } = useCarStore();

//     const [selectedOncCarModel, setSelectedOncCarModel] = useState('');
//     const [vehicleData, setVehicleData] = useState<any[]>([]);
//     const [token, setToken] = useState<string | null>(null);
//     const [userEmail, setUserEmail] = useState<string | null>(null);
//     const [isLoadingData, setIsLoadingData] = useState<boolean | null>(false);

//     const router = useRouter();

//     // Createing refs for the sections to scroll into view
//     const carModelsSectionRef = useRef<HTMLDivElement>(null);
//     const detailsSectionRef = useRef<HTMLDivElement>(null);

//     const handleSubmit = async () => {
//         if (sumInsured) {
//             try {
//                 const res = await fetch(
//                     `${process.env.NEXT_PUBLIC_TEST_SERVER}/api/service/quotation?user=${userEmail}`,
//                     {
//                         method: 'POST',
//                         headers: {
//                             'Content-Type': 'application/json',
//                             Authorization: token ? `Bearer ${token}` : '',
//                         },
//                         body: JSON.stringify({
//                             ProductCode: 'VPC001',
//                             ProductVersion: '1.0',
//                             EffectiveDate: '2024-12-09',
//                             ExpiryDate: '2025-12-08',
//                             // EffectiveDate: effectiveDate,
//                             // ExpiryDate: expiryDate,
//                             PlanType: planType,
//                             PolicyLobList: [
//                                 {
//                                     ProductCode: 'VPC001',
//                                     PolicyRiskList: [
//                                         {
//                                             ProductElementCode: 'R00004',
//                                             EngineCapacity:
//                                                 engineSize.toString(),
//                                             SumInsuredOption: sumInsured,
//                                         },
//                                     ],
//                                 },
//                             ],
//                         }),
//                     },
//                 );
//                 const data = await res.json();
//                 if (
//                     data &&
//                     data.data &&
//                     typeof data.data.DuePremium !== 'undefined'
//                 ) {
//                     setDuePremium(data.data.DuePremium);
//                 }
//             } catch (error) {
//                 console.error('Error fetching quotation:', error);
//             }
//             router.push('/car/qoute');
//         }
//     };

//     useEffect(() => {
//         setSumInsured('10000');

//         setToken(localStorage.getItem('token'));
//         setUserEmail(localStorage.getItem('user_email'));
//     }, []);

//     useEffect(() => {
//         async function fetchVehicleData() {
//             try {
//                 setIsLoadingData(true);
//                 const response = await fetch(
//                     `${process.env.NEXT_PUBLIC_TEST_SERVER}/api/service/vpc-vehicle-master?user=${userEmail}`,
//                     {
//                         method: 'POST',
//                         headers: {
//                             'content-type': 'application/json',
//                             Authorization: token ? `Bearer ${token}` : '',
//                         },
//                     },
//                 );

//                 const result = await response.json();

//                 const data = result.data;
//                 setVehicleData(data);

//                 const getLogoForBrand = (make: string) => {
//                     const brand = carBrandLogos.find(
//                         (item) =>
//                             item.brandName.trim().toLowerCase() ===
//                             make.trim().toLowerCase(),
//                     );
//                     return brand ? brand.brandLogoSrc : audi;
//                 };

//                 const brandsMap: { [key: string]: Brand } = {};
//                 data.forEach((item: any) => {
//                     const make = item.Make;
//                     const model = item.Model;

//                     if (!brandsMap[make]) {
//                         brandsMap[make] = {
//                             name: make,
//                             // Default logo, replace when available in the data
//                             logo: getLogoForBrand(make),
//                             models: [model],
//                         };
//                     } else {
//                         if (!brandsMap[make].models.includes(model)) {
//                             brandsMap[make].models.push(model);
//                         }
//                     }
//                     setIsLoadingData(false);
//                 });

//                 const fetchedBrands = Object.values(brandsMap);
//                 setBrands(fetchedBrands);
//             } catch (error: any) {
//                 ToastError(error.message || 'An error occurred');
//             }
//         }

//         if (userEmail && token) {
//             fetchVehicleData();
//         }
//     }, [setBrands, userEmail, token]);

//     // setSumInsured("10000");
//     // Filtering the brands based on the search term
//     const filteredBrands = brands.filter((brand) =>
//         brand.name.toLowerCase().includes(brandSearch.toLowerCase()),
//     );

//     // Filtering car models based on the model search term
//     const filteredCarModels = carModels.filter((model) =>
//         model.toLowerCase().includes(modelSearch.toLowerCase()),
//     );

//     useEffect(() => {
//         if (selectedBrand && carModelsSectionRef.current) {
//             window.scrollTo({
//                 top: carModelsSectionRef.current.offsetTop,
//                 behavior: 'smooth',
//             });
//         }
//     }, [selectedBrand]);

//     // Handle brand click
//     const handleBrandClick = (brand: Brand) => {
//         setSelectedBrand(brand.name);
//         setCarModels(brand.models);
//         setSelectedOncCarModel('');
//         setEngineSize('');
//         setSumInsured('');
//         if (carModelsSectionRef.current) {
//             window.scrollTo({
//                 top: carModelsSectionRef.current.offsetTop,
//                 behavior: 'smooth',
//             });
//         }
//     };

//     const disabledFutureDate = (current: any) => {
//         const today = new Date();
//         return current && current.toDate() > today;
//     };

//     // Handle model click and auto‑select engine capacity if available
//     const handleModelClick = (model: string) => {
//         setModelSearch(model);
//         setSelectedOncCarModel(model);
//         const selectedVehicle = vehicleData.find(
//             (vehicle) => vehicle.Model === model,
//         );
//         if (selectedVehicle && selectedVehicle.EngineCapacity) {
//             setEngineSize(selectedVehicle.EngineCapacity.toString());
//         }
//         if (detailsSectionRef.current) {
//             window.scrollTo({
//                 top: detailsSectionRef.current.offsetTop,
//                 behavior: 'smooth',
//             });
//         }
//     };

//     const renderLoader = () => {
//         const list = [];
//         for (let i = 0; i < 16; i++) {
//             list.push(
//                 <div
//                     key={i}
//                     className={`  cursor-pointer p-[1px] bg-gradient-to-b from-[#DCDCDC] to-transparent rounded-t-xl `}>
//                     <div
//                         className={` duration-300 max-[365px]:w-[120px] flex max-[500px]:w-[140px] w-[170px] h-[120px] flex-col items-center justify-center pt-4  rounded-t-xl`}></div>
//                 </div>,
//             );
//         }
//         return list;
//     };

//     return (
//         <div className='w-full bg-gradient-to-b from-[#98bae3] to-transparent h-60 bg-white'>
//             <Image
//                 className='absolute right-0 top-0'
//                 src={righthead}
//                 alt='righthead'
//             />
//             <Header />
//             <div className='w-full flex justify-center pt-20 md:pt-30 lg:pt-40 px-4 md:px-8 lg:px-16 min-h-screen'>
//                 <div className='w-full max-w-[1300px] flex flex-col z-10'>
//                     <h1 className='text-2xl md:text-3xl font-bold text-gray mb-6 pl-8'>
//                         Car
//                     </h1>
//                     <div className='w-full bg-gradient-to-b from-[#1A45D6] to-white rounded-[10px] p-[1px]'>
//                         <div className='p-[30px] bg-white z-10 rounded-[11px]'>
//                             <h1 className='text-xl md:text-2xl font-medium text-gray-800 mb-2'>
//                                 You are looking for a car insurance for...
//                             </h1>
//                             <p className='text-sm md:text-[15px] text-gray-600 mb-4'>
//                                 Fill the questionnaire to get your personalized
//                                 car insurance quote.
//                             </p>

//                             <div className='mb-6 flex flex-col gap-1 md:gap-2'>
//                                 <label
//                                     htmlFor='car-brand'
//                                     className='text-[15px] md:text-[18px] text-gray-700 font-bold pb-4'>
//                                     Select car brand
//                                 </label>
//                                 <div className='relative'>
//                                     <input
//                                         type='text'
//                                         id='car-brand'
//                                         placeholder='Select car brand'
//                                         value={brandSearch}
//                                         onChange={(e) =>
//                                             setBrandSearch(e.target.value)
//                                         }
//                                         className='w-full max-w-[350px] border border-[#1A45D6] rounded-lg px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500'
//                                     />
//                                     <Image
//                                         src={searchicon}
//                                         alt='searchicon'
//                                         className='w-6 h-6 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500'
//                                     />
//                                 </div>
//                             </div>

//                             <div className='w-full max-'>
//                                 <h2 className='text-[#1A45D6] text-[15px] md:text-[18px] font-bold mb-4'>
//                                     Popular Brands
//                                 </h2>
//                                 <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 md:gap-6 lg:grid-cols-5 lg:gap-8'>
//                                     {isLoadingData
//                                         ? renderLoader()
//                                         : filteredBrands.map((brand) => (
//                                               <div
//                                                   key={brand.name}
//                                                   className={`h-[100px] rounded-[10px] p-[1px] flex items-center justify-center ${
//                                                       selectedBrand ===
//                                                       brand.name
//                                                           ? 'bg-gradient-to-b from-[#96aeff] to-white'
//                                                           : 'bg-gradient-to-b from-[#1A45D6] to-white'
//                                                   }`}>
//                                                   <button
//                                                       onClick={() =>
//                                                           handleBrandClick(
//                                                               brand,
//                                                           )
//                                                       }
//                                                       className={`flex flex-col items-center justify-center w-full h-full p-[1px] rounded-[11px] ${
//                                                           selectedBrand ===
//                                                           brand.name
//                                                               ? 'bg-gradient-to-b from-[#96aeff] to-white'
//                                                               : 'bg-white hover:bg-gradient-to-b hover:from-[#96aeff] hover:to-white'
//                                                       }`}>
//                                                       <Image
//                                                           src={brand.logo}
//                                                           alt={brand.name}
//                                                           className='w-[80px] h-[40px] p-[1px] bg-transparent'
//                                                       />
//                                                       {/* <p className='text-lg font-medium text-gray-800'>
//                                   {brand.name}
//                                 </p> */}
//                                                   </button>
//                                               </div>
//                                           ))}
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Car Models Section */}
//                     {selectedBrand && (
//                         <div
//                             ref={carModelsSectionRef}
//                             className='w-full bg-gradient-to-b from-[#1A45D6] to-white rounded-[10px] p-[1px] mt-16'>
//                             <div className='p-[20px] bg-white z-10 rounded-[11px]'>
//                                 <div className='p-[10px] bg-white z-10 rounded-[11px]'>
//                                     <h1 className='text-lg md:text-xl lg:text-2xl font-medium text-gray-800 mb-2'>
//                                         Select the model of the car
//                                     </h1>
//                                     <p className='text-[10px] md:text-[12px] text-gray-600 mb-4'>
//                                         Need help ?
//                                     </p>
//                                     {/* Select Car Model Section */}
//                                     <div className='mb-6'>
//                                         <div className='relative'>
//                                             <input
//                                                 type='text'
//                                                 id='car-model'
//                                                 placeholder='Select car model'
//                                                 value={modelSearch}
//                                                 onChange={(e) =>
//                                                     setModelSearch(
//                                                         e.target.value,
//                                                     )
//                                                 }
//                                                 className='w-full max-w-[350px] border border-[#1A45D6] rounded-lg px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500'
//                                             />
//                                             <Image
//                                                 src={searchicon}
//                                                 alt='searchicon'
//                                                 className='w-6 h-6 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500'
//                                             />
//                                         </div>
//                                     </div>
//                                     <div className='w-full max-w- grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5'>
//                                         {filteredCarModels.map(
//                                             (model, index) => (
//                                                 <div
//                                                     key={index}
//                                                     onClick={() =>
//                                                         handleModelClick(model)
//                                                     }
//                                                     className='h-fit p-[1px] rounded-lg bg-gradient-to-b from-[rgba(26,69,214,0.6)] to-[#1A45D6]'>
//                                                     <div
//                                                         className={`text-[13px] md:text-[15px] lg:text-[17px] bg-white text-center rounded-lg p-2 cursor-pointer ${
//                                                             selectedOncCarModel ===
//                                                             model
//                                                                 ? 'bg-gradient-to-b from-[#96aeff] to-white'
//                                                                 : 'bg-white hover:bg-gradient-to-b hover:from-[#96aeff] hover:to-white'
//                                                         }`}>
//                                                         {model}
//                                                     </div>
//                                                 </div>
//                                             ),
//                                         )}
//                                     </div>

//                                     {/* Additional form sections */}
//                                     <div
//                                         ref={detailsSectionRef}
//                                         className='min-h-screen bg-white flex flex-col pt-10'>
//                                         <div className='w-full max-w-md space-y-14'>
//                                             {/* Year of Manufacture Dropdown */}
//                                             <div>
//                                                 <label
//                                                     htmlFor='year-manufacture'
//                                                     className='text-lg md:text-xl lg:text-2xl font-medium text-gray-800'>
//                                                     What is year of manufacture?
//                                                 </label>
//                                                 <p className='text-[10px] md:text-[12px] text-gray-600 mt-2 mb-4'>
//                                                     Need help ?
//                                                 </p>
//                                                 <div className='relative'>
//                                                     <DatePicker
//                                                         className={
//                                                             ' max-[500px]:w-[200px] w-[250px] h-[50px] rounded-xl outline-0 border shadow-inner pl-4 border-[#13519C] text-[#13519C] focus:outline-none focus:ring-2 focus:ring-blue-500 text-[15px] md:text-[17px] lg:text-[19px]'
//                                                         }
//                                                         picker='date'
//                                                         format='DD-MM-YYYY'
//                                                         // suffixIcon={<img src={input_logo} alt={'input logo'} className={'w-[24px] h-[18px] object-contain'} />}
//                                                         placeholder='16-06-2005'
//                                                         style={{
//                                                             borderColor:
//                                                                 '#13519C',
//                                                         }}
//                                                         onChange={(value) =>
//                                                             setYearManufacture(
//                                                                 value?.format(
//                                                                     'YYYY-MM-DD',
//                                                                 ),
//                                                             )
//                                                         }
//                                                         // onChange={(value) => handleYearsClick(value)}
//                                                         disabledDate={
//                                                             disabledFutureDate
//                                                         }
//                                                     />
//                                                 </div>
//                                             </div>

//                                             {/* Engine Size Dropdown (Locked after auto‑selection) */}
//                                             <div>
//                                                 <label
//                                                     htmlFor='engine-size'
//                                                     className='text-lg md:text-xl lg:text-2xl font-medium text-gray-800 mb-4'>
//                                                     What is the engine size?
//                                                 </label>
//                                                 <p className='text-[10px] md:text-[12px] text-gray-600 mt-2 mb-4'>
//                                                     Need Help ?
//                                                 </p>
//                                                 <div className='relative'>
//                                                     <select
//                                                         id='engine-size'
//                                                         value={engineSize}
//                                                         onChange={(e) =>
//                                                             setEngineSize(
//                                                                 e.target.value,
//                                                             )
//                                                         }
//                                                         disabled={
//                                                             selectedOncCarModel !==
//                                                             ''
//                                                         }
//                                                         className='text-[15px] md:text-[17px] lg:text-[19px] w-full max-w-[250px] border border-[#1A45D6] rounded-lg px-4 py-2 text-[#13519C] focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none'
//                                                         style={{
//                                                             backgroundImage: `url(${vectorarrow.src})`,
//                                                             backgroundPosition:
//                                                                 'right 10px center',
//                                                             backgroundRepeat:
//                                                                 'no-repeat',
//                                                         }}>
//                                                         <option value='5000'>
//                                                             {engineSize
//                                                                 ? engineSize
//                                                                 : '5000'}
//                                                         </option>
//                                                         <option value='5500'>
//                                                             5500
//                                                         </option>
//                                                         <option value='5800'>
//                                                             5800
//                                                         </option>
//                                                         <option value='6000'>
//                                                             6000
//                                                         </option>
//                                                     </select>
//                                                 </div>
//                                             </div>

//                                             {/* Sum Insured Dropdown */}
//                                             <div>
//                                                 <label
//                                                     htmlFor='sum-insured'
//                                                     className='text-lg md:text-xl lg:text-2xl font-medium text-gray-800 mb-4'>
//                                                     What is the Sum Insured?
//                                                 </label>
//                                                 <p className='text-[10px] md:text-[12px] text-gray-600 mt-2 mb-4'>
//                                                     Need Help ?
//                                                 </p>
//                                                 <div className='relative'>
//                                                     <select
//                                                         id='sum-insured'
//                                                         value={sumInsured}
//                                                         onChange={(e) =>
//                                                             setSumInsured(
//                                                                 e.target.value,
//                                                             )
//                                                         }
//                                                         className='text-[15px] md:text-[17px] lg:text-[19px] w-full max-w-[250px] border border-[#1A45D6] rounded-lg px-4 py-2 text-[#13519C] focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none'
//                                                         style={{
//                                                             backgroundImage: `url(${vectorarrow.src})`,
//                                                             backgroundPosition:
//                                                                 'right 10px center',
//                                                             backgroundRepeat:
//                                                                 'no-repeat',
//                                                         }}>
//                                                         {sumInsuredOptions.map(
//                                                             (option) => (
//                                                                 <option
//                                                                     key={
//                                                                         option.id
//                                                                     }
//                                                                     value={
//                                                                         option.description
//                                                                     }>
//                                                                     {
//                                                                         option.description
//                                                                     }
//                                                                 </option>
//                                                             ),
//                                                         )}
//                                                     </select>
//                                                 </div>
//                                             </div>

//                                             {/* Submit Button */}
//                                             <div
//                                                 className='overflow-hidden w-[180px] h-10 flex pl-7 items-center self-start rounded-xl text-[11px] text-white font-semibold bg-[#2263D5] relative mt-3 cursor-pointer'
//                                                 onClick={handleSubmit}>
//                                                 <span className='font-normal uppercase'>
//                                                     Processed
//                                                 </span>
//                                                 <IoIosArrowForward className='text-[150px] absolute -right-8 opacity-40' />
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     )}
//                 </div>
//             </div>
//             <CarFooter />
//         </div>
//     );
// }
