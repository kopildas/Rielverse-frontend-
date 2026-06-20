'use client';

import React, { useState } from 'react';
import CustomToggle from '@/app/dashboard/profile/CustomToggle';

const NotificationBox = () => {
    const [isPushOn, setIsPushOn] = useState(false);
    const [isEmailOn, setIsEmailOn] = useState(false);
    const [isWhatsAppOn, setIsWhatsAppOn] = useState(false);

    const handleToggleChange = (checked: boolean) => {
        setIsPushOn(checked);
    };
    const handleEmailToggleChange = (checked: boolean) => {
      setIsEmailOn(checked);
    };
    const handleWahtsToggleChange = (checked: boolean) => {
      setIsWhatsAppOn(checked);
    };




    return (
        <div className='flex flex-col'>
            <p className='notification_txt_4353'>Notification Preferences</p>
            <p className='notification_2nd_txt_4353'>
                Turn off or on notifications to stay up to date with Rielverse
                Insurance.
            </p>
            <div className='notifications_box_3453 flex flex-col px-5 mt-5 py-5'>
                <div className='flex w-full items-center justify-between '>
                    <div className='flex gap-4'>
                        <svg
                            xmlns='http://www.w3.org/2000/svg'
                            width='16'
                            height='16'
                            viewBox='0 0 16 16'
                            fill='none'>
                            <g clipPath='url(#clip0_263_620)'>
                                <path
                                    d='M14.6668 7.7113C14.6668 11.2334 11.6816 14.0891 8.00016 14.0891C7.5673 14.0897 7.13563 14.0496 6.71043 13.9698C6.40438 13.9123 6.25135 13.8836 6.14452 13.8999C6.03768 13.9162 5.88628 13.9968 5.58349 14.1578C4.72692 14.6133 3.72813 14.7742 2.76757 14.5955C3.13266 14.1464 3.382 13.6076 3.49202 13.03C3.55868 12.6767 3.3935 12.3335 3.14609 12.0822C2.02238 10.9412 1.3335 9.40356 1.3335 7.7113C1.3335 4.18921 4.31868 1.3335 8.00016 1.3335'
                                    stroke='#373737'
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                />
                                <path
                                    d='M12.0002 4.00016L12.6668 3.3335M14.6668 4.00016C14.6668 5.47292 13.4729 6.66683 12.0002 6.66683C10.5274 6.66683 9.3335 5.47292 9.3335 4.00016C9.3335 2.5274 10.5274 1.3335 12.0002 1.3335C13.4729 1.3335 14.6668 2.5274 14.6668 4.00016Z'
                                    stroke='#373737'
                                    strokeLinecap='round'
                                />
                                <path
                                    d='M7.99716 8H8.00316M5.3335 8H5.33948'
                                    stroke='#373737'
                                    strokeWidth='1.33333'
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                />
                            </g>
                            <defs>
                                <clipPath id='clip0_263_620'>
                                    <rect width='16' height='16' fill='white' />
                                </clipPath>
                            </defs>
                        </svg>
                        <p className='PushNotification'>Push Notification</p>
                    </div>
                    <CustomToggle
                        checked={isPushOn}
                        onChange={handleToggleChange}
                        label='Toggle 1 (Controlled)'
                    />
                </div>
                <div className='flex w-full items-center justify-between'>
                    <div className='flex gap-4'>
                        <svg
                            width='16'
                            height='16'
                            viewBox='0 0 16 16'
                            fill='none'
                            xmlns='http://www.w3.org/2000/svg'>
                            <path
                                d='M1.33325 4L5.94193 6.61131C7.64099 7.574 8.35885 7.574 10.0579 6.61131L14.6666 4'
                                stroke='#373737'
                                strokeLinejoin='round'
                            />
                            <path
                                d='M1.34377 8.9839C1.38735 11.0276 1.40914 12.0494 2.16323 12.8064C2.91731 13.5634 3.96681 13.5897 6.06581 13.6424C7.35945 13.675 8.64039 13.675 9.93405 13.6424C12.0331 13.5897 13.0825 13.5634 13.8367 12.8064C14.5907 12.0494 14.6125 11.0276 14.6561 8.9839C14.6701 8.32676 14.6701 7.67356 14.6561 7.01643C14.6125 4.97274 14.5907 3.95089 13.8367 3.19394C13.0825 2.43698 12.0331 2.41062 9.93405 2.35788C8.64039 2.32537 7.35945 2.32537 6.0658 2.35787C3.96681 2.4106 2.91731 2.43697 2.16322 3.19393C1.40913 3.95088 1.38735 4.97273 1.34376 7.01643C1.32975 7.67356 1.32975 8.32676 1.34377 8.9839Z'
                                stroke='#373737'
                                strokeLinejoin='round'
                            />
                        </svg>

                        <p className='PushNotification'>Email Notifications</p>
                    </div>
                    <CustomToggle
                        checked={isEmailOn}
                        onChange={handleEmailToggleChange}
                        label='Toggle 1 (Controlled)'
                    />
                </div>

                <div className='w-full h-[1px] bg-gray-300'></div>

                <div className='flex w-full items-center justify-between'>
                    <div className='flex gap-4'>
                        <svg
                            width='16'
                            height='16'
                            viewBox='0 0 16 16'
                            fill='none'
                            xmlns='http://www.w3.org/2000/svg'>
                            <g clipPath='url(#clip0_50_14667)'>
                                <path
                                    d='M7.99992 14.6668C11.6818 14.6668 14.6666 11.682 14.6666 8.00016C14.6666 4.31826 11.6818 1.3335 7.99992 1.3335C4.31802 1.3335 1.33325 4.31826 1.33325 8.00016C1.33325 8.91943 1.5193 9.79523 1.8558 10.592C2.04177 11.0322 2.13476 11.2524 2.14627 11.4188C2.15779 11.5852 2.10881 11.7682 2.01087 12.1343L1.33325 14.6668L3.86577 13.9892C4.23184 13.8913 4.41488 13.8423 4.58127 13.8538C4.74766 13.8653 4.96782 13.9583 5.40815 14.1443C6.20489 14.4808 7.08065 14.6668 7.99992 14.6668Z'
                                    stroke='#373737'
                                    strokeLinejoin='round'
                                />
                                <path
                                    d='M5.72551 8.25137L6.30614 7.53024C6.55085 7.2263 6.85335 6.94337 6.87708 6.53868C6.88301 6.43646 6.81115 5.97755 6.66728 5.05974C6.61075 4.69904 6.27399 4.6665 5.98229 4.6665C5.60217 4.6665 5.41211 4.6665 5.22338 4.75271C4.98484 4.86167 4.73994 5.16804 4.68619 5.42472C4.64367 5.62781 4.67527 5.76775 4.73847 6.04763C5.0069 7.23637 5.63662 8.41037 6.61307 9.38684C7.58955 10.3633 8.76355 10.993 9.95228 11.2614C10.2321 11.3246 10.3721 11.3562 10.5752 11.3137C10.8319 11.26 11.1382 11.0151 11.2472 10.7765C11.3334 10.5878 11.3334 10.3978 11.3334 10.0176C11.3334 9.7259 11.3009 9.38917 10.9401 9.33264C10.0223 9.18877 9.56348 9.1169 9.46121 9.12284C9.05655 9.14657 8.77361 9.44904 8.46968 9.69377L7.74855 10.2744'
                                    stroke='#373737'
                                />
                            </g>
                            <defs>
                                <clipPath id='clip0_50_14667'>
                                    <rect width='16' height='16' fill='white' />
                                </clipPath>
                            </defs>
                        </svg>

                        <p className='PushNotification'>
                            Whatsapp Notification
                        </p>
                    </div>
                    <CustomToggle
                        checked={isWhatsAppOn}
                        onChange={handleWahtsToggleChange}
                        label='Toggle 1 (Controlled)'
                    />
                </div>
            </div>
        </div>
    );
};

export default NotificationBox;
