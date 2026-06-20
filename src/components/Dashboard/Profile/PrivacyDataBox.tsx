import React, { useState } from 'react';
import { Modal } from 'antd';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';

const PrivacyDataBox = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const router = useRouter();
    const { logoutUser } = useAuthStore(); // assumes your store has a logout function

    const handleDeactivateClick = () => {
        setIsModalOpen(true);
    };

    const handleConfirmDeactivate = () => {
        // Log out user (clear auth state/token)
        localStorage.clear();

        document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
        document.cookie = "user_email=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";

       //  router.push('/');
       window.location.href = '/';
        setIsModalOpen(false);
        // router.push('/login'); // Redirect to login or homepage
    };

    return (
        <div className='flex flex-col '>
            <p className='notification_txt_4353'>Privacy & Data Security</p>
            <p className='notification_2nd_txt_4353'>
                You can Deactivate / Delete your Rielverse account
            </p>
            <div className='notifications_box_3453 flex flex-col px-5 py-5 mt-5'>
                <div className='w-full flex flex-col'>
                    <div
                        className='w-full flex justify-between items-center cursor-pointer'
                        onClick={handleDeactivateClick}>
                        <p className='deactivate_accout_txt'>Deactivate Account</p>
                        <svg
                            width='20'
                            height='20'
                            viewBox='0 0 20 20'
                            fill='none'
                            xmlns='http://www.w3.org/2000/svg'>
                            <path
                                d='M2.08325 10.0002C2.08325 6.26821 2.08325 4.40224 3.24262 3.24286C4.40199 2.0835 6.26797 2.0835 9.99992 2.0835C13.7318 2.0835 15.5978 2.0835 16.7573 3.24286C17.9166 4.40224 17.9166 6.26821 17.9166 10.0002C17.9166 13.7321 17.9166 15.5981 16.7573 16.7575C15.5978 17.9168 13.7318 17.9168 9.99992 17.9168C6.26797 17.9168 4.40199 17.9168 3.24262 16.7575C2.08325 15.5981 2.08325 13.7321 2.08325 10.0002Z'
                                stroke='#2983D3'
                            />
                            <path
                                d='M8.33325 5.8335C8.33325 5.8335 11.6666 8.90216 11.6666 10.0002C11.6666 11.0982 8.33325 14.1668 8.33325 14.1668'
                                stroke='#2983D3'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                            />
                        </svg>
                    </div>
                    <p className='put_your_account_txt'>
                        Put your account in stealth mode to archive your data
                        with encryption & hidden, reactivate later as per your command.
                    </p>
                </div>

                <div className='w-full h-[1px] divide_line_38458232 my-2'></div>
            </div>

            <Modal
                title='Confirm Deactivation'
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                onOk={handleConfirmDeactivate}
                okText='Yes, Deactivate'
                cancelText='Cancel'>
                <p>Are you sure you want to deactivate your account?</p>
                <p>This will log you out and archive your data securely.</p>
            </Modal>
        </div>
    );
};

export default PrivacyDataBox;
