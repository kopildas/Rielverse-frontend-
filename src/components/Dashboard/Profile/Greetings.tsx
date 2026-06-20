import { useAuthStore } from '@/store/authStore';
import React, { useMemo } from 'react';
import { format } from 'date-fns';
import Image, { StaticImageData } from 'next/image';
// import NoPolicy from '../../../src/assets/icons/NoPolicy.svg';
// import UserLogo_54 from '../../../src/assets/icons/UserLogo_54.svg';
import UserLogo_54 from '../../../assets/icons/UserLogo_54.svg';

const Greetings = () => {
    const { user_username, userId } = useAuthStore();

    const { currentDate, greeting } = useMemo(() => {
        const now = new Date();

        // 1) Date with ordinal suffix: "Sunday, July 20th"
        const currentDate = format(now, 'EEEE, MMMM do');

        // 2) Time-based greeting
        const hour = now.getHours();
        let greeting: string;
        if (hour >= 5 && hour < 12) {
            greeting = 'Good morning';
        } else if (hour >= 12 && hour < 17) {
            greeting = 'Good afternoon';
        } else if (hour >= 17 && hour < 21) {
            greeting = 'Good evening';
        } else {
            greeting = 'Good night';
        }

        return { currentDate, greeting };
    }, []);

    return (
        <div className='w-full px-2 pb-5'>
            {/* <div className='name_box mb-5 w-full flex items-center px-5'>
                <p>Hello, {user_username}</p>
            </div> */}
            <p className='date_no_po_34534'>{currentDate}</p>
            <p className='good_ev_84398349853 mt-2'>
                {greeting}, {user_username ?? 'User'}.
            </p>
            <div className='user_details_box_no_po_3453453 w-full mt-1 gap-4 flex p-5'>
                <div className=''>
                    <Image
                        data-aos='zoom-in'
                        src={UserLogo_54}
                        className='w-auto h-auto object-contain'
                        alt=''
                    />
                </div>
                <div>
                    <p className='no_po_user_name_4853945'>
                        {user_username ? user_username : 'User'}
                    </p>
                    <p className='no_po_user_id_4853945 mt-1'>
                        {userId ? userId : '222'}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Greetings;
