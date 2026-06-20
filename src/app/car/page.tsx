'use client';

import React, {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react';
import Image, { StaticImageData } from 'next/image';
import searchicon from '../../../public/Icons/Reilverse_Assets/searchicon.svg';
import { Form, FormWrapper } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import righthead from '../../../public/Icons/Reilverse_Assets/bg_right.svg';
import vectorarrow from '../../../public/Icons/Reilverse_Assets/Vectorarrow.svg';
import { IoIosArrowForward, IoIosArrowRoundForward } from 'react-icons/io';
import CarFooter from '@/components/footer/CarFooter';
import { useCarStore, Brand } from '@/store/carStore';
import { ToastError } from '@/components/ui/custom/toast';
import { useRouter } from 'next/navigation';
import { DatePicker, Modal } from 'antd';
import { useForm } from 'react-hook-form';

// importing all the car brand logos.

import audi from '../../../public/Images/carLogos/audi.webp';
import baic from '../../../public/Images/carLogos/baic.jpeg';
import bestune from '../../../public/Images/carLogos/bestune.webp';
import bmw from '../../../public/Images/carLogos/bmw.png';
import byd from '../../../public/Images/carLogos/byd.png';
import cadillac from '../../../public/Images/carLogos/cadillac.webp';
import changan from '../../../public/Images/carLogos/changan.jpg';
import chevrolet from '../../../public/Images/carLogos/chevrolet.jpg';
import dongfeng from '../../../public/Images/carLogos/dongfeng.jpg';
import ford from '../../../public/Images/carLogos/ford.webp';
import forthing from '../../../public/Images/carLogos/forthing.webp';
import gac from '../../../public/Images/carLogos/gac.jpg';
import gmc from '../../../public/Images/carLogos/gmc.jpg';
import greatwall from '../../../public/Images/carLogos/greatwall.webp';
import hawtai from '../../../public/Images/carLogos/hawtai.webp';
import honda from '../../../public/Images/carLogos/honda.webp';
import hongqi from '../../../public/Images/carLogos/hongqi.webp';
import huanghai from '../../../public/Images/carLogos/huanghai.png';
import hummer from '../../../public/Images/carLogos/hummer.png';
import hyundai from '../../../public/Images/carLogos/hyundai.webp';
import isuzu from '../../../public/Images/carLogos/isuzu.jpg';
import jaguar from '../../../public/Images/carLogos/jaguar.webp';
import jeep from '../../../public/Images/carLogos/jeep.png';
import kaiyi from '../../../public/Images/carLogos/kaiyi.jpeg';
import kia from '../../../public/Images/carLogos/kia.webp';
import landrover from '../../../public/Images/carLogos/landrover.webp';
import lexus from '../../../public/Images/carLogos/lexus.jpg';
import mazda from '../../../public/Images/carLogos/mazda.webp';
import mg from '../../../public/Images/carLogos/mg.webp';
import mini from '../../../public/Images/carLogos/mini.jpg';
import mitsubishi from '../../../public/Images/carLogos/mitsubishi.svg';
import nissan from '../../../public/Images/carLogos/nissan.png';
import Peugeot from '../../../public/Images/carLogos/Peugeot.jpg';
import porsche from '../../../public/Images/carLogos/porshce.webp';
import soueast from '../../../public/Images/carLogos/soueast.webp';
import ssangyong from '../../../public/Images/carLogos/ssangyong.webp';
import suzuki from '../../../public/Images/carLogos/suzuki.jpg';
import toyota from '../../../public/Images/carLogos/toyota.webp';
import volkswagen from '../../../public/Images/carLogos/volkswagen.jpg';
import volvo from '../../../public/Images/carLogos/volvo.webp';
import zhongxing from '../../../public/Images/carLogos/zhongxing.png';
import zotye from '../../../public/Images/carLogos/zotye.jpg';
import subaru from '../../../public/Images/carLogos/subaru.webp';
import maxus from '../../../public/Images/carLogos/maxus.webp';
import TheHeader from '@/components/landingPage/the-header';

import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import ALFAROMEO from '../../../public/Images/carLogos/ALFA ROMEO.png';
import MERCEDESBENZ from '../../../public/Images/carLogos/MERCEDES BENZ.jpg';
import OPEL from '../../../public/Images/carLogos/OPEL.png';
import PERODUA from '../../../public/Images/carLogos/PERODUA.png';
import PROTON from '../../../public/Images/carLogos/PROTON.png';
import RENAULT from '../../../public/Images/carLogos/RENAULT.png';
import PROTONRENAULT from '../../../public/Images/carLogos/PROTON.png';
import ROVER from '../../../public/Images/carLogos/ROVER.png';
import SAAB from '../../../public/Images/carLogos/SAAB.png';
import SEAT from '../../../public/Images/carLogos/SEAT.png';
import SKODA from '../../../public/Images/carLogos/SKODA.png';
import WULING from '../../../public/Images/carLogos/WULING.png';
import CHERY from '../../../public/Images/carLogos/CHERY.png';
import CITROEN from '../../../public/Images/carLogos/CITROEN.png';
import PORCHE from '../../../public/Images/carLogos/PORCHE.png';
import INFINITI from '../../../public/Images/carLogos/INFINITI.png';
import DAEWOO from '../../../public/Images/carLogos/DAEWOO.png';
import DAIMLER from '../../../public/Images/carLogos/DAIMLER.png';
import DAIHATSU from '../../../public/Images/carLogos/DAIHATSU.png';
import FIAT from '../../../public/Images/carLogos/FIAT.png';
import ALPINE from '../../../public/Images/carLogos/ALPINE.png';
import GEELY from '../../../public/Images/carLogos/GEELY.png';
import CHRYSLER from '../../../public/Images/carLogos/CHRYSLER.png';
import DODGE from '../../../public/Images/carLogos/DODGE.png';
import CHANA from '../../../public/Images/carLogos/CHANA.png';
import Hafei from '../../../public/Images/carLogos/Hafei.png';
import NAZA from '../../../public/Images/carLogos/NAZA.jpg';
import TESLA from '../../../public/Images/carLogos/TESLA.png';
import MASERATI from '../../../public/Images/carLogos/MASERATI.png';
import { TheSelect } from '@/components/ui/select';
import RielInterceptor from '@/lib/interceptor';
import axios from 'axios';
import dayjs from 'dayjs';
import QuoteButton from '@/components/quotes/QuoteButton';
import ClientToaster from '@/components/ui/ClientToaster';
import { zodResolver } from '@hookform/resolvers/zod';
import { quoteCarFormFields,defaultCarPageFormValues,QuoteCarPageSchema } from '@/features/quote/constants';
import { z } from 'zod';

type QuoteCarPageForm = z.infer<typeof QuoteCarPageSchema>;

const carBrandLogos = [
    {
        brandName: 'HAFEI',
        brandLogoSrc: Hafei,
    },
    {
        brandName: 'GEELY',
        brandLogoSrc: GEELY,
    },
    {
        brandName: 'ALPINE',
        brandLogoSrc: ALPINE,
    },
    {
        brandName: 'RENAULT',
        brandLogoSrc: RENAULT,
    },
    {
        brandName: 'CHRYSLER',
        brandLogoSrc: CHRYSLER,
    },
    {
        brandName: 'DODGE',
        brandLogoSrc: DODGE,
    },
    {
        brandName: 'CHANA',
        brandLogoSrc: CHANA,
    },
    {
        brandName: 'NAZA',
        brandLogoSrc: NAZA,
    },
    {
        brandName: 'MASERATI',
        brandLogoSrc: MASERATI,
    },
    {
        brandName: 'TESLA',
        brandLogoSrc: TESLA,
    },
    {
        brandName: 'DAIMLER',
        brandLogoSrc: DAIMLER,
    },
    {
        brandName: 'DAEWOO',
        brandLogoSrc: DAEWOO,
    },
    {
        brandName: 'FIAT',
        brandLogoSrc: FIAT,
    },
    {
        brandName: 'DAIHATSU',
        brandLogoSrc: DAIHATSU,
    },
    {
        brandName: 'ALFA ROMEO',
        brandLogoSrc: ALFAROMEO,
    },
    {
        brandName: 'PERODUA',
        brandLogoSrc: PERODUA,
    },
    {
        brandName: 'PROTONRENAULT',
        brandLogoSrc: PROTONRENAULT,
    },
    {
        brandName: 'PROTON',
        brandLogoSrc: PROTON,
    },
    {
        brandName: 'ROVER',
        brandLogoSrc: ROVER,
    },
    {
        brandName: 'SAAB',
        brandLogoSrc: SAAB,
    },
    {
        brandName: 'WULING',
        brandLogoSrc: WULING,
    },
    {
        brandName: 'PORCHE',
        brandLogoSrc: PORCHE,
    },
    {
        brandName: 'INFINITI',
        brandLogoSrc: INFINITI,
    },
    {
        brandName: 'CITROEN',
        brandLogoSrc: CITROEN,
    },
    {
        brandName: 'CHERY',
        brandLogoSrc: CHERY,
    },
    {
        brandName: 'SEAT',
        brandLogoSrc: SEAT,
    },
    {
        brandName: 'SKODA',
        brandLogoSrc: SKODA,
    },
    {
        brandName: 'BAIC',
        brandLogoSrc: baic,
    },
    {
        brandName: 'MERCEDES BENZ',
        brandLogoSrc: MERCEDESBENZ,
    },
    {
        brandName: 'OPEL',
        brandLogoSrc: OPEL,
    },
    {
        brandName: 'BYD',
        brandLogoSrc: byd,
    },
    {
        brandName: 'FORD',
        brandLogoSrc: ford,
    },
    {
        brandName: 'MITSUBISHI ',
        brandLogoSrc: mitsubishi,
    },
    {
        brandName: 'HONDA',
        brandLogoSrc: honda,
    },
    {
        brandName: 'LEXUS',
        brandLogoSrc: lexus,
    },
    {
        brandName: 'HYUNDAI ',
        brandLogoSrc: hyundai,
    },
    {
        brandName: 'BMW',
        brandLogoSrc: bmw,
    },
    {
        brandName: 'HUANGHAI',
        brandLogoSrc: huanghai,
    },
    {
        brandName: 'JEEP',
        brandLogoSrc: jeep,
    },
    {
        brandName: 'CHANGAN',
        brandLogoSrc: changan,
    },
    {
        brandName: 'JAGUAR ',
        brandLogoSrc: jaguar,
    },
    {
        brandName: 'NISSAN',
        brandLogoSrc: nissan,
    },
    {
        brandName: 'TOYOTA',
        brandLogoSrc: toyota,
    },
    {
        brandName: 'VOLVO',
        brandLogoSrc: volvo,
    },
    {
        brandName: 'PEUGEOT',
        brandLogoSrc: Peugeot,
    },
    {
        brandName: 'Audi',
        brandLogoSrc: audi,
    },
    {
        brandName: 'SSANGYONG',
        brandLogoSrc: ssangyong,
    },
    {
        brandName: 'MAZDA',
        brandLogoSrc: mazda,
    },
    {
        brandName: 'SOUEAST',
        brandLogoSrc: soueast,
    },
    {
        brandName: 'LAND ROVER',
        brandLogoSrc: landrover,
    },
    {
        brandName: 'Great Wall',
        brandLogoSrc: greatwall,
    },
    {
        brandName: 'GAC',
        brandLogoSrc: gac,
    },
    {
        brandName: 'FORTHING  ',
        brandLogoSrc: forthing,
    },
    {
        brandName: 'KIA',
        brandLogoSrc: kia,
    },
    {
        brandName: 'VOLKSWAGEN',
        brandLogoSrc: volkswagen,
    },
    {
        brandName: ' CHEVROLET',
        brandLogoSrc: chevrolet,
    },
    {
        brandName: 'MG',
        brandLogoSrc: mg,
    },
    {
        brandName: 'GMC',
        brandLogoSrc: gmc,
    },
    {
        brandName: 'KAIYI',
        brandLogoSrc: kaiyi,
    },
    {
        brandName: 'DONGFENG ',
        brandLogoSrc: dongfeng,
    },
    {
        brandName: 'SUZUKI',
        brandLogoSrc: suzuki,
    },
    {
        brandName: 'HAWTAI',
        brandLogoSrc: hawtai,
    },
    {
        brandName: 'HONGQI',
        brandLogoSrc: hongqi,
    },
    {
        brandName: 'PORSCHE',
        brandLogoSrc: porsche,
    },
    {
        brandName: 'ZOTYE',
        brandLogoSrc: zotye,
    },
    {
        brandName: 'BESTUNE',
        brandLogoSrc: bestune,
    },
    {
        brandName: 'HUMMER',
        brandLogoSrc: hummer,
    },
    {
        brandName: 'MINI',
        brandLogoSrc: mini,
    },
    {
        brandName: 'CADILLAC',
        brandLogoSrc: cadillac,
    },
    {
        brandName: 'ISUZU',
        brandLogoSrc: isuzu,
    },
    {
        brandName: 'ZHONGXING',
        brandLogoSrc: zhongxing,
    },
    {
        brandName: 'SUBARU',
        brandLogoSrc: subaru,
    },
    {
        brandName: 'MAXUS ',
        brandLogoSrc: maxus,
    },
];

// Sum Insured Options array.
const sumInsuredOptions = Array.from({ length: 91 }).map((_, index) => ({
    label: '$' + (10000 + 1000 * index).toLocaleString(),
    value: (index + 1).toString(),
}));

const renderLoader = () => {
    return Array.from({ length: 16 }).map((_, index) => (
        <Skeleton
            key={index}
            className='sm:min-w-[114px] min-h-[78px] rounded-none rounded-t-xl bg-gray-100'
        />
    ));
};

const engineSizes = ['5000', '5500', '5800', '6000'].map((size) => ({
    label: size,
    value: size,
}));

export default function Page() {
    const {
        brands,
        selectedBrand,
        carModels,
        brandSearch,
        modelSearch,
        yearManufacture,
        engineSize,
        sumInsured,
        setBrands,
        setSelectedBrand,
        setCarModels,
        setBrandSearch,
        setModelSearch,
        setYearManufacture,
        setEngineSize,
        setSumInsured,
        planType,
        setDuePremium,
        duePremium,
        setSelectedCarModel,
        selectedCarModel,
        stored_quote_step_id,
        setStored_quote_step_id,
    } = useCarStore();

    const [modelsToShow, setModelsToShow] = useState(8); // Show 8 models initially
    const [selectedOncCarModel, setSelectedOncCarModel] = useState('');
    const [vehicleData, setVehicleData] = useState<any[]>([]);
    const [token, setToken] = useState<string | null>(null);
    const [userEmail, setUserEmail] = useState<string | null>(null);
    const [isLoadingData, setIsLoadingData] = useState({
        vehicleData: false,
        submitting: false,
    });

    const router = useRouter();

    // Createing refs for the sections to scroll into view
    const carModelsSectionRef = useRef<HTMLDivElement>(null);
    const detailsSectionRef = useRef<HTMLDivElement>(null);

    // console.log("sumInsured from car page "+sumInsured)
    // console.log("yearManufacture from car page "+yearManufacture)
    // console.log("duePremium from car page "+duePremium)
    // console.log("selectedCarModel from car page hola "+selectedCarModel)



    const form = useForm<QuoteCarPageForm>({
        defaultValues: defaultCarPageFormValues,
        resolver: zodResolver(QuoteCarPageSchema),
      });


    let { control, watch, reset, getValues } = form;

    const handleSubmit = async () => {
        if (isLoadingData.submitting) return;

        const formValues = getValues();

        if (!selectedBrand) {
            return ToastError('Please select a car brand.');
        }
        if (!selectedCarModel) {
            return ToastError('Please select a car model.');
        }
        
        if (!yearManufacture) {
            return ToastError('Please select year of manufacture');
        }
        if (!engineSize) {
            return ToastError('Please select an engine size.');
        }
        if (!sumInsured) {
            return ToastError('Please select Sum Insured');
        }
        if (!formValues.fullName) {
            return ToastError('Please give your full name');
        }
        if (!formValues.mobile) {
            return ToastError('Please give your mobile number');
        }

        setIsLoadingData((prev) => ({ ...prev, submitting: true }));

        const controller = new AbortController();
        const payload = {
            ProductCode: 'VPC001',
            ProductVersion: '1.0',
            // EffectiveDate: effectiveDate,
            // ExpiryDate: getExpiryDate(effectiveDate ?? ''),
            PlanType: planType,
            PolicyCustomerList: [
                {
                    ProposerName: formValues.fullName,
                    IsInsured: 'Y',
                    IsPolicyHolder: 'Y',
                    IsOrgParty: 'Y',
                    Mobile: formValues.mobile,
                    // Email: formValues.email,
                    // Address: formValues.address,
                    // Occupation: formValues.occupation,
                    // Phone: formValues.mobile,
                },
            ],
            PolicyLobList: [
                {
                    ProductCode: 'VPC001',
                    PolicyRiskList: [
                        {
                            ProductElementCode: 'R00004',
                            EngineNo: engineSize,
                            Make: selectedBrand!,
                            Model: selectedCarModel!,
                            ManufactureDate:
                                dayjs(yearManufacture).format('YYYY-MM-DD'),
                            // ChassisNo: formValues.chassisNo,
                            // RegistrationNo: formValues.registrationNo,
                            EngineCapacity: engineSize,

                            SumInsuredOption: sumInsured,
                            // DriverExperience: formValues.yearsDriving,
                            PrevInsuranceList: [
                                {
                                    // IsCurrentPolicyAvailable:
                                    //   selectedCurrentPolicy === 'Yes' ? 'Y' : 'N',
                                    PreviousPolicyInsuranceCompany: 'DIGIT',
                                    PrevPolicyExpiryDate: '2021-09-08',
                                    PrevPolicyNCB: '20',
                                },
                            ],
                        },
                    ],
                },
            ],
        };

        try {
            if (stored_quote_step_id) {
                const { data: apiResp } = await RielInterceptor.post<{
                    result: any;
                    message?: string;
                }>(
                    `/api/service/step-upload?user=${userEmail}`,
                    {
                        id: stored_quote_step_id,
                        step: '1',
                        data: payload,
                    },
                    {
                        //   params: { user: localStorage.getItem('user_email') },
                        signal: controller.signal,
                    },
                );
            } else {
                const { data: apiResp } = await RielInterceptor.post<{
                    result: any;
                    message?: string;
                }>(
                    `/api/service/step-upload?user=${userEmail}`,
                    {
                        step: '1',
                        data: payload,
                    },
                    {
                        //   params: { user: localStorage.getItem('user_email') },
                        signal: controller.signal,
                    },
                );
                setStored_quote_step_id(apiResp.result._id);
                //   localStorage.setItem('quote_step_id', apiResp.result._id);
                document.cookie = `quote_step_id=${apiResp.result._id}; path=/;`;
            }

            //   console.log("apiResp.result ",apiResp.result)
        } catch (error) {
            console.error('Error submitting proposal:', error);
        }

        try {
            const { data: quoteData } = await RielInterceptor.post<{
                DuePremium: number;
                [key: string]: any;
            }>(
                `/api/service/quotation?user=${userEmail}`,
                {
                    ProductCode: 'VPC001',
                    ProductVersion: '1.0',
                    EffectiveDate: '2024-12-09',
                    ExpiryDate: '2025-12-08',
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
                    //   params: { user: localStorage.getItem('user_email') },
                    signal: controller.signal,
                },
            );

            if (typeof quoteData.data.DuePremium !== 'undefined') {
                const premiumAsString = quoteData.data.DuePremium.toString();
                setDuePremium(premiumAsString);
                router.push('/car/qoute');
            } else {
                ToastError('Invalid response from quotation API');
            }
        } catch (err: any) {
            if (axios.isCancel(err) || err.name === 'CanceledError') {
                console.error('Request canceled');
            } else {
                console.error('Error fetching quotation:', err);
                ToastError(
                    err.response?.data?.message ||
                        err.message ||
                        'An error occurred',
                );
            }
        } finally {
            setIsLoadingData((prev) => ({ ...prev, submitting: false }));
            // Ensure no dangling requests
            controller.abort();
        }
    };

    useEffect(() => {
        // Function to replace the SVG inside the ant-picker-suffix
        const replaceSvg = () => {
            // Select the container that holds the SVG
            const svgContainer = document.querySelector(
                '.ant-picker-suffix .anticon-calendar',
            );

            // Check if the element exists before attempting to replace its content
            if (svgContainer) {
                // Replace the existing SVG with your custom SVG
                svgContainer.innerHTML = `
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 2V4M6 2V4" stroke="#1E96FC" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M11.9955 13H12.0045M11.9955 17H12.0045M15.991 13H16M8 13H8.00897M8 17H8.00897" stroke="#1E96FC" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M3.5 8H20.5" stroke="#1E96FC" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M2.5 12.2432C2.5 7.88594 2.5 5.70728 3.75212 4.35364C5.00424 3 7.01949 3 11.05 3H12.95C16.9805 3 18.9958 3 20.2479 4.35364C21.5 5.70728 21.5 7.88594 21.5 12.2432V12.7568C21.5 17.1141 21.5 19.2927 20.2479 20.6464C18.9958 22 16.9805 22 12.95 22H11.05C7.01949 22 5.00424 22 3.75212 20.6464C2.5 19.2927 2.5 17.1141 2.5 12.7568V12.2432Z" stroke="#1E96FC" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M3 8H21" stroke="#1E96FC" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            `;
            }
        };

        // Delay the SVG replacement until after the page has fully loaded
        const handleWindowLoad = () => {
            replaceSvg(); // Replace SVG on window load
        };

        // Run the replacement as soon as the component mounts
        replaceSvg();

        // Add event listener for window load
        window.addEventListener('load', handleWindowLoad);

        // Cleanup event listener on component unmount
        return () => {
            window.removeEventListener('load', handleWindowLoad);
        };
    }, [selectedBrand]);

    useEffect(() => {
        setSumInsured('10000');

        setToken(localStorage.getItem('token'));
        setUserEmail(localStorage.getItem('user_email'));
        setYearManufacture('');
    }, []);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchVehicleData() {
            try {
                // show loading spinner
                setIsLoadingData((prev) => ({ ...prev, vehicleData: true }));

                const { data: result } = await RielInterceptor.post<{
                    data: any[];
                }>(
                    '/api/service/vpc-vehicle-master',
                    {}, // empty POST body
                    {
                        params: { user: localStorage.getItem('user_email') },
                        signal: controller.signal,
                    },
                );

                // unwrap payload
                const data = result.data;
                // console.log('vh data', JSON.stringify(data, null, 2));

                const getLogoForBrand = (make: string) => {
                    const brand = carBrandLogos.find(
                        (item) =>
                            item.brandName.trim().toLowerCase() ===
                            make.trim().toLowerCase(),
                    );
                    if (!brand) {
                        // console.log('make from logo ' + make);
                    }
                    return brand ? brand.brandLogoSrc : audi;
                };

                // map brands/models
                const brandsMap: Record<string, Brand> = {};
                data.forEach((item) => {
                    const make = item.Make,
                        model = item.Model;
                    if (!brandsMap[make]) {
                        brandsMap[make] = {
                            name: make,
                            logo: getLogoForBrand(make),
                            models: [model],
                        };
                    } else if (!brandsMap[make].models.includes(model)) {
                        brandsMap[make].models.push(model);
                    }
                });


                // console.log('brandSMap ', brandsMap);

                setVehicleData(data);
                setBrands(Object.values(brandsMap));
            } catch (err: any) {
                if (axios.isCancel(err) || err.name === 'CanceledError') {
                    console.error('Request canceled on cleanup');
                } else {
                    ToastError(
                        err.response?.data?.message ||
                            err.message ||
                            'An error occurred',
                    );
                }
            } finally {
                setIsLoadingData((prev) => ({ ...prev, vehicleData: false }));
            }
        }

        if (userEmail && token) {
            fetchVehicleData();
        }

        return () => {
            controller.abort(); // abort pending request on unmount :contentReference[oaicite:5]{index=5}
        };
    }, [setBrands, userEmail, token]);

    const filteredBrands = brands.filter((brand) =>
        brand.name.toLowerCase().includes(brandSearch.toLowerCase()),
    );

    const filteredCarModels = carModels.filter((model) =>
        model.toLowerCase().includes(modelSearch.toLowerCase()),
    );

    useEffect(() => {
        if (selectedBrand && carModelsSectionRef.current) {
            carModelsSectionRef.current.scrollIntoView({
                behavior: 'smooth',
            });
        }
    }, [selectedBrand]);

    const handleBrandClick = (brand: Brand) => {
        setModelsToShow(8)
        setSelectedBrand(brand.name);
        setCarModels(brand.models);
        setSelectedOncCarModel('');
        setEngineSize('');
        setSumInsured('');
        setSelectedCarModel(null);
        setYearManufacture(null);
        if (carModelsSectionRef.current) {
            carModelsSectionRef.current.scrollIntoView({
                behavior: 'smooth',
            });
        }
    };

    // console.log('selectedCarModel ', selectedCarModel);
    // console.log('selectedBrand ', selectedBrand);

    const disabledFutureDate = (current: any) => {
        const today = new Date();
        return current && current.toDate() > today;
    };

    // Handle model click and auto‑select engine capacity if available
    const handleModelClick = (model: string) => {
        // setSumInsured('');
        // setYearManufacture('');
        setSelectedCarModel(model);
        setSelectedOncCarModel(model);
        const selectedVehicle = vehicleData.find(
            (vehicle) => vehicle.Model === model,
        );

        // console.log("selectedVehicle.EngineCapacity "+selectedVehicle.EngineCapacity)

        if (selectedVehicle && selectedVehicle.EngineCapacity) {
            setEngineSize(selectedVehicle.EngineCapacity?.toString());
        } else {
            // console.log("selected sumInsured "+sumInsured)
            setEngineSize('1781');
        }
        if (detailsSectionRef.current) {
            detailsSectionRef.current.scrollIntoView({
                behavior: 'smooth',
            });
        }
    };

    const engineSizesOptions = useCallback((arg: string) => {
        const isAvailable = engineSizes.some(({ value }) => value === arg);

        if (isAvailable || !arg) {
            return engineSizes;
        } else {
            return [
                { label: arg.toString(), value: arg.toString() },
                ...engineSizes,
            ];
        }
    }, []);

    const step: number = 1;
    
    

    function getCookie(name: string): string | undefined {
        const match = document.cookie
            .split('; ')
            .find((c) => c.startsWith(name + '='));
        if (!match) return undefined;
        return decodeURIComponent(match.split('=')[1]);
    }
    const invitedproposal_ = getCookie('invitedproposal');
            // const quote_step_id = getCookie('quote_step_id');
    if (invitedproposal_) {
        document.cookie ="invitedproposal=; Path=/; Max-Age=0; SameSite=Lax";
    }
    return (
        <div className='w-full bg-transparent relative font-arboria'>
            <div className='absolute w-full top-0 right-0 h-[553px] flex justify-end bg-[linear-gradient(180deg,_rgba(19,_81,_156,_0.3)_0%,_rgba(116,_181,_255,_0)_100%)]'>
                <Image src={righthead} alt='righthead' />
            </div>
            <TheHeader />
            <div className='w-full flex justify-center pt-4 md:pt-8 lg:pt-8 min-h-screen'>
                <div className='w-full max-w-[1174px] px-4 sm:px-5 md:px-8 min-[1200px]:px-0 mx-auto flex flex-col z-10'>
                    <h1 className='text-2xl md:text-[2.125rem] font-medium text-primary mb-3 leading-none'>
                        Motor Insurance
                    </h1>
                    <QuoteButton stepFromProps={step} />

                    <div className='relative z-[1] flex justify-center items-center w-full rounded-[15px] p-[0.7px] before:absolute before:z-[-1] before:rounded-[15px] before:bg-[linear-gradient(180deg,_#1E96FC_0%,_rgba(19,_81,_156,_0)_100%)] before:size-[calc(100%+1px)]'>
                        <div className='py-[21px] flex-1 px-4 md:px-8 bg-white z-10 rounded-[14.5px]'>
                            <h2 className='text-lg md:text-2xl font-medium !leading-none text-heading my-2'>
                                You are looking for a car insurance for...
                            </h2>
                            <p className='text-sm md:text-[15px] text-black mb-4 leading-none'>
                                Fill the questionnaire to get your personalized
                                car insurance quote.
                            </p>

                            <div className='mb-6 flex flex-col gap-1 md:gap-2'>
                                <label
                                    htmlFor='car-brand'
                                    className='text-[15px] md:text-[18px] text-black font-bold pb-4 leading-none'>
                                    Select car brand
                                </label>
                                <div className='relative'>
                                    <Input
                                        value={brandSearch}
                                        className='h-11 w-full max-w-[344px] rounded-[10px] pl-8 placeholder:text-[#1A45D659]'
                                        placeholder='Select car brand'
                                        onChange={(e) =>
                                            setBrandSearch(e.target.value)
                                        }
                                    />
                                    <Image
                                        src={searchicon}
                                        alt='search'
                                        className=' size-[15.47px] absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500'
                                    />
                                </div>
                            </div>

                            <div className='w-full max-'>
                                <h2 className='text-primary text-[15px] md:text-lg font-medium leading-none mb-4'>
                                    Popular Brands
                                </h2>
                                <div className='grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:gap-5 md:gap-6 lg:gap-11 max-w-[922px]'>
                                    {isLoadingData.vehicleData
                                        ? renderLoader()
                                        : filteredBrands.map((brand) => (
                                              <button
                                                  type='button'
                                                  key={brand.name}
                                                  className='relative group sm:min-w-[114px] sm:max-w-[114px] min-h-[78px] z-[1] rounded-t-[10px] flex items-center justify-center before:absolute before:z-[-1] before:bg-[linear-gradient(180deg,_rgba(30,_150,_252,_0.25)_0%,_rgba(255,_255,_255,_0)_100%)] before:size-[calc(100%+2px)] before:rounded-t-[10px]'>
                                                  <span
                                                      className={cn(
                                                          'flex flex-col items-center bg-[#ffffff] justify-center w-full h-full p-[1px] rounded-[9.5px] group-hover:bg-[linear-gradient(180deg,_rgba(30,_150,_252,_0.25)_0%,_rgba(255,_255,_255,_0)_100%)]',
                                                          selectedBrand ===
                                                              brand.name
                                                              ? 'bg-[linear-gradient(180deg,_rgba(30,_150,_252,_0.25)_0%,_rgba(255,_255,_255,_0)_100%)]'
                                                              : undefined,
                                                      )}
                                                      onClick={() =>
                                                          handleBrandClick(
                                                              brand,
                                                          )
                                                      }>
                                                      {brand.logo ? (
                                                          <Image
                                                              src={brand.logo}
                                                              alt={brand.name}
                                                              className='w-[52px] object-contain p-[1px]'
                                                          />
                                                      ) : (
                                                          <p className='text-xs truncate font-bold text-gray-800'>
                                                              {brand.name}
                                                          </p>
                                                      )}
                                                  </span>
                                              </button>
                                          ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Car Models Section */}
                    {selectedBrand && (
                        <div
                            ref={carModelsSectionRef}
                            className='relative z-[1] flex justify-center w-full rounded-[15px] p-[0.7px] mt-16 before:absolute before:z-[-1] before:rounded-[15px] before:bg-[linear-gradient(180deg,_#1E96FC_0%,_rgba(19,_81,_156,_0)_100%)] before:w-[calc(100%+1px)] before:-top-[1px] before:h-[337px]'>
                            <div className='py-[21px] flex-1 px-4 md:px-8 bg-white z-10 rounded-[14.5px]'>
                                <div className='bg-white z-10 rounded-[11px]'>
                                    <h1 className='text-lg lg:text-[1.625rem] font-medium leading-none text-heading mb-[5px]'>
                                        Select the model of the car
                                    </h1>
                                    <p className='text-xs md:text-sm text-black mb-5'>
                                        Need help ?
                                    </p>
                                    {/* Select Car Model Section */}

                                    <div className='relative mb-8'>
                                        <Input
                                            value={modelSearch}
                                            className='h-11 w-full max-w-[344px] rounded-[10px] pl-8 placeholder:text-[#1A45D659]'
                                            placeholder='Select car model'
                                            onChange={(e) =>
                                                setModelSearch(e.target.value)
                                            }
                                        />
                                        <Image
                                            src={searchicon}
                                            alt='search'
                                            className=' size-[15.47px] absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500'
                                        />
                                    </div>
                                    {/* </div> */}
                                    <div className='w-full max-w- flex flex-wrap gap-4 md:gap-6 lg:grid-cols-11 items-center justify-center'>
                                       <div className='w-full max-w- flex flex-wrap gap-4 md:gap-6 lg:grid-cols-11 '>
                                       {filteredCarModels
                                            .slice(0, modelsToShow)
                                            .map((model, index) => (
                                                <button
                                                    type='button'
                                                    key={model + index}
                                                    className='relative z-[1] flex items-center justify-center rounded-lg before:absolute before:z-[-1] before:rounded-lg before:bg-[linear-gradient(180deg,_rgba(30,_150,_252,_0.45)_0%,_#1E96FC_100%)] before:size-[calc(100%+2px)]'
                                                    onClick={() =>
                                                        handleModelClick(model)
                                                    }>
                                                    <p className={cn(
                                                            'flex-1 leading-none flex items-center justify-center text-xs font-medium min-h-[38px] px-[18px] text-center rounded-[7.3px] cursor-pointer',
                                                            selectedOncCarModel ===
                                                                model
                                                                ? 'big-[linear-gradient(180deg,_rgba(30,_150,_252,_0.45)_0%,_#1E96FC_100%)] text-white'
                                                                : 'bg-white text-[#13519C]',
                                                        )}>{model}</p>
                                                </button>
                                            ))}
                                       </div>
                                        {modelsToShow <
                                            9 && (
                                            <button
                                                type='button'
                                                className='relative z-[1] flex items-center justify-center rounded-lg before:absolute before:z-[-1] before:rounded-lg before:bg-[linear-gradient(180deg,_rgba(30,_150,_252,_0.45)_0%,_#1E96FC_100%)] before:size-[calc(100%+2px)] text-white'
                                                onClick={() =>
                                                    setModelsToShow(
                                                        modelsToShow + (filteredCarModels.length-8),
                                                    )
                                                } // Show 8 more models
                                            >
                                               <p className={cn(
                                                            'flex-1 leading-none flex items-center justify-center text-xs font-medium min-h-[38px] px-[18px] text-center rounded-[7.3px] cursor-pointer'
                                                            
                                                        )}>
                                                 Load More
                                                </p>
                                            </button>
                                        )}
                                    </div>

                                    {/* Additional form sections */}
                                    <div
                                        ref={detailsSectionRef}
                                        className='bg-white flex flex-col pt-10'>
                                        <div className='w-full max-w-md space-y-6 lg:space-y-14'>
                                            {/* Year of Manufacture Dropdown */}
                                            <div>
                                                <label
                                                    htmlFor='year-manufacture'
                                                    className='text-lg md:text-xl lg:text-2xl font-medium text-heading leading-none'>
                                                    What is year of manufacture?
                                                </label>
                                                <p className='text-[10px] md:text-xs text-black leading-none mb-4'>
                                                    Need help ?
                                                </p>
                                                <DatePicker
                                                    className={
                                                        'w-full md:w-[250px] font-medium h-[50px] rounded-[10px] outline-0 border shadow-inner pl-4 border-primary text-primary focus:outline-none focus:ring-2 focus:ring-primary text-[15px] md:text-[17px] lg:text-[19px] !Arboria_font'
                                                    }
                                                    picker='date'
                                                    format='DD-MM-YYYY'
                                                    value={
                                                        yearManufacture
                                                            ? dayjs(
                                                                  yearManufacture,
                                                              )
                                                            : null
                                                    }
                                                    style={{
                                                        borderColor: '#1e96fc',
                                                        fontSize: '18px',
                                                    }}
                                                    onChange={(value) => {
                                                        setYearManufacture(
                                                            value?.format(
                                                                'YYYY-MM-DD',
                                                            ),
                                                        );
                                                    }}
                                                    disabledDate={
                                                        disabledFutureDate
                                                    }
                                                />
                                            </div>

                                            {/* Engine Size Dropdown (Locked after auto‑selection) */}
                                            <div>
                                                <label
                                                    htmlFor='engine-size'
                                                    className='text-lg md:text-xl lg:text-2xl font-medium text-heading leading-none'>
                                                    What is the engine size?
                                                </label>
                                                <p className='text-[10px] md:text-[12px] text-gray-600 mb-4'>
                                                    Need Help ?
                                                </p>
                                                <div className='relative'>
                                                    <TheSelect
                                                        value={
                                                            engineSize ??
                                                            undefined
                                                        }
                                                        options={engineSizesOptions(
                                                            engineSize ?? '',
                                                        )}
                                                        disabled={
                                                            selectedOncCarModel !==
                                                            ''
                                                        }
                                                        triggerClassName='text-base w-full md:w-[250px] font-medium border border-primary rounded-[10px] px-4 h-[50px] text-primary focus:outline-none focus:ring-2 focus:ring-primary appearance-none'
                                                        onValueChange={(arg) =>
                                                            setEngineSize(arg)
                                                        }
                                                    />
                                                </div>
                                            </div>

                                            {/* Sum Insured Dropdown */}
                                            <div>
                                                <label
                                                    htmlFor='sum-insured'
                                                    className='text-lg md:text-xl lg:text-2xl font-medium text-heading leading-none'>
                                                    What is the Sum Insured?
                                                </label>
                                                <p className='text-[10px] md:text-[12px] text-black mb-4'>
                                                    Need Help ?
                                                </p>
                                                <div className='relative'>
                                                    <TheSelect
                                                        value={
                                                            sumInsured ??
                                                            undefined
                                                        }
                                                        options={
                                                            sumInsuredOptions
                                                        }
                                                        triggerClassName='text-base w-full md:w-[250px] border border-primary rounded-lg px-4 h-[50px] font-medium text-primary focus:outline-none focus:ring-2 focus:ring-primary appearance-none'
                                                        onValueChange={(arg) =>
                                                            setSumInsured(arg)
                                                        }
                                                    />
                                                </div>
                                            </div>

                                            <Form {...form}>
                            <form
                                id='confirm-quote'
                                className='flex flex-col gap-y-7 gap-x-7 lg:gap-x-24 max-w-[626px]'
                                onSubmit={handleSubmit}>
                                {quoteCarFormFields.map((formField) => (
                                <FormWrapper
                                    key={formField.model}
                                    form={form}
                                    name={formField.model}
                                    formItemClass={formField.className}
                                    label={
                                    <>
                                        <span className='block leading-none text-sm md:text-base font-medium text-black'>
                                        {formField.label}
                                        </span>
                                        <span className='block leading-none font-normal text-[10px] text-black'>
                                        Need Help ?
                                        </span>
                                    </>
                                    }
                                    render={({ field }) => {
                                    const isMobile = formField.model === 'mobile';

                                    // helpers
                                    const onlyDigits = (s: string) => s.replace(/\D/g, '');

                                    return (
                                        <Input
                                        {...field}
                                        type={formField.type}                // 'tel'
                                        inputMode={isMobile ? 'numeric' : undefined}
                                        pattern={isMobile ? '\\d*' : undefined}
                                        autoComplete={isMobile ? 'tel' : undefined}
                                        enterKeyHint={isMobile ? 'next' : undefined}
                                        
                                        onChange={(e) => {
                                            const v = isMobile ? onlyDigits(e.target.value) : e.target.value;
                                            field.onChange(v);
                                        }}
                                        onPaste={(e) => {
                                            if (!isMobile) return;
                                            e.preventDefault();
                                            const text = (e.clipboardData.getData('text') || '').trim();
                                            const digits = onlyDigits(text);
                                            field.onChange(digits);
                                        }}
                                        onKeyDown={(e) => {
                                            if (!isMobile) return;
                                            // allow control keys
                                            const allowed = [
                                            'Backspace','Delete','ArrowLeft','ArrowRight','Home','End','Tab'
                                            ];
                                            if (allowed.includes(e.key)) return;

                                            // allow digits only
                                            if (!/^\d$/.test(e.key)) {
                                            e.preventDefault();
                                            }
                                        }}
                                        className="text-base w-full md:w-[250px] font-medium border border-primary rounded-[10px] px-4 h-[50px] text-primary focus:outline-none focus:ring-2 focus:ring-primary appearance-none"
                                        />
                                    );
                                    }}
                                />
                                ))}

                            </form>
                        </Form>

                                            {/* Submit Button */}
                                            <button
                                                type='button'
                                                className='overflow-hidden w-[180px] h-10 flex  px-5 items-center justify-between self-start rounded-xl text-[11px] text-white font-semibold bg-[#2263D5] relative mt-3 cursor-pointer'
                                                onClick={handleSubmit}>
                                                <span className='font-normal uppercase'>
                                                    {isLoadingData.submitting
                                                        ? 'Please wait...'
                                                        : 'Get Quote'}
                                                </span>
                                                <IoIosArrowRoundForward className='text-[150px] w-[25px]  -right- opacity-40' />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <ClientToaster />
            <CarFooter />
        </div>
    );
}