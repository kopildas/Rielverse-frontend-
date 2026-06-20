"use client";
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
import LoginLogo from '../../../../public/Icons/Reilverse_Assets/LoginLogo.svg';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';


const SignupPage: React.FC = () => {
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') ?? '/';
  return (
    <div className='relative w-full md:h-screen flex bg-red-00 items-center justify-center overflow-hidden bg-[#F5F5F4]'>
      <div className='relative scale- bg-red-00 flex items-center justify-center'>
        <AuthCardLayout
        redirect={redirect}
          imgSrc={PlaceHolder}
          imgAlt='Signup'
          reqfrom='signup'
          title='Create an account'
          description='Enter your details below to create your account'>
          <Suspense fallback={<Loader />}>
            {/* <SignupForm /> */}
          </Suspense>
        </AuthCardLayout>
        <div className='absolute top-[50px] md:top-[-110px] left-1/2   transform -translate-x-1/2  '>
         
         <Link href={"/"}>
         <Image src={LoginLogo} alt='Logo' width={300} quality={100} />
         </Link>
        </div>
        <div className='absolute  top-[75px] md:top-[-82px] left-1/2 transform -translate-x-1/2 pointer-events-none'>
          <Image src={TopLogin} alt='Top Icon' />
        </div>
        <div className='absolute bottom-[-100px] left-1/2 hidden md:block transform -translate-x-1/2 pointer-events-none'>
          <Image src={BottomLogin} alt='Bottom Icon' />
        </div>
        <div className='absolute top-0 left-[-300px] hidden md:block pointer-events-none'>
          <Image src={LeftLogin} alt='Left Icon' width={300} height={200} />
        </div>
        <div className='absolute top-0 right-[-300px] pointer-events-none hidden md:block'>
          <Image src={RightLogin} alt='Right Icon' width={300} height={200} />
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
