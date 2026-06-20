
'use client';

import { ToastError } from '@/components/ui/custom/toast';
import DummyUser from '../../../../app/dashboard/dummyUser';
import { NavUser } from '@/components/layout/dashboard/navbar/nav-user';
import { FOOTER_NAVMAINITEMS } from '@/config/routes-dashboard';
import RielInterceptor from '@/lib/interceptor';
import { useAuthStore } from '@/store/authStore';
import { useEffect } from 'react';

interface UserTypes {
  _id: string;
  name: string;
  email: string;
  role: "Hatchling" | "Stork" | "User" | "Admin" | "SuperAdmin";
  address: string;
  phone: string;
  password: string;
  registerDoc: string;
  emailActive: string;
  accountApproved: string;
  isEmail: string;
  UserId: string;
  accessToken: string;
}



export default function ClientNavUser() {

  const {
    user_email,
    user_address,
    user_phoneNumber,
    user_role,
    user_username,
    userId,
    token,
    setEmail,
    setUserPhoneNumber,
    setUserAddress,
    setUserRole,
    setUserName,
    setUserId,
    user_data_edited
  } = useAuthStore();

  useEffect(() => {
    const controller = new AbortController()
  
    const fetchObserver = async () => {
      try {
        const response = await RielInterceptor.post(
          '/api/auth/observer',
          {},
          { signal: controller.signal }
        )
        const data = response.data
  
        // console.log('observer data from dash', data)
  
        setUserId(data.userId)
        setUserName(data.username)
        setUserRole(data.role.replace(/\s+/g, ''))
        setUserAddress(data.address)
        setUserPhoneNumber(data.phoneNumber)
        setEmail(data.email)
  
        // console.log('data.role:', data.role)
      } catch (err: any) {
        if (err.name === 'CanceledError') {
          // ToastError('Observer request canceled')
        } else {
          ToastError('Error fetching observer data:', err)
        }
      }
    }
  
    fetchObserver()
  
    return () => {
      controller.abort()
    }
  }, [user_data_edited])




  const dummyUser: UserTypes = {
    _id: userId,
    name: user_username,
    email: user_email,
    role: user_role,
    address: user_address,
    phone: user_phoneNumber,
    password: '',
    registerDoc: '',
    emailActive: 'true',
    accountApproved: 'true',
    isEmail: 'true',
    UserId: userId,
    accessToken: token
  };

  // console.log("dummyUser from saasjdh ",dummyUser)

  return <NavUser user={dummyUser} items={FOOTER_NAVMAINITEMS} />;
}
