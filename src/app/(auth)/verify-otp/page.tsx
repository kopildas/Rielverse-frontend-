'use client';

import SignupForm from '@/components/forms/auth/signup-form';
import AuthCardLayout from '@/components/layout/auth-card-layout';
import Loader from '@/components/ui/custom/Loader';
import React, { Suspense } from 'react';
import PlaceHolder from '@/assets/placeholder.svg';
import Image from 'next/image';
import TopLogin from '../../../../public/Icons/Reilverse_Assets/TopContainer.svg';
import BottomLogin from '../../../../public/Icons/Reilverse_Assets/BottomContainer.svg';
import LeftLogin from '../../../../public/Icons/Reilverse_Assets/LeftBottomContainer.svg';
import RightLogin from '../../../../public/Icons/Reilverse_Assets/RightBottomContainer.svg';
import VerifyOTPForm from '@/components/forms/auth/verify-otp/verify-otp-form';
import Link from 'next/link';
import LoginLogo from '../../../../public/Icons/Reilverse_Assets/LoginLogo.svg';
import { useSearchParams } from 'next/navigation';

const VerifyOTPPage: React.FC = () => {
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') ?? '/';
  return (
    <div className='relative w-screen h-screen flex items-center justify-center overflow-hidden'>
    <div className='relative flex items-center justify-center'>
        <AuthCardLayout
          imgSrc={PlaceHolder}
          redirect={redirect}
          imgAlt='Signup'
          title='Verify your OTP'
          description='Enter your OTP below to verify your account'>
          <Suspense fallback={<Loader />}>
            <VerifyOTPForm />
          </Suspense>
        </AuthCardLayout>
        <div className='absolute top-[-130px] left-1/2 transform -translate-x-1/2'>
         
         <Link href={"/"}>
         <Image src={LoginLogo} alt='Logo' width={300} quality={100} />
         </Link>
        </div>
        <div className='absolute top-[-102px] left-1/2 transform -translate-x-1/2 pointer-events-none'>
          <Image src={TopLogin} alt='Top Icon' />
        </div>
        <div className='absolute bottom-[-100px] left-1/2 transform -translate-x-1/2 pointer-events-none'>
          <Image src={BottomLogin} alt='Bottom Icon' />
        </div>
        <div className='absolute top-0 left-[-300px] pointer-events-none'>
          <Image src={LeftLogin} alt='Left Icon' width={300} height={200} />
        </div>
        <div className='absolute top-0 right-[-300px] pointer-events-none'>
          <Image src={RightLogin} alt='Right Icon' width={300} height={200} />
        </div>
      </div>
    </div>
  );
};

export default VerifyOTPPage;
