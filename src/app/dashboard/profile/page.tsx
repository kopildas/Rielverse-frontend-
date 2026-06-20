'use client';

import React, { useEffect, useState } from 'react';
import './profile.css';
import UserProfile from '@/components/Dashboard/Profile/UserProfile';
import ReferBox from '@/components/Dashboard/Profile/ReferBox';
import NotificationBox from '@/components/Dashboard/Profile/NotificationBox';
import PrivacyDataBox from '@/components/Dashboard/Profile/PrivacyDataBox';
import { useAuthStore } from '@/store/authStore';
import RielInterceptor from '@/lib/interceptor';

interface SpecificUser {
    username: string;
    email: string;
    phoneNumber: string;
    address: string;
    userId: string;
    role: string;
}

export default function Page() {
    const { user_email, user_role } = useAuthStore();
    const [userData, setUserData] = useState<SpecificUser | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();

        const fetchUser = async () => {
            try {
                const response = await RielInterceptor.get<{
                    username: string;
                    email: string;
                    phoneNumber: string;
                    address: string;
                    userId: string;
                    role: string;
                }>('/api/auth/specific-user', {
                    params: { user: user_email },
                    // cache: 'no-store',
                    signal: controller.signal,
                });

                if (response.status !== 200) {
                    console.error('Failed to fetch user:', response.statusText);
                    return;
                }

                const json = response.data;
                // console.log('json data prof', json);

                setUserData({
                    username: json.username,
                    email: json.email,
                    phoneNumber: json.phoneNumber,
                    address: json.address,
                    userId: json.userId,
                    role: json.role,
                });
            } catch (err: any) {
                if (err.name === 'CanceledError') {
                    // console.log('User fetch canceled');
                } else {
                    console.error('Error fetching user:', err);
                }
            } finally {
                setLoading(false);
            }
        };

        fetchUser();

        return () => {
            controller.abort();
        };
    }, [user_email]);

    if (loading) {
        return <div className='p-6'>Loading profile…</div>;
    }

    if (!userData) {
        return <div className='p-6 text-red-500'>Unable to load profile.</div>;
    }

    return (
        <div className='flex flex-col w-full items-start justify-start'>
            <p className='profile_txt_3423'>Profile</p>
            <div className='divide_line_343'></div>
            <p className='manaage_txt_4322'>
                Manage your account profile settings and enable notifications
            </p>

            <div className='w-full flex gap-5'>
                <UserProfile initialData={userData} />
                <ReferBox />
            </div>

            {/* agent box */}
            <div className='flex flex-col py-10'>
                <p className='AgentID pb-2'>{userData.role} ID</p>
                <div className='agent_box_443 flex items-center justify-start px-5 gap-2'>
                    <p className='agent_id_number_34534'>{userData.userId}</p>
                    <svg
                        width='12'
                        height='12'
                        viewBox='0 0 12 12'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'>
                        <g clipPath='url(#clip0_50_14657)'>
                            <path
                                d='M4.5 7.5C4.5 6.0858 4.5 5.3787 4.93934 4.93934C5.3787 4.5 6.0858 4.5 7.5 4.5H8C9.4142 4.5 10.1213 4.5 10.5606 4.93934C11 5.3787 11 6.0858 11 7.5V8C11 9.4142 11 10.1213 10.5606 10.5606C10.1213 11 9.4142 11 8 11H7.5C6.0858 11 5.3787 11 4.93934 10.5606C4.5 10.1213 4.5 9.4142 4.5 8V7.5Z'
                                stroke='#003780'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                            />
                            <path
                                d='M8.49995 4.5C8.49875 3.02146 8.4764 2.2556 8.046 1.73122C7.9629 1.62995 7.87005 1.53709 7.7688 1.45398C7.2156 1 6.39375 1 4.75 1C3.10626 1 2.28439 1 1.73122 1.45398C1.62995 1.53708 1.53709 1.62995 1.45398 1.73122C1 2.28439 1 3.10626 1 4.75C1 6.39375 1 7.2156 1.45398 7.7688C1.53708 7.87005 1.62995 7.9629 1.73122 8.046C2.2556 8.4764 3.02146 8.49875 4.5 8.49995'
                                stroke='#003780'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                            />
                        </g>
                        <defs>
                            <clipPath id='clip0_50_14657'>
                                <rect width='12' height='12' fill='white' />
                            </clipPath>
                        </defs>
                    </svg>
                </div>
            </div>

            <div className='divide_line_762211 w-full h-[1px]'></div>

            <div className='flex gap-10 mt-10'>
                <NotificationBox />
                <PrivacyDataBox />
            </div>
        </div>
    );
}

// export default page;
