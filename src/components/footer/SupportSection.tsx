import React from 'react';
import Image from 'next/image';
import supportGuy from '../../../public/Icons/Reilverse_Assets/Support_guy.svg';
import Shield from '../../../public/Icons/Reilverse_Assets/secure.svg';
import CustomerSupport from '../../../public/Icons/Reilverse_Assets/trustus.svg';

const SupportSection: React.FC = () => {
    return (
        // <div
        //     className={
        //         'relative w-full mx-auto px-2 md:px-10 lg:px-20 p-4 flex flex-col md:flex-row gap-4 items-center justify-center lg:justify-between max-[850px]:-translate-y-[50px] -translate-y-12 mt-20'
        //     }>
        //     <div className='absolute w-full h-0.5 bg-gray-300/70 top-1/2 left-0 transform -translate-y-1/2'></div>
        //     <div
        //         data-aos='fade-right'
        //         className={
        //             'flex flex-col w-full max-w-[400px] min-w-[220px] z-10 '
        //         }>
        //         <div className='w-full bg-white flex items-center rounded-2xl h-[80px] border-2'>
        //             <Image
        //                 className='w-auto h-[70px] md:h-[100px] lg:h-[120px] max-[500px]:-translate-x-2 -translate-x-7 self-end object-contain'
        //                 src={supportGuy}
        //                 alt='Support Guy'
        //             />
        //             <div className='flex flex-col text-[14px] max-[500px]:text-start font-semibold gap-2'>
        //                 <span className='font-medium'>CUSTOMER SERVICE</span>
        //                 <span className='font-medium text-secondary'>
        //                     +65 6287 7537
        //                 </span>
        //             </div>
        //         </div>
        //     </div>

        //     <div
        //         data-aos='fade-left'
        //         className='w-full max-w-[400px] min-w-[220px] bg-white rounded-2xl z-10'>
        //         <div className='w-full justify-around flex items-center gap-2 rounded-2xl h-[80px] border-2'>
        //             <div className='flex gap-3 items-center'>
        //                 <Image
        //                     className='w-auto h-12 md:h-16 object-contain'
        //                     src={secure}
        //                     alt='Secure'
        //                 />
        //                 <div className='flex flex-col text-[12px] md:text-[15px] font-bold'>
        //                     <span className='font-normal'>Secured &</span>
        //                     <span className=' text-primary'>Encrypted</span>
        //                 </div>
        //             </div>
        //             <div className='flex gap-3 items-center'>
        //                 <Image
        //                     className='w-fit h-16 object-contain'
        //                     src={trustus}
        //                     alt='trustus'
        //                 />
        //                 <div className='flex flex-col text-[12px] md:text-[15px] font-bold'>
        //                     <span className='font-normal'>35000+</span>
        //                     <span className='text-primary'>Trust us</span>
        //                 </div>
        //             </div>
        //         </div>
        //     </div>
        // </div>

        <div className='relative flex max-lg:flex-col max-lg:gap-7 justify-center lg:justify-around items-center mt-16 font-arboria'>
            <div className='flex relative z-[1] flex-col justify-center items-end bg-white pr-12 lg:pr-14 text-sm md:text-base font-medium w-[286px] md:w-[353px] h-[60px] md:h-[75px] rounded-[10px] shadow-[0_0_4px_0_#62626240_inset]'>
                <div className='text-center'>
                    <p className='text-[#919191]'>CUSTOMER SERVICE</p>
                    <p className='text-[#13519C]'>+855 76 823 4427</p>
                    <p className='text-[#13519C]'>+855 76 821 5735</p>
                </div>

                <Image
                    src={supportGuy}
                    alt='support'
                    className='absolute size-[73px] md:size-[107px] block -top-[calc(73px/2)] md:-top-[calc(20px)] left-3'
                />
            </div>

            <div className='flex flex-col items-center justify-center lg:items-end lg:justify-end gap-2 lg:-mt-14'>
                <div className='flex flex-col items-end justify-end'>
                    <p>Payment Partner</p>
                    <div className='flex gap-2'>
                        <svg
                            width='46'
                            height='25'
                            viewBox='0 0 46 25'
                            fill='none'
                            xmlns='http://www.w3.org/2000/svg'>
                            <path
                                fillRule='evenodd'
                                clipRule='evenodd'
                                d='M43.1546 25H2.84543C1.28045 25 0 23.8245 0 22.3879V2.6121C0 1.17545 1.28045 0 2.84543 0H43.1546C44.7195 0 46 1.17545 46 2.6121V22.3879C46 23.8245 44.7195 25 43.1546 25Z'
                                fill='#005E7B'
                            />
                            <path
                                d='M15.3762 16.9421H13.3381L12.6946 15.1277H9.02563L8.40552 16.9421H6.35571L9.72192 8.12183H11.969L15.3762 16.9421ZM36.8157 16.9421H34.7698L34.1252 15.1277H30.4573L29.8372 16.9421H27.7874L31.1497 8.12183H33.4006L36.8157 16.9421ZM22.5647 8.12183C24.5255 8.12193 25.5363 8.91845 25.5364 10.3533C25.5364 11.2361 25.1696 11.8371 24.4045 12.1677C25.3911 12.5359 25.8664 13.2236 25.8665 14.2566C25.8665 15.9358 24.6542 16.9392 22.4192 16.9392H18.1067V8.12183H22.5647ZM19.9749 15.3503H22.2747C23.3416 15.3503 23.845 15.0154 23.845 14.2078C23.8449 13.3476 23.3411 13.0398 22.262 13.0398H19.9749V15.3503ZM9.53345 13.6443H12.1624L10.8499 9.89136L9.53345 13.6443ZM30.9729 13.6443H33.6018L32.2893 9.89136L30.9729 13.6443ZM19.9749 11.533H22.1975C23.1277 11.533 23.5793 11.2512 23.5793 10.575C23.5793 9.89894 23.12 9.65896 22.1819 9.65894H19.9749V11.533Z'
                                fill='white'
                            />
                            <path
                                d='M39.8006 6.37036H37.9568V9.87538H39.8006V6.37036Z'
                                fill='#EB2427'
                            />
                        </svg>

                        <svg
                            width='46'
                            height='25'
                            viewBox='0 0 46 25'
                            fill='none'
                            xmlns='http://www.w3.org/2000/svg'>
                            <path
                                fillRule='evenodd'
                                clipRule='evenodd'
                                d='M43.1761 24.9998H3.17296C1.61986 24.9998 0.349121 23.8319 0.349121 22.4045V2.75572C0.349121 1.3283 1.61986 0.1604 3.17296 0.1604H43.1761C44.7292 0.1604 45.9999 1.3283 45.9999 2.75572V22.4045C45.9999 23.8319 44.7292 24.9998 43.1761 24.9998Z'
                                fill='#E1232E'
                            />
                            <path
                                d='M27.5417 11.6187V13.9623H25.0386C24.7819 13.9623 24.5894 13.767 24.5894 13.5416V11.6337C24.5894 11.3933 24.7979 11.213 25.0386 11.213H27.0764C27.3492 11.198 27.5417 11.3783 27.5417 11.6187Z'
                                fill='white'
                            />
                            <path
                                d='M39.2709 12.565H38.0193C38.0193 11.1678 36.7999 10.026 35.3077 10.026C34.1203 10.026 33.0774 10.7472 32.7244 11.7988C32.6442 12.0542 32.596 12.3096 32.596 12.565V16.2907H32.5639C31.89 16.2907 31.3445 15.7799 31.3445 15.1489V12.565H31.3605C31.3605 11.5434 31.8098 10.5669 32.6121 9.86079C33.3501 9.2148 34.3129 8.85425 35.3237 8.85425C37.5059 8.85425 39.2709 10.5218 39.2709 12.565Z'
                                fill='white'
                            />
                            <path
                                d='M39.2866 16.2909L37.5216 16.3059L37.0884 15.9003L36.1257 14.9989L34.7939 13.752H36.5589L39.2866 16.2909Z'
                                fill='white'
                            />
                            <path
                                d='M27.9588 15.1189H24.1882C23.7229 15.1189 23.3538 14.7734 23.3538 14.3377V10.8073C23.3538 10.3716 23.7229 10.026 24.1882 10.026H27.9588C28.4241 10.026 28.7932 10.3716 28.7932 10.8073V14.3377L30.0447 15.5095V9.996C30.0447 9.36503 29.4992 8.85425 28.8253 8.85425H23.3217C22.6478 8.85425 22.1023 9.36503 22.1023 9.996V15.1489C22.1023 15.7799 22.6478 16.2907 23.3217 16.2907H29.2104L27.9588 15.1189Z'
                                fill='white'
                            />
                            <path
                                d='M12.6355 16.3057H10.8705L7.1801 12.8354V16.3057H5.71997V8.85425H7.1801V12.1744L10.7261 8.85425H12.459L8.60813 12.4297L12.6355 16.3057Z'
                                fill='white'
                            />
                            <path
                                d='M19.2306 8.85425H20.6586V16.3057H19.2306V13.0758H15.1551V16.3057H13.7271V8.85425H15.1551V11.964H19.2306V8.85425Z'
                                fill='white'
                            />
                        </svg>
                    </div>
                </div>
                <div className='flex z-[1] item-center bg-white text-[9px] md:text-xs w-[239px] md:w-[315px] h-[50.5px] md:h-[75px] rounded-[10px] shadow-[0_0_4px_0_#62626240_inset]'>
                    <div className=' flex-1 flex gap-2 justify-center items-center'>
                        <Image
                            src={Shield}
                            alt='shield'
                            className='w-[19px] h-[22px] md:w-[28px] md:h-[34px]'
                        />
                        <div>
                            <p className='text-[#13519C]'>Secured &</p>
                            <p className='text-[#202020]'>Encrypted</p>
                        </div>
                    </div>
                    <div className='flex-1 flex gap-2 justify-center items-center'>
                        <Image
                            src={CustomerSupport}
                            alt='Customer support'
                            className='size-[22.33px] lg:size-[41.25px]'
                        />
                        <div>
                            <p className='text-[#13519C]'>35000+</p>
                            <p className='text-[#202020]'>Trust us</p>
                        </div>
                    </div>
                </div>
            </div>

            <span className='absolute h-[1px] max-lg:-translate-y-10 bg-[#F2F2F2] hidden lg:block w-screen' />
            <span className='absolute h-[1px] max-lg:translate-y-10 bg-[#F2F2F2] hidden lg:block w-screen' />
        </div>
    );
};

export default SupportSection;
