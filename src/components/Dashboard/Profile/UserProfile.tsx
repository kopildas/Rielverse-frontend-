// components/Dashboard/Profile/UserProfile.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useAuthStore } from '@/store/authStore';
import { ToastError, ToastSuccess } from '@/components/ui/custom/toast';
import RielInterceptor from '@/lib/interceptor';
import { Drawer } from 'antd';


export interface UserProfileProps {
    initialData: {
        username: string;
        email: string;
        phoneNumber: string;
        address: string;
    };
}

const UserProfile: React.FC<UserProfileProps> = ({ initialData }) => {
    const { user_email,setUserDataEdited,user_data_edited,user_role } = useAuthStore();
    const [isEditing, setIsEditing] = useState(false);
    const [draft, setDraft] = useState({
        name: initialData.username,
        email: initialData.email,
        phone: initialData.phoneNumber,
        address: initialData.address,
    });
    const [drawerOpen, setDrawerOpen] = useState(false);



    const handleUpdateClick = async () => {
        if (isEditing) {
            try {
              const response = await RielInterceptor.put(
                '/api/auth/edit-user',
                {
                  username: draft.name,
                  email: draft.email,
                  phoneNumber: draft.phone,
                  address: draft.address,
                }
              )
          
              if (response.status >= 200 && response.status < 300) {
                setUserDataEdited(!user_data_edited)
                ToastSuccess('Profile updated successfully.')
              } else {
                throw new Error('Update failed')
              }
            } catch (err: any) {
              const message =
                err.response?.data?.message ||
                err.message ||
                'Could not update profile'
              ToastError(message)
            }
          }
        setIsEditing((prev) => !prev);
    };

    const onChange =
        (field: keyof typeof draft) =>
        (e: React.ChangeEvent<HTMLInputElement>) => {
            setDraft((d) => ({ ...d, [field]: e.target.value }));
        };

    return (
        <div className='p-6 profile_Data_box_2345'>
            {/* Header */}
            <div className='flex items-start gap-8 mb-6'>
                <div className='w-16 h-16'>
                    <Image
                        src='/Icons/Reilverse_Assets/Rectangle25.svg'
                        alt='avatar'
                        width={70}
                        height={70}
                        className='object-contain rounded-full'
                    />
                </div>
                <div className='flex flex-col gap-2'>
                    <div className='flex items-center gap-2 text-[#102770]'>
                        {isEditing ? (
                            <input
                                className='prof_name_234 border-b border-gray-300 focus:outline-none'
                                value={draft.name}
                                onChange={onChange('name')}
                            />
                        ) : (
                            <p className='prof_name_234'>{draft.name}</p>
                        )}
                        {/* Badge icon */}
                        <svg
                            width='15'
                            height='16'
                            viewBox='0 0 15 16'
                            fill='none'
                            xmlns='http://www.w3.org/2000/svg'>
                            <path
                                d='M7.38513 1.06607C7.60627 0.977978 7.85206 0.977978 8.0732 1.06607C8.78607 1.34996 8.92533 2.44319 9.76648 2.50405C10.3588 2.5469 10.94 2.05313 11.5344 2.20115C11.7741 2.26085 11.9812 2.41368 12.1109 2.62674C12.5084 3.27959 11.9954 4.23915 12.6438 4.78086C13.0943 5.15705 13.8386 5.10836 14.2303 5.56953C14.3952 5.76378 14.4762 6.01715 14.455 6.27262C14.3923 7.03259 13.4234 7.50788 13.6363 8.32693C13.7836 8.89388 14.4054 9.29246 14.455 9.89405C14.4762 10.1495 14.3952 10.4029 14.2303 10.5971C13.7381 11.1766 12.6739 10.9857 12.3671 11.7711C12.1516 12.3223 12.4283 13.0188 12.1109 13.5399C11.9812 13.753 11.7741 13.9058 11.5344 13.9655C10.7964 14.1493 10.0473 13.3565 9.33715 13.8037C8.83013 14.1229 8.64844 14.8716 8.0732 15.1006C7.85206 15.1887 7.60627 15.1887 7.38513 15.1006C6.80989 14.8716 6.6282 14.1229 6.12117 13.8037C5.4198 13.3621 4.64943 14.1462 3.92394 13.9655C3.68421 13.9058 3.47718 13.753 3.34745 13.5399C2.94994 12.8871 3.4629 11.9275 2.81454 11.3858C2.36412 11.0096 1.61975 11.0583 1.22811 10.5971C1.06319 10.4029 0.982179 10.1495 1.00329 9.89405C1.05302 9.29246 1.67462 8.89388 1.82202 8.32693C2.03281 7.51645 1.0652 7.02147 1.00329 6.27262C0.982179 6.01715 1.06319 5.76378 1.22811 5.56953C1.72021 4.98993 2.78429 5.18096 3.09127 4.39563C3.30677 3.84438 3.03014 3.14786 3.34745 2.62674C3.47718 2.41368 3.68421 2.26085 3.92394 2.20115C4.51833 2.05313 5.09953 2.54691 5.69185 2.50405C6.53301 2.4432 6.67226 1.34996 7.38513 1.06607Z'
                                fill='#1A2E62'
                                stroke='#1A2E62'
                                strokeLinejoin='round'
                            />
                            <path
                                d='M5.604 9.02808C5.604 9.02808 6.2238 9.02808 6.84359 10.2087C6.84359 10.2087 8.81233 7.25725 10.5623 6.66699'
                                stroke='white'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                            />
                        </svg>
                    </div>
                    <div className='agent_box_2224 py-1 flex items-center justify-center'>
                        <p className='agent_box_txt_422'>
                            Rielverse Insurance {user_role}
                        </p>
                    </div>
                </div>
            </div>

            {/* Email */}
            <div className='mb-4'>
                {isEditing ? (
                    <input
                        className='email_txt_543 py-1 border-b border-gray-300 focus:outline-none w-full'
                        value={draft.email}
                        onChange={onChange('email')}
                    />
                ) : (
                    <p className='email_txt_543 py-1'>{draft.email}</p>
                )}
                <p className='em_txt_223422'>Email</p>
            </div>

            {/* Phone */}
            <div className='mb-4'>
                {isEditing ? (
                    <input
                        className='email_txt_543 pb-1 border-b border-gray-300 focus:outline-none w-full'
                        value={draft.phone}
                        onChange={onChange('phone')}
                    />
                ) : (
                    <p className='email_txt_543 pb-1'>{draft.phone}</p>
                )}
                <p className='em_txt_223422'>Phone Number</p>
            </div>

            {/* Address + Update/Save */}
            <div className='flex items-center justify-between mt-6'>
                <div className='flex-1'>
                    {isEditing ? (
                        <input
                            className='email_txt_543 pb-1 border-b border-gray-300 focus:outline-none w-full'
                            value={draft.address}
                            onChange={onChange('address')}
                        />
                    ) : (
                        <p className='email_txt_543 pb-1'>{draft.address}</p>
                    )}
                    <p className='em_txt_223422'>Address</p>
                </div>
                <button
                    className='ml-4 update_btn_34533 px-4 py-2 rounded bg-blue-600 text-white'
                    onClick={() => setDrawerOpen(true)}>
                    {isEditing ? 'Save' : 'Update'}
                </button>
            </div>
            <Drawer
    title='Edit Profile'
    placement='right'
    width={400}
    onClose={() => setDrawerOpen(false)}
    open={drawerOpen}
    closable={false}
>
    <div className='flex flex-col gap-4'>
        <label className='text-sm font-medium'>Name</label>
        <input
            className='border px-3 py-2 rounded'
            value={draft.name}
            onChange={onChange('name')}
        />

        <label className='text-sm font-medium'>Email</label>
        <input
            className='border px-3 py-2 rounded'
            value={draft.email}
            onChange={onChange('email')}
        />

        <label className='text-sm font-medium'>Phone</label>
        <input
            className='border px-3 py-2 rounded'
            value={draft.phone}
            onChange={onChange('phone')}
        />

        <label className='text-sm font-medium'>Address</label>
        <textarea
            className='border px-3 py-2 rounded'
            value={draft.address}
            onChange={(e) =>
                setDraft((d) => ({ ...d, address: e.target.value }))
            }
        />

        <div className='flex justify-end gap-2 mt-4'>
            <button
                className='bg-gray-300 text-gray-700 px-4 py-2 rounded'
                onClick={() => setDrawerOpen(false)}>
                Cancel
            </button>
            <button
                className='bg-blue-600 text-white px-4 py-2 rounded'
                onClick={async () => {
                    try {
                        const response = await RielInterceptor.put(
                            '/api/auth/edit-user',
                            {
                                username: draft.name,
                                email: draft.email,
                                phoneNumber: draft.phone,
                                address: draft.address,
                            }
                        );
                        if (response.status >= 200 && response.status < 300) {
                            setUserDataEdited(!user_data_edited);
                            ToastSuccess('Profile updated successfully.');
                            setDrawerOpen(false);
                        } else {
                            throw new Error('Update failed');
                        }
                    } catch (err: any) {
                        const message =
                            err.response?.data?.message ||
                            err.message ||
                            'Could not update profile';
                        ToastError(message);
                    }
                }}>
                Save
            </button>
        </div>
    </div>
</Drawer>

        </div>
    );
};

export default UserProfile;
