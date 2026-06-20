import React, { useState } from 'react';
import Image from 'next/image';
import { Drawer } from 'antd';

const PolicyBox = ({
    data,
    pdfUrl,
    pdfFile,
    onViewPolicy,
    onDownloadPolicy,
}: {
    data: any;
    pdfFile: any;
    pdfUrl: any;
    onViewPolicy: () => void;
    onDownloadPolicy: () => void;
}) => {
    const { PolicyNo, CreatedAt, PolicyDetails } = data || {};

    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [selectedPolicy, setSelectedPolicy] = useState<any>(null);

    const { Make, Model, EffectiveDate, ExpiryDate } =
        PolicyDetails?.PolicyLobList?.[0]?.PolicyRiskList?.[0] || {};

    const displayDate = (dateStr: string) => {
        return new Date(dateStr).toISOString().split('T')[0];
    };
    const handleDownloadPolicy = () => {
        if (pdfUrl) {
            // const link = document.createElement('a');
            // link.href = pdfUrl; // Set the blob URL
            // link.download = pdfFile || 'Policy.pdf'; // Set the download file name
            // document.body.appendChild(link);
            // link.click(); // Programmatically click the link to trigger download
            // document.body.removeChild(link); // Clean up
        } else {
            console.error('PDF URL not available for download');
        }
    };

    return (
        <div className='p-6 px-10 w-[522px] bg-gradient-to-r from-[#B9E9FD] to-[#FFFFFF00]  rounded-lg shadow-md'>
            <div className='flex items-start justify-between w-full'>
                <div className='flex bg-red-00 mt-5 flex-col items-start justify-start'>
                    <div className='text-[#102770]'>
                        <p>MODEL & MAKE</p>
                    </div>
                    {/* <h2 className="text-xl font-semibold">{`$F{model} ${make}`}</h2> */}
                    <h2
                        className='text-xs font-medium truncate'
                        style={{ maxWidth: '200px' }}>
                        {Model?.length > 30
                            ? `${Model.substring(0, 30)}...`
                            : Model || 'N/A'}
                        <br />
                        {Make?.length > 30
                            ? `${Make.substring(0, 30)}...`
                            : Make || ''}
                    </h2>
                </div>

                <div className='w-auto h-auto  flex'>
                    <div className='bg-transparent'>
                        <div className='active_btn_453 flex mt-5 items-center justify-center gap-2 '>
                            <div className='w-3 h-3 flex i bg-red-00'>
                                <div className='w-3 h-3 bg-green-00'>
                                    <svg
                                        width='11'
                                        height='11'
                                        viewBox='0 0 11 11'>
                                        <path
                                            fill-rule='evenodd'
                                            clip-rule='evenodd'
                                            d='M1.88843 1.55179L4.61751 0.280767C5.18228 0.0177393 5.82694 0.0177389 6.39171 0.280767L9.10997 1.54675C9.90486 1.91695 10.4266 2.74901 10.3709 3.65867C10.1573 7.14788 9.20534 8.72521 6.63201 10.5551C5.9529 11.0381 5.05706 11.0369 4.37744 10.5547C1.81201 8.73471 0.824719 7.17937 0.628339 3.64643C0.578108 2.74275 1.09904 1.91943 1.88843 1.55179ZM7.43072 4.68435C7.57846 4.5155 7.56135 4.25885 7.3925 4.1111C7.22365 3.96335 6.96699 3.98047 6.81925 4.14932L5.26472 5.92593C5.217 5.98046 5.1348 5.98777 5.07821 5.9425L4.12876 5.18294C3.95356 5.04278 3.69791 5.07119 3.55775 5.24639C3.41759 5.42159 3.446 5.67724 3.6212 5.8174L4.57064 6.57695C4.96676 6.89384 5.54214 6.84272 5.87618 6.46096L7.43072 4.68435Z'
                                            fill='#3AB336'
                                        />
                                    </svg>
                                </div>
                            </div>
                            <p className='active_txt_435 bg-red-00'>Active</p>
                        </div>
                    </div>
                    <Image
                        src='/Images/image_38-Photoroom_1-removebg-preview.webp'
                        alt='car'
                        width={190}
                        height={70}
                        className='object-contain bg-gradient-to-r from-[#b9e9fd72] to-[#FFFFFF00] -mr-9 -mt-5'
                    />
                </div>
            </div>
            <div className='-mt-16 flex flex-col justify-start items-start bg-red-00'>
                <p className='insuredBy_txt_543 py-2'>Insured by</p>
                <div>
                    {/* <p className="textLg font-medium">{insurer}</p> */}
                    <Image
                        src='/Icons/Reilverse_Assets/ForteLogo.svg'
                        alt='car'
                        width={95}
                        height={70}
                        className='object-contain bg-transparent'
                    />
                </div>
            </div>
            <div className='relative mt-6 py-4 w-full'>
                {/* Top gradient border */}
                <div className='absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-[#72aee074] to-[#FFFFFF00]'></div>

                {/* Bottom gradient border */}
                <div className='absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-[#72AEE074] to-[#FFFFFF00]'></div>

                {/* Main content container */}
                <div className='relative w-full bg- py- text-gray-00'>
                    <div className='flex w-full bg-red-00 justify-between'>
                        <div className='flex flex-col'>
                            <span className='vechi_txt_title'>
                                Coverage Type
                            </span>
                            <span className='vechi_txt_details_3433'>
                                {PolicyDetails?.PlanType || 'N/A'}
                            </span>
                        </div>
                        <div className='w-[1px] h- bg-[#809fb880]'></div>
                        <div className='flex flex-col'>
                            <span className='vechi_txt_title'>Policy No.</span>
                            <span className='vechi_txt_details_3433'>
                                {PolicyNo || 'N/A'}
                            </span>
                        </div>
                        <div className='w-[1px] h- bg-[#809fb880]'></div>

                        <div className='flex flex-col'>
                            <span className='vechi_txt_title'>Start Date</span>
                            <span className='vechi_txt_details_3433'>
                                {displayDate(PolicyDetails?.EffectiveDate)}
                            </span>
                        </div>
                        <div className='w-[1px] h- bg-[#809fb880]'></div>

                        <div className='flex flex-col'>
                            <span className='vechi_txt_title'>End Date</span>
                            <span className='vechi_txt_details_3433'>
                                {displayDate(PolicyDetails?.ExpiryDate)}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className='mt-4 flex gap-3'>
                <button
                    onClick={onViewPolicy}
                    className='px-3 items-center justify-center flex gap-2 hover:bg-blue-500 view_edit_btn_236432 text-gray-700 rounded-md'>
                    <svg
                        width='12'
                        height='12'
                        viewBox='0 0 12 12'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'>
                        <path
                            d='M4 8.5H8'
                            stroke='white'
                            strokeWidth='0.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                        />
                        <path
                            d='M4 6.5H6'
                            stroke='white'
                            strokeWidth='0.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                        />
                        <path
                            d='M6.5 1.25V1.5C6.5 2.91422 6.5 3.62132 6.93935 4.06066C7.3787 4.5 8.0858 4.5 9.5 4.5H9.75M10 5.32845V7C10 8.8856 10 9.82845 9.4142 10.4142C8.82845 11 7.8856 11 6 11C4.11438 11 3.17157 11 2.58578 10.4142C2 9.82845 2 8.8856 2 7V4.72792C2 3.10541 2 2.29416 2.44303 1.74467C2.53254 1.63366 2.63365 1.53254 2.74466 1.44304C3.29415 1 4.10541 1 5.7279 1C6.0807 1 6.25705 1 6.4186 1.05701C6.4522 1.06886 6.4851 1.0825 6.51725 1.09788C6.6718 1.17178 6.7965 1.2965 7.04595 1.54594L9.4142 3.91422C9.70325 4.20325 9.84775 4.34776 9.9239 4.53153C10 4.7153 10 4.91968 10 5.32845Z'
                            stroke='white'
                            strokeWidth='0.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                        />
                    </svg>

                    <p>View Policy</p>
                </button>

                <button
                    onClick={() => {
                        onDownloadPolicy(); // First call the onDownloadPolicy function
                        handleDownloadPolicy(); // Then call the handleDownloadPolicy function
                    }}
                    className='px-3 items-center justify-center flex gap-2 view_edit_btn_236432 hover:bg-blue-500 bg-transparent text-gray-700 btm_box_5433 rounded-md'>
                    <svg
                        width='14'
                        height='14'
                        viewBox='0 0 14 14'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'>
                        <path
                            d='M1.75006 8.1665L1.88647 8.55302C2.41739 10.0573 2.68286 10.8094 3.28856 11.238C3.89425 11.6665 4.69187 11.6665 6.2871 11.6665H7.71306C9.30824 11.6665 10.1059 11.6665 10.7116 11.238C11.3172 10.8094 11.5827 10.0573 12.1137 8.55302L12.25 8.1665'
                            stroke='#2E405C'
                            strokeWidth='0.5'
                            strokeLinecap='round'
                        />
                        <path
                            d='M7.00007 8.16683V2.3335M7.00007 8.16683C6.59162 8.16683 5.82847 7.00349 5.54175 6.7085M7.00007 8.16683C7.40852 8.16683 8.17169 7.00349 8.4584 6.7085'
                            stroke='#2E405C'
                            strokeWidth='0.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            />
                    </svg>

                    <p>Download Policy</p>
                </button>
                         
                <button className='px-3 items-center justify-center flex gap-2 view_edit_btn_236432 hover:bg-blue-500 bg-transparent text-gray-700 btm_box_5433 rounded-md'>
                    <svg
                        width='12'
                        height='12'
                        viewBox='0 0 12 12'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'>
                        <path
                            d='M10.8571 6.21441C10.8571 5.96871 10.8545 5.47296 10.8492 5.22656C10.8166 3.69379 10.8002 2.9274 10.2347 2.35969C9.66907 1.79197 8.88197 1.7722 7.30772 1.73264C6.33747 1.70826 5.37677 1.70826 4.40653 1.73264C2.83228 1.77219 2.04516 1.79196 1.47959 2.35968C0.914027 2.9274 0.897687 3.69378 0.864997 5.22656C0.854487 5.71941 0.854492 6.20931 0.865002 6.70216C0.897687 8.23496 0.914032 9.00131 1.4796 9.56906C2.04516 10.1368 2.83228 10.1565 4.40653 10.1961C4.80791 10.2062 5.20767 10.2121 5.60712 10.2138'
                            stroke='#2E405C'
                            strokeWidth='0.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                        />
                        <path
                            d='M0.857117 2.96436L4.31363 4.92667C5.57647 5.64361 6.13777 5.64361 7.40062 4.92667L10.8571 2.96436'
                            stroke='#2E405C'
                            strokeWidth='0.5'
                            strokeLinejoin='round'
                        />
                        <path
                            d='M10.8571 8.71436H6.85712M10.8571 8.71436C10.8571 8.36426 9.85997 7.71011 9.60712 7.46436M10.8571 8.71436C10.8571 9.06446 9.85997 9.71861 9.60712 9.96436'
                            stroke='#2E405C'
                            strokeWidth='0.5'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                        />
                    </svg>

                    <p>Send Policy via Email</p>
                </button>
            </div>
        </div>
    );
};

export default PolicyBox;
