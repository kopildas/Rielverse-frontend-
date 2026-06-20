'use client';

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import Image, { StaticImageData } from 'next/image';

// Illustrations for the three small cards (adjust paths as needed)
import hetch from '../../../public/Images/Group 1000001843.svg';
import strock from '../../../public/Images/Group 1000001842.svg';
import customer_login from '../../../public/Images/customer_login_logo.svg';
import loginvector from '../../../public/Images/login_vector.svg';
import { useState } from 'react';

type ReqFrom = 'login' | 'signup' | 'hatchling' | 'stork' | 'customer';

type AuthCardLayoutProps = {
    children: React.ReactNode;
    imgSrc: StaticImageData | string;
    imgAlt: string;
    redirect: string;
    title: string;
    description?: string;
    subtitle?: string;
    noImg?: boolean;
    reqfrom?: ReqFrom;

    // optional extra description lines (render only those provided)
    description_1?: string;
    description_2?: string;
    description_3?: string;
    description_4?: string;
    description_5?: string;
};

export default function AuthCardLayout(props: Readonly<AuthCardLayoutProps>) {
    const {
        redirect,
        children,
        imgSrc,
        imgAlt,
        title,
        description,
        subtitle,
        noImg,
        reqfrom,
        description_1,
        description_2,
        description_3,
        description_4,
        description_5,
    } = props;

    const extraDescriptions = [
        description_1,
        description_2,
        description_3,
        description_4,
        description_5,
    ].filter(Boolean) as string[];
    type CTA = 'login' | 'signup';
    const [activeCta, setActiveCta] = useState<CTA>('login');
    const [hatchlingactiveCta, setHatchlingactiveCta] = useState<CTA>('login');
    const [storkactiveCta, setStorkctiveCta] = useState<CTA>('login');

    const baseBtn =
        'group uppercase mt-[10px] inline-flex items-center h-[24px] pl-[10px] pr-[6px] !text-[8px] md:text-[10px] font-semibold tracking-[0.02em] rounded-[6px] transition-all duration-300';
    const inactiveStyles =
        'bg-transparent text-[#1E96FC] hover:customer_active_bg hover:text-white';
    const activeStyles = 'customer_active_bg text-white';

    const hatchlinginactiveStyles =
        'bg-transparent text-[#EB6622] hover:hatchling_active_bg hover:text-white';
    const hatchlingactiveStyles = 'hatchling_active_bg text-white';

    const storkinactiveStyles =
        'bg-transparent text-[#64C3D9] hover:STORK_active_bg hover:text-white';
    const storkactiveStyles = 'STORK_active_bg text-white';

    // Flags (readable + avoids TypeScript literal-comparison warnings)
    const isAuth = reqfrom === 'login' || reqfrom === 'signup';
    const isBiz =
        reqfrom === 'hatchling' || reqfrom === 'stork' || reqfrom === 'customer';

    return (
        <div
            className={cn(
                'flex flex-col md:mt-16  gap-6',
                noImg && 'items-center',
                isAuth && 'mt-40 md:mt-16',
            )}>
            <Card
                className={cn(
                    'overflow-hidden !bg-white ',
                    noImg && 'w-1/2 min-w-[280px]',
                    isAuth && 'md:h-96 flex items-center justify-center',
                )}>
                <CardContent
                    className={cn(
                        'grid p-0',
                        !noImg && 'md:grid-cols-2',
                        isAuth && '!w-full md:grid-cols-1',
                    )}>
                    {/* LEFT column */}
                    <section className='p-6 md:p-8 flex flex-col gap-6 md:!py-20 items-center justify-center'>
                        <CardHeader className='items-center text-center p-0'>
                            <CardTitle className='text-[#003780] font-semibold text-lg'>
                                {title}
                            </CardTitle>

                            {description && (
                                <CardDescription className='text-[#71717A]'>
                                    {description}
                                </CardDescription>
                            )}

                            {subtitle && (
                                <p className='mt-1 text-xs text-muted-foreground'>
                                    {subtitle}
                                </p>
                            )}
                        </CardHeader>

                        {/* Login/Signup – the three mini cards */}
                        {isAuth && (
                            <div
                                className='
                  !h-full md:h-[215px] rounded-[20px] !w-full bg-  overflow-hidden
                  flex flex-col md:flex-row justify-center md:justify-around items-center gap-4 px-5 md:mb-5
                '>
                                {/* Card 1: customer */}
                                <div className='relative rounded-[12px] p-[4px]'>
                                    <div className='flex items-start gap-[12px]'>
                                        <div className='md:flex-1 flex flex-col items-center justify-center md:items-start bg-green-00'>
                                            <div
                                                className='
                          !w-[186px] h-[108px] shrink-0 rounded-[10px]
                          bg-whit flex items-center justify-center bg-red-00 md:justify-start overflow-hidden
                        '>
                                                <Image
                                                    src={customer_login}
                                                    alt='Customer Service'
                                                    className='max-w-full h-auto'
                                                    priority
                                                />
                                            </div>

                                            <p className='manage_update_text_343785 flex text-center md:text-left max-w-[236px]'>
                                                Manage, Update policies through
                                                your dedicated Self Services
                                                Portal
                                            </p>

                                            <div className='flex gap-2'>
                                                {/* Login (active by default) */}
                                                <Link
                                                    href={`/login/customer?redirect=${redirect}`}
                                                    className={cn(
                                                        baseBtn,
                                                        activeCta === 'login'
                                                            ? activeStyles
                                                            : inactiveStyles,
                                                    )}
                                                    onMouseEnter={() =>
                                                        setActiveCta('login')
                                                    }
                                                    onFocus={() =>
                                                        setActiveCta('login')
                                                    }
                                                    onClick={() =>
                                                        setActiveCta('login')
                                                    }>
                                                    login
                                                    <span
                                                        className={cn(
                                                            'ml-[8px] bg-red-00 inline-flex items-center justify-center h-full overflow-hidden transition-all duration-300',
                                                            // show arrow if active OR on hover
                                                            activeCta ===
                                                                'login'
                                                                ? 'w-[22px] opacity-100'
                                                                : 'w-0 opacity-0 group-hover:w-[22px] group-hover:opacity-100',
                                                        )}>
                                                        <Image
                                                            src={loginvector}
                                                            alt='arrow'
                                                            className='w-[180px] h-auto'
                                                            priority
                                                        />
                                                    </span>
                                                </Link>

                                                {/* Signup */}
                                                <Link
                                                    href={`/signup/customer?redirect=${redirect}`}
                                                    className={cn(
                                                        baseBtn,
                                                        activeCta === 'signup'
                                                            ? activeStyles
                                                            : inactiveStyles,
                                                    )}
                                                    onMouseEnter={() =>
                                                        setActiveCta('signup')
                                                    }
                                                    onFocus={() =>
                                                        setActiveCta('signup')
                                                    }
                                                    onClick={() =>
                                                        setActiveCta('signup')
                                                    }>
                                                    Signup
                                                    <span
                                                        className={cn(
                                                            'ml-[8px] inline-flex items-center justify-center h-full overflow-hidden transition-all duration-300',
                                                            activeCta ===
                                                                'signup'
                                                                ? 'w-[22px] opacity-100'
                                                                : 'w-0 opacity-0 group-hover:w-[22px] group-hover:opacity-100',
                                                        )}>
                                                        <Image
                                                            src={loginvector}
                                                            alt='arrow'
                                                            className='w-[180px] h-auto'
                                                            priority
                                                        />
                                                    </span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Card 2: hatchling */}
                                <div className='relative rounded-[12px] p-[4px]'>
                                    <div className='flex bg-red-00 items-start gap-[12px]'>
                                        <div className='md:flex-1 flex flex-col items-center justify-center md:items-start'>
                                            <div
                                                className='
                        !w-[186px] h-[108px] shrink-0 rounded-[10px]
                        bg-whit flex items-center justify-center bg-red-00 md:justify-start overflow-hidden
                        '>
                                                <Image
                                                    src={hetch}
                                                    alt='Hatchling Service'
                                                    className='max-w-full h-auto'
                                                    priority
                                                />
                                            </div>

                                            <p className='manage_update_text_343785 max-w-[236px] flex text-center md:text-left'>
                                                Manage, Update policies through
                                                your dedicated Self Services
                                                Portal
                                            </p>

                                            <div className='flex gap-2'>
                                                {/* Login (active by default) */}
                                                <Link
                                                    href={`/login/hatchling?redirect=${redirect}`}
                                                    className={cn(
                                                        baseBtn,
                                                        hatchlingactiveCta ===
                                                            'login'
                                                            ? hatchlingactiveStyles
                                                            : hatchlinginactiveStyles,
                                                    )}
                                                    onMouseEnter={() =>
                                                        setHatchlingactiveCta(
                                                            'login',
                                                        )
                                                    }
                                                    onFocus={() =>
                                                        setHatchlingactiveCta(
                                                            'login',
                                                        )
                                                    }
                                                    onClick={() =>
                                                        setHatchlingactiveCta(
                                                            'login',
                                                        )
                                                    }>
                                                    login
                                                    <span
                                                        className={cn(
                                                            'ml-[8px] bg-red-00 inline-flex items-center justify-center h-full overflow-hidden transition-all duration-300',
                                                            // show arrow if active OR on hover
                                                            hatchlingactiveCta ===
                                                                'login'
                                                                ? 'w-[22px] opacity-100'
                                                                : 'w-0 opacity-0 group-hover:w-[22px] group-hover:opacity-100',
                                                        )}>
                                                        <Image
                                                            src={loginvector}
                                                            alt='arrow'
                                                            className='w-[180px] h-auto'
                                                            priority
                                                        />
                                                    </span>
                                                </Link>

                                                {/* Signup */}
                                                <Link
                                                    href={`/signup/hatchling?redirect=${redirect}`}
                                                    className={cn(
                                                        baseBtn,
                                                        hatchlingactiveCta ===
                                                            'signup'
                                                            ? hatchlingactiveStyles
                                                            : hatchlinginactiveStyles,
                                                    )}
                                                    onMouseEnter={() =>
                                                        setHatchlingactiveCta(
                                                            'signup',
                                                        )
                                                    }
                                                    onFocus={() =>
                                                        setHatchlingactiveCta(
                                                            'signup',
                                                        )
                                                    }
                                                    onClick={() =>
                                                        setHatchlingactiveCta(
                                                            'signup',
                                                        )
                                                    }>
                                                    Signup
                                                    <span
                                                        className={cn(
                                                            'ml-[8px] inline-flex items-center justify-center h-full overflow-hidden transition-all duration-300',
                                                            hatchlingactiveCta ===
                                                                'signup'
                                                                ? 'w-[22px] opacity-100'
                                                                : 'w-0 opacity-0 group-hover:w-[22px] group-hover:opacity-100',
                                                        )}>
                                                        <Image
                                                            src={loginvector}
                                                            alt='arrow'
                                                            className='w-[180px] h-auto'
                                                            priority
                                                        />
                                                    </span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Card 3: stork */}
                                <div className='relative rounded-[12px] p-[4px]'>
                                    <div className='flex items-start gap-[12px]'>
                                        <div className='md:flex-1 flex flex-col items-center justify-center md:items-start bg-green-00'>
                                            <div
                                                className='
                        !w-[186px] h-[108px] shrink-0 rounded-[10px]
                        bg-whit flex items-center justify-center bg-red-00 md:justify-start overflow-hidden
                        '>
                                                <Image
                                                    src={strock}
                                                    alt='Corporate Service'
                                                    className='max-w-full h-auto'
                                                    priority
                                                />
                                            </div>

                                            <p className='manage_update_text_343785 max-w-[236px] flex text-center md:text-left'>
                                                Manage, Update policies through
                                                your dedicated Corporate
                                                Services Portal
                                            </p>

                                            <div className='flex gap-2'>
                                                {/* Login (active by default) */}
                                                <Link
                                                    href={`/login/stork?redirect=${redirect}`}
                                                    className={cn(
                                                        baseBtn,
                                                        storkactiveCta ===
                                                            'login'
                                                            ? storkactiveStyles
                                                            : storkinactiveStyles,
                                                    )}
                                                    onMouseEnter={() =>
                                                        setStorkctiveCta(
                                                            'login',
                                                        )
                                                    }
                                                    onFocus={() =>
                                                        setStorkctiveCta(
                                                            'login',
                                                        )
                                                    }
                                                    onClick={() =>
                                                        setStorkctiveCta(
                                                            'login',
                                                        )
                                                    }>
                                                    login
                                                    <span
                                                        className={cn(
                                                            'ml-[8px] bg-red-00 inline-flex items-center justify-center h-full overflow-hidden transition-all duration-300',
                                                            // show arrow if active OR on hover
                                                            storkactiveCta ===
                                                                'login'
                                                                ? 'w-[22px] opacity-100'
                                                                : 'w-0 opacity-0 group-hover:w-[22px] group-hover:opacity-100',
                                                        )}>
                                                        <Image
                                                            src={loginvector}
                                                            alt='arrow'
                                                            className='w-[180px] h-auto'
                                                            priority
                                                        />
                                                    </span>
                                                </Link>

                                                {/* Signup */}
                                                <Link
                                                    href={`/signup/stork?redirect=${redirect}`}
                                                    className={cn(
                                                        baseBtn,
                                                        storkactiveCta ===
                                                            'signup'
                                                            ? storkactiveStyles
                                                            : storkinactiveStyles,
                                                    )}
                                                    onMouseEnter={() =>
                                                        setStorkctiveCta(
                                                            'signup',
                                                        )
                                                    }
                                                    onFocus={() =>
                                                        setStorkctiveCta(
                                                            'signup',
                                                        )
                                                    }
                                                    onClick={() =>
                                                        setStorkctiveCta(
                                                            'signup',
                                                        )
                                                    }>
                                                    Signup
                                                    <span
                                                        className={cn(
                                                            'ml-[8px] inline-flex items-center justify-center h-full overflow-hidden transition-all duration-300',
                                                            storkactiveCta ===
                                                                'signup'
                                                                ? 'w-[22px] opacity-100'
                                                                : 'w-0 opacity-0 group-hover:w-[22px] group-hover:opacity-100',
                                                        )}>
                                                        <Image
                                                            src={loginvector}
                                                            alt='arrow'
                                                            className='w-[180px] h-auto'
                                                            priority
                                                        />
                                                    </span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* children (form etc.) */}
                        {children}
                    </section>

                    {/* RIGHT column:
              - If not auth page and not noImg:
                - If business page (hatchling/stork/customer): show image + text + extra descriptions
                - Else: show image-only
          */}
                    {!noImg &&
                        !isAuth &&
                        (isBiz ? (
                            <section className='relative hidden md:flex flex-col bg-muted p-5'>
                                <div>
                                    <Image
                                        src={imgSrc}
                                        alt={imgAlt}
                                        width={400}
                                        height={200}
                                        className='h-full w-full dark:brightness-[0.2] dark:grayscale object-contain'
                                    />
                                </div>

                                {subtitle && (
                                    <div className='subtitle_signin_983948534 pb-2'>
                                        {subtitle}
                                    </div>
                                )}

                                {extraDescriptions.length > 0 && (
                                    <div className='w-96 space-y-3 text-sm text-[#71717A]'>
                                        {extraDescriptions.map((d, i) => (
                                            <p
                                                className='p_text_signup_3475834'
                                                key={i}>
                                                {d}
                                                {noImg ? 'sdf' : 'fd'}
                                            </p>
                                        ))}
                                    </div>
                                )}
                            </section>
                        ) : (
                            <section className='relative hidden bg-muted md:block'>
                                <Image
                                    src={imgSrc}
                                    alt={imgAlt}
                                    width={400}
                                    height={400}
                                    className='absolute inset-0 h-full w-full dark:brightness-[0.2] dark:grayscale object-contain'
                                />
                            </section>
                        ))}
                </CardContent>
            </Card>

            <div className='text-balance text-center text-xs text-[#71717A] font-semibold [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary'>
                By clicking continue, you agree to our{' '}
                <Link href='#' className='text-[#003780] font-semibold'>
                    Terms of Service
                </Link>{' '}
                &{' '}
                <Link href='#' className='text-[#003780] font-semibold'>
                    Privacy Policy
                </Link>
                .
            </div>
        </div>
    );
}
