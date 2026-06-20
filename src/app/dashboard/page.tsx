'use client';
import { useEffect } from 'react';

import AdminDashboard from '@/components/Dashboard/AdminDashboard';
import UserDashboard from '@/components/Dashboard/UserDashboard';
import RielInterceptor from '@/lib/interceptor';
import { useAuthStore } from '@/store/authStore';
import { ToastError } from '@/components/ui/custom/toast';

const DashboardPage = () => {
    const {
        setEmail,
        setUserPhoneNumber,
        setUserAddress,
        setUserRole,
        setUserName,
        setUserId,
        user_role,
    } = useAuthStore();

    useEffect(() => {
        const controller = new AbortController();

        const fetchObserver = async () => {
            try {
                const response = await RielInterceptor.post(
                    '/api/auth/observer',
                    {}, // body payload
                    { signal: controller.signal },
                );
                const data = response.data;

                // console.log('observer data from dashhgghgh ', data);
                if(data.role !== localStorage.getItem('role')){
                    // console.log("localStorage.getItem('role') ",localStorage.getItem('role'))
                    localStorage.clear();

                document.cookie =
                    'token=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
                document.cookie =
                    'user_email=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
                document.cookie =
                    'role=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
                document.cookie =
                    'cookieRole=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
                }
                setUserId(data.userId);
                setUserName(data.username);
                setUserRole(data.role.replace(/\s+/g, ''));
                setUserAddress(data.address);
                setUserPhoneNumber(data.phoneNumber);
                setEmail(data.email);
            } catch (err: any) {
                if (err.name === 'CanceledError') {
                    console.error('Request canceled on cleanup');
                } else {
                    ToastError('Error fetching observer data:', err);
                }
            }
        };

        fetchObserver();

        return () => {
            controller.abort();
        };
    }, []);

    return (
        <>

            {/* <p>sdjf {user_role}</p> */}
            {/* {user_role === "Admin" && <AdminDashboard/>} */}
            {user_role === 'Admin' && <UserDashboard />}
            {user_role === 'Hatchling' && <AdminDashboard />}
            {user_role === 'Stork' && <AdminDashboard />}
            {/* {user_role === "SuperAdmin" && <SuperAdDashboard/>} */}
            {user_role === 'SuperAdmin' && <AdminDashboard />}
            {user_role === 'User' && <UserDashboard />}
        </>
    );
};

export default DashboardPage;
