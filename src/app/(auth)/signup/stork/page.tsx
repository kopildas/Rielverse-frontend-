'use client';

import SignupForm from '@/components/forms/auth/signup-form';
import AuthCardLayout from '@/components/layout/auth-card-layout';
import Loader from '@/components/ui/custom/Loader';
import React, { Suspense } from 'react';
import PlaceHolder from '@/assets/Rectangle_strock.svg';
import Image from 'next/image';
import TopLogin from '../../../../../public/Icons/Reilverse_Assets/TopContainer.svg';
import BottomLogin from '../../../../../public/Icons/Reilverse_Assets/BottomContainer.svg';
import LeftLogin from '../../../../../public/Icons/Reilverse_Assets/LeftBottomContainer.svg';
import RightLogin from '../../../../../public/Icons/Reilverse_Assets/RightBottomContainer.svg';
import LoginLogo from '../../../../../public/Icons/Reilverse_Assets/LoginLogo.svg';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

const SignupPage: React.FC = () => {
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') ?? '/';
  return (
    <div className='relative w-full h-screen flex items-center justify-center overflo'>
      <div className='relative scale-75 bg-red-00 flex items-center justify-center'>
        <AuthCardLayout
        redirect={redirect}
          imgSrc={PlaceHolder}
          imgAlt='Signup'
          title='Create an account'
          subtitle='Corporate Stork SIGNup'
          description='Enter your details below to create your account'
          description_1='Collaborate Now!!'
          description_2='A Community of hatchlings of Rielverse help you have the opportunity to earn rewards by introducing products on our Rielverse platform.'
          description_3='Spread the word and earn rewards when your family and friends buy insurance products on Rielverse website. Earn rewards using your unique referral link. You will receive the link upon your purchase of a policy from us.' >
          <Suspense fallback={<Loader />}>
          <SignupForm reqfrom="stork" rolePass="Stork"/>
          </Suspense>
        </AuthCardLayout>
        <div className='absolute top-[-100px] md:top-[-50px] left-1/2  transform -translate-x-1/2  '>
                    <Link href={'/'}>
                        <Image
                            src={LoginLogo}
                            alt='Logo'
                            width={300}
                            quality={100}
                        />
                    </Link>
                </div>
                <div className='absolute top-[-80px] md:top-[-40px] left-1/2 transform -translate-x-1/2 pointer-events-none'>
                    <Image src={TopLogin} alt='Top Icon' />
                </div>
        <div className='absolute bottom-[-100px] left-1/2 transform -translate-x-1/2 pointer-events-none hidden md:block'>
          <Image src={BottomLogin} alt='Bottom Icon' />
        </div>
        <div className='absolute top-0 left-[-300px] pointer-events-none hidden md:block'>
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
