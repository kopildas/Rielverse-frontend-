'use client';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import msg from '../../../public/Icons/Reilverse_Assets/msg.svg';
import userIcon from '../../../public/Icons/Reilverse_Assets/userIcon.svg';
import Link from 'next/link';
import Image from 'next/image';
import logo from '../../../public/Icons/Reilverse_Assets/Logo.svg';
import call from '../../../public/Icons/Reilverse_Assets/Call.svg';
import suppoer from '../../../public/Icons/Reilverse_Assets/Suppoer.svg';
import arrow from '../../../public/Icons/Reilverse_Assets/ArrowDown.svg';
import girl from '../../../public/Icons/Reilverse_Assets/image 20.svg';
import myAccountImg from '../../../public/Icons/Reilverse_Assets/vectorMyAccount.svg';
import myAccountImg2 from '../../../public/Icons/Reilverse_Assets/vectorMyAccount2.svg';
import menu from '../../../public/Icons/Reilverse_Assets/menubar_icon.svg';
import myAccountImg3 from '../../../public/Icons/Reilverse_Assets/vectorMyAccount3.svg';
import helpIcon1 from '../../../public/Icons/Reilverse_Assets/helpIcon1.svg';
import hetch from '../../../public/Images/Group 1000001843.svg';
import strock from '../../../public/Images/Group 1000001842.svg';
import loginboxlogo from '../../../public/Images/Group_1.svg';
import loginvector from '../../../public/Images/login_vector.svg';
import helpIcon2 from '../../../public/Icons/Reilverse_Assets/helpIcon2.svg';
import helpIcon3 from '../../../public/Icons/Reilverse_Assets/helpIcon3.svg';
import helpIcon4 from '../../../public/Icons/Reilverse_Assets/helpIcon4.svg';
import { NAV_LINKS, BUSINESS_LINKS, PERSONAL_LINKS } from '@/utils/constants';
import GoogleTranslate from './GoogleTranslate';
import { IoIosArrowForward } from 'react-icons/io';
// import { motion } from 'framer-motion';
import { useAuthStore } from '@/store/authStore';
import dynamic from 'next/dynamic';
import { cn } from '@/lib/utils';
import LanguageSelect from './language-select';
import { navLinks, dropdownLinks } from './constant';
import NotificationBadge from './notification-badge';
import MobileNavBar from './mobile-nav-bar';
import RielInterceptor from '@/lib/interceptor';
import { ToastError } from '../ui/custom/toast';

interface NavLink {
    to: string;
    title: string;
    linkName?: string;
    classList?: string;
}

interface Props {
    NAV_LINKS: NavLink[];
    personalLinks: NavLink[];
    businessLinks: NavLink[];
    logo: string;
    arrow: string;
    girl: string;
    msg: string;
    userIcon: string;
    helpIcons: string[];
    myAccountImgs: string[];
}

type DropdownContext = {
    open: boolean;
    type: 'business' | 'personal';
};

const HeaderComponent = ({ className }: { className?: string }) => {
    const router = useRouter();
    const [scrollCount, setScrollCount] = useState(0);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [dropdownOpen2, setDropdownOpen2] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [unHide, setUnHide] = useState(false);
    const [isUser, setIsUser] = useState(false);
    const [unHideMsg, setUnHideMsg] = useState(false);
    const [isToken, setIsToken] = useState<string | null>(null);
    const [showPartnerPanel, setShowPartnerPanel] = useState(false);


    useEffect(() => {
        async function validate() {
            const response = await RielInterceptor.post<{ user: boolean }>(
                '/api/auth/observer',
                {},
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`,
                    },
                },
            );

            // pull user out of response.data
            const { user } = response.data;
            setIsUser(user);
        }
        setIsToken(localStorage.getItem('token'));
        validate();
    }, []);

    const loginLink = useMemo(() => (!isToken ? '/login' : '#'), [isToken]);

    function unHideHandleMsg(value: boolean) {
        setUnHideMsg(true);
    }
    const showLoginModal = () => {
        setIsLoginModalOpen(true);
    };

    const dropdownOpenHandler = () => setDropdownOpen(true);
    const dropdownCloseHandler = () => setDropdownOpen(false);
    const dropdownOpenHandler2 = () => setDropdownOpen2(true);
    const dropdownCloseHandler2 = () => setDropdownOpen2(false);

    const handleScroll = () => {
        setScrollCount(window.scrollY);
    };
    const handleAgentControl = () => {
        //     ToastError('Agent is not activated. Please contact authority.');
        handleLogout();
    };

    const handleClick = (item: { routeUrl: string }) => {
        window.scrollTo(0, 0);
        router.push(item.routeUrl);
    };

    const handleLogout = () => {
        // Clear localStorage items
        if (typeof window !== 'undefined') {
            localStorage.removeItem('id');
            localStorage.removeItem('token');
            localStorage.removeItem('userId');
            localStorage.removeItem('user_email');
        }

        // Clear cookies
        const isProduction = process.env.NEXT_PUBLIC_NODE_ENV === 'production';
        const domain = isProduction ? '.yourdomain.com' : 'localhost';

        document.cookie = `token=; path=/; ${domain}expires=Thu, 01 Jan 1970 00:00:00 UTC`;
        document.cookie = `user_email=; path=/; ${domain}expires=Thu, 01 Jan 1970 00:00:00 UTC`;

        // Clear auth store
        const { setToken, setEmail, setUserId, setId } =
            useAuthStore.getState();
        setToken('');
        setEmail('');
        setUserId('');
        setId('');

        setIsToken(null);

        // router.refresh();
        // Redirect to login
        window.location.href = '/login';
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // My code
    const [show, setShow] = useState(false);
    useEffect(() => {
        let timer: ReturnType<typeof setTimeout>;
        const updateHeight = (event: Event) => {
            clearTimeout(timer);
            timer = setTimeout(() => {
                const height = (event?.target as any)?.defaultView?.pageYOffset;
                setShow(height > 0);
            }, 5);
        };

        window.onscroll = updateHeight;

        return () => {
            window.onscroll = null;
        };
    }, []);

    const [dropdown, setDropdown] = useState<DropdownContext>({
        open: false,
        type: 'business',
    });

    const handleToggleDropdown = (type: 'business' | 'personal') => {
        setDropdown((prevS) => ({
            type,
            open: prevS.type === type ? !prevS.open : true,
        }));
    };

    const isLoginIn = useMemo(() => {
        const cookies = document.cookie.split('; ').reduce(
            (acc, cookie) => {
                const [key, value] = cookie.split('=');
                acc[key] = value;
                return acc;
            },
            {} as Record<string, string>,
        );

        return !!cookies?.token;
    }, []);

    const [backgroundColorTrack, setBackgroundColorTrack] = useState(1);
    const backgoundcolorChange = (track: number) => {
        setBackgroundColorTrack(track);
    };

    return (
        <header className='w-full sticky z-50 top-0 px-4  !bg- sm:px-5 md:px-8 py-4 md:py-8 font-arboria'>
            <nav
                className={cn(
                    'max-w-[1174px] mx-auto transition-all duration-200 rounded-[28px]',
                    show || dropdown.open
                        ? 'bg-white px-4 nav-shadow border-[0.5px]'
                        : 'bg-transparent px-0',
                    className,
                )}>
                <div className='w-full flex items-center font-medium h-14'>
                    <MobileNavBar />

                    <Link href='/' className='block w-fit'>
                        <Image
                            src={logo}
                            alt='rielverse'
                            className='max-lg:w-[80%] max-lg:w-max-[130px] lg:h-[60%]'
                        />
                        <span className='sr-only'>home</span>
                    </Link>
                    <ul className='max-xl:hidden flex-1 flex gap-3 items-center justify-around text-sm text-primary pl-8 pr-14'>
                        {navLinks.map(({ href, label, type }) => (
                            <li key={label} className='cursor-pointer'>
                                {type === 'blog' ? (
                                    <a
                                        href={
                                            href === '/blog'
                                                ? 'https://blog.rielverse.com'
                                                : href
                                        }
                                        target={
                                            href === '/blog'
                                                ? '_blank'
                                                : undefined
                                        }
                                        rel={
                                            href === '/blog'
                                                ? 'noopener noreferrer'
                                                : undefined
                                        }
                                        className='hover:opacity-70'>
                                        {label}
                                    </a>
                                ) : type === 'link' ? (
                                    <Link
                                        href={href}
                                        className='hover:opacity-70'>
                                        {label}
                                    </Link>
                                ) : (
                                    <span
                                        className='flex items-center gap-1 hover:opacity-70'
                                        onClick={() =>
                                            handleToggleDropdown(
                                                href as 'business' | 'personal',
                                            )
                                        }>
                                        {label}{' '}
                                        <Image src={arrow} alt='dropdown' />
                                    </span>
                                )}
                            </li>
                        ))}
                    </ul>
                    <div className='flex items-center justify-end gap-1 text-sm ml-auto'>
                        {/* {!isLoginIn && (
                            <Link
                                href='/login'
                                className='text-primary block min-w-max max-md:text-xs uppercase hover:opacity-70 max-md:pr-2 max-lg:pr-5'>
                                Sign in
                            </Link>
                        )} */}
                        {/* <LanguageSelect /> */}
                        <NotificationBadge />
                        <GoogleTranslate />
                        {
                            // clearly group your boolean logic
                            (isUser && isToken) || (!isToken && !isUser) ? (
                                <div className='hidden md:block'>
                                    <div>
                                        {isLoginIn ? (
                                            <Link
                                                href={
                                                    isLoginIn
                                                        ? '/dashboard'
                                                        : '/signup'
                                                }
                                                className={`text-primary block min-w-max max-md:text-xs uppercase hover:opacity-70 max-md:pr-2 max-lg:pr-5 ${backgroundColorTrack === 1 ? 'bg-[#1E96FC] rounded-lg py-3 px-4 text-white' : 'bg-white py-3 px-4 !text-black'} transition-all duration-200 ease-in-out`}>
                                                {isLoginIn
                                                    ? 'Dashboard'
                                                    : 'Sign Up'}
                                            </Link>
                                        ) : (
                                            <div className='flex flex-col items-start mt-3'>
                                            <div className='hidden md:flex border border-[#1E96FC] bg-red-00 gap-2 rounded-lg px-2 py-2'>
                                                <Link
                                                    href='/login/customer'
                                                    onMouseMove={() =>
                                                        {setBackgroundColorTrack(1)
                                                        setShowPartnerPanel(false)}
                                                    }
                                                    // onMouseLeave={() => setShowPartnerPanel(false)}
                                                    className={`text-primary flex gap-2 items-center justify-center min-w-max max-md:text-xs uppercase hover:opacity-70 max-md:pr-2 max-lg:pr-5 ${
                                                        backgroundColorTrack === 1
                                                            ? 'bg-[#1E96FC] rounded-lg py-1 px-4 text-white'
                                                            : 'bg-white py-1 px-4 text-black'
                                                    } transition-all duration-200 ease-in-out`}>
                                                    <svg
                                                        width='16'
                                                        height='16'
                                                        viewBox='0 0 16 16'
                                                        fill='none'
                                                        xmlns='http://www.w3.org/2000/svg'
                                                        className='text-inherit'
                                                        aria-hidden='true'>
                                                        <circle
                                                            cx='7.99992'
                                                            cy='3.99992'
                                                            r='2.66667'
                                                            stroke='currentColor'
                                                        />
                                                        <path
                                                            d='M9.99992 13.7435C9.39375 13.908 8.71565 14.0001 7.99992 14.0001C5.42259 14.0001 3.33325 12.8062 3.33325 11.3334C3.33325 9.86066 5.42259 8.66675 7.99992 8.66675C10.5772 8.66675 12.6666 9.86066 12.6666 11.3334C12.6666 11.5636 12.6155 11.787 12.5196 12.0001'
                                                            stroke='currentColor'
                                                            strokeLinecap='round'
                                                        />
                                                    </svg>
            
                                                    <p>Customer</p>
                                                </Link>
            
            <div
              className="relative"
              onMouseEnter={() => {
                setBackgroundColorTrack(2);
                setShowPartnerPanel(true);
              }}
            //   onMouseLeave={() => setShowPartnerPanel(false)}
            >
              <div
                className={`text-primary flex gap-2 items-center justify-center min-w-max max-md:text-xs uppercase hover:opacity-70 max-md:pr-2 max-lg:pr-5 ${
                  backgroundColorTrack === 2
                    ? "bg-[#1E96FC] rounded-lg py-1 px-4 text-white"
                    : "bg-white py-1 px-4 text-black"
                } transition-all duration-200 ease-in-out`}
              >
                <svg
                  width="17"
                  height="13"
                  viewBox="0 0 17 13"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-inherit"
                  aria-hidden="true"
                >
                  <circle cx="6.37492" cy="4.37492" r="1.41667" stroke="currentColor" strokeWidth="0.5" />
                  <path d="M9.20841 8.62492C9.20841 9.40732 9.20841 10.0416 6.37508 10.0416C3.54175 10.0416 3.54175 9.40732 3.54175 8.62492C3.54175 7.84252 4.81027 7.20825 6.37508 7.20825C7.93989 7.20825 9.20841 7.84252 9.20841 8.62492Z" stroke="currentColor" strokeWidth="0.5" />
                  <path d="M15.5834 6.49992C15.5834 9.17121 15.5834 10.5069 14.7535 11.3367C13.9237 12.1666 12.588 12.1666 9.91675 12.1666H7.08341C4.41212 12.1666 3.07648 12.1666 2.24661 11.3367C1.41675 10.5069 1.41675 9.17121 1.41675 6.49992C1.41675 3.82863 1.41675 2.49298 2.24661 1.66312C3.07648 0.833252 4.41212 0.833252 7.08341 0.833252H9.91675C12.588 0.833252 13.9237 0.833252 14.7535 1.66312C15.0862 1.99575 15.2855 2.40965 15.4049 2.95825" stroke="currentColor" strokeLinecap="round" />
                  <path d="M13.4583 6.5L10.6249 6.5" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" />
                  <path d="M13.4583 4.375H9.91659" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" />
                  <path d="M13.4583 8.625H11.3333" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" />
                </svg>
                <p>Partnership</p>
              </div>
            
            
              {showPartnerPanel && (
              <div
                onMouseEnter={() => {
                  setBackgroundColorTrack(2);
                  setShowPartnerPanel(true);
                }}
                onMouseLeave={() => setShowPartnerPanel(false)}
                className="absolute -right-3 top-full mt-6 z-[60]"
                role="dialog"
                aria-label="Partnership login options"
              >
                {/* POPover container — tuned to comp */}
                <div
                  className="
                    w-[700px] h-[205px]
                    rounded-[20px] bg-white
                    border border-[#E8F0FA]
                    shadow-[0_12px_32px_rgba(16,24,40,0.12)]
                    overflow-hidden
                    flex gap-2
                  "
                >
                  {/* LEFT watermark column */}
                  <div className="">
                    <div className="  opacity-[0.16] select-none pointer-events-none">
                      {/* Use your brand mark/vector here */}
                      <Image
                        src={loginboxlogo}          // big brand watermark
                        alt="Brand watermark"
                        width={180}
                        height={120}
                        className="w-[180px] h-auto"
                        priority
                      />
                    </div>
                  </div>
            
                  {/* RIGHT cards column */}
                  {/* <div className="h-full grid grid-cols-2 gap-[18px] p-[18px]"> */}
                    {/* Card 1 */}
                    <div className="
                      relative rounded-[12px]
                      
                      p-[4px]
                    ">
                      <div className="flex items-start gap-[12px]">
                        <div className="flex-1">
                                      {/* Illustration box */}
                        <div className="
                          w-[116px] h-[88px] shrink-0
                          rounded-[10px]
                          bg-[#ffffffb]
                          
                          flex items-center justify-center overflow-hidden
                        ">
            <div>
            <Image
                            src={hetch}
                            alt="Corporate Service"
                            className="max-w-full h-auto"
                            priority
                          />
            </div>
            
                        </div>
                          
                          <p className="manage_update_text_343785 max-w-[236px]">
                            Manage, Update policies through your dedicated Self Services Portal
                          </p>
            
                          {/* LOGIN pill (exact sizing + chevron capsule) */}
                          <Link
                            href="/login/hatchling"
                            className="
                              mt-[10px] inline-flex items-center
                              h-[24px] pl-[10px] pr-[6px]
                              text-[10px] font-semibold tracking-[0.02em]
                              rounded-[6px] bg-[#1E96FC] text-white
                              shadow-[0_1px_2px_rgba(0,0,0,0.06)]
                            "
                          >
                            LOGIN
                            <span className="ml-[8px] inline-flex items-center justify-center w-[22px] h-full">
                            <Image
                        src={loginvector}          // big brand watermark
                        alt="Brand watermark"
                        width={180}
                        height={120}
                        className="w-[180px] h-auto"
                        priority
                      />
                            </span>
                          </Link>
                        </div>
            
            
                      </div>
                    </div>
            
                    {/* Card 2 */}
                    <div className="
                      relative rounded-[12px]
                      
                      p-[4px]
                    ">
                      <div className="flex items-start gap-[12px]">
                        <div className="flex-1">
                           {/* Illustration box */}
                        <div className="
                          w-[116px] h-[88px] shrink-0
                          rounded-[10px]
                          bg-[#ffffffb]
                          
                          flex items-center justify-center overflow-hidden
                        ">
            <div>
            <Image
                            src={strock}
                            alt="Corporate Service"
                            className="max-w-full h-auto"
                            priority
                          />
            </div>
            
                        </div>
                          
                          <p className=" manage_update_text_343785  max-w-[236px]">
                            Manage, Update policies through your dedicated Corporate Services Portal
                          </p>
            
                          <Link
                            href="/login/stork"
                            className="
                              mt-[10px] inline-flex items-center
                              h-[24px] pl-[10px] pr-[6px]
                              text-[10px] font-semibold tracking-[0.02em]
                              rounded-[6px] bg-[#1E96FC] text-white
                              shadow-[0_1px_2px_rgba(0,0,0,0.06)]
                            "
                          >
                            LOGIN
                            <span className="ml-[8px] inline-flex items-center justify-center w-[22px] h-full">
                            <Image
                        src={loginvector}          // big brand watermark
                        alt="Brand watermark"
                        width={180}
                        height={120}
                        className="w-[180px] h-auto"
                        priority
                      />
                            </span>
                          </Link>
                        </div>
            
                        
                      </div>
                    </div>
            
                  {/* </div> */}
                </div>
              </div>
            )}
            
            
            </div>
                                            </div>
                                            <p className='claim_rnew_manage_754827 mt-1 hidden md:block'>Claim, renew, manage & more</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ) : isToken && !isUser ? (
                                <div className='flex flex-col items-start mt-3'>
                                <div className='hidden md:flex border border-[#1E96FC] bg-red-00 gap-2 rounded-lg px-2 py-2'>
                                    <Link
                                        href='/login/customer'
                                        onMouseMove={() =>
                                            {setBackgroundColorTrack(1)
                                            setShowPartnerPanel(false)}
                                        }
                                        // onMouseLeave={() => setShowPartnerPanel(false)}
                                        className={`text-primary flex gap-2 items-center justify-center min-w-max max-md:text-xs uppercase hover:opacity-70 max-md:pr-2 max-lg:pr-5 ${
                                            backgroundColorTrack === 1
                                                ? 'bg-[#1E96FC] rounded-lg py-1 px-4 text-white'
                                                : 'bg-white py-1 px-4 text-black'
                                        } transition-all duration-200 ease-in-out`}>
                                        <svg
                                            width='16'
                                            height='16'
                                            viewBox='0 0 16 16'
                                            fill='none'
                                            xmlns='http://www.w3.org/2000/svg'
                                            className='text-inherit'
                                            aria-hidden='true'>
                                            <circle
                                                cx='7.99992'
                                                cy='3.99992'
                                                r='2.66667'
                                                stroke='currentColor'
                                            />
                                            <path
                                                d='M9.99992 13.7435C9.39375 13.908 8.71565 14.0001 7.99992 14.0001C5.42259 14.0001 3.33325 12.8062 3.33325 11.3334C3.33325 9.86066 5.42259 8.66675 7.99992 8.66675C10.5772 8.66675 12.6666 9.86066 12.6666 11.3334C12.6666 11.5636 12.6155 11.787 12.5196 12.0001'
                                                stroke='currentColor'
                                                strokeLinecap='round'
                                            />
                                        </svg>

                                        <p>Customer</p>
                                    </Link>

<div
  className="relative"
  onMouseEnter={() => {
    setBackgroundColorTrack(2);
    setShowPartnerPanel(true);
  }}
//   onMouseLeave={() => setShowPartnerPanel(false)}
>
  <div
    className={`text-primary flex gap-2 items-center justify-center min-w-max max-md:text-xs uppercase hover:opacity-70 max-md:pr-2 max-lg:pr-5 ${
      backgroundColorTrack === 2
        ? "bg-[#1E96FC] rounded-lg py-1 px-4 text-white"
        : "bg-white py-1 px-4 text-black"
    } transition-all duration-200 ease-in-out`}
  >
    <svg
      width="17"
      height="13"
      viewBox="0 0 17 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-inherit"
      aria-hidden="true"
    >
      <circle cx="6.37492" cy="4.37492" r="1.41667" stroke="currentColor" strokeWidth="0.5" />
      <path d="M9.20841 8.62492C9.20841 9.40732 9.20841 10.0416 6.37508 10.0416C3.54175 10.0416 3.54175 9.40732 3.54175 8.62492C3.54175 7.84252 4.81027 7.20825 6.37508 7.20825C7.93989 7.20825 9.20841 7.84252 9.20841 8.62492Z" stroke="currentColor" strokeWidth="0.5" />
      <path d="M15.5834 6.49992C15.5834 9.17121 15.5834 10.5069 14.7535 11.3367C13.9237 12.1666 12.588 12.1666 9.91675 12.1666H7.08341C4.41212 12.1666 3.07648 12.1666 2.24661 11.3367C1.41675 10.5069 1.41675 9.17121 1.41675 6.49992C1.41675 3.82863 1.41675 2.49298 2.24661 1.66312C3.07648 0.833252 4.41212 0.833252 7.08341 0.833252H9.91675C12.588 0.833252 13.9237 0.833252 14.7535 1.66312C15.0862 1.99575 15.2855 2.40965 15.4049 2.95825" stroke="currentColor" strokeLinecap="round" />
      <path d="M13.4583 6.5L10.6249 6.5" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" />
      <path d="M13.4583 4.375H9.91659" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" />
      <path d="M13.4583 8.625H11.3333" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" />
    </svg>
    <p>Partnership</p>
  </div>


  {showPartnerPanel && (
  <div
    onMouseEnter={() => {
      setBackgroundColorTrack(2);
      setShowPartnerPanel(true);
    }}
    onMouseLeave={() => setShowPartnerPanel(false)}
    className="absolute -right-3 top-full mt-6 z-[60]"
    role="dialog"
    aria-label="Partnership login options"
  >
    {/* POPover container — tuned to comp */}
    <div
      className="
        w-[700px] h-[205px]
        rounded-[20px] bg-white
        border border-[#E8F0FA]
        shadow-[0_12px_32px_rgba(16,24,40,0.12)]
        overflow-hidden
        flex gap-2
      "
    >
      {/* LEFT watermark column */}
      <div className="">
        <div className="  opacity-[0.16] select-none pointer-events-none">
          {/* Use your brand mark/vector here */}
          <Image
            src={loginboxlogo}          // big brand watermark
            alt="Brand watermark"
            width={180}
            height={120}
            className="w-[180px] h-auto"
            priority
          />
        </div>
      </div>

      {/* RIGHT cards column */}
      {/* <div className="h-full grid grid-cols-2 gap-[18px] p-[18px]"> */}
        {/* Card 1 */}
        <div className="
          relative rounded-[12px]
          
          p-[4px]
        ">
          <div className="flex items-start gap-[12px]">
            <div className="flex-1">
                          {/* Illustration box */}
            <div className="
              w-[116px] h-[88px] shrink-0
              rounded-[10px]
              bg-[#ffffffb]
              
              flex items-center justify-center overflow-hidden
            ">
<div>
<Image
                src={hetch}
                alt="Corporate Service"
                className="max-w-full h-auto"
                priority
              />
</div>

            </div>
              
              <p className="manage_update_text_343785 max-w-[236px]">
                Manage, Update policies through your dedicated Self Services Portal
              </p>

              {/* LOGIN pill (exact sizing + chevron capsule) */}
              <Link
                href="/login/hatchling"
                className="
                  mt-[10px] inline-flex items-center
                  h-[24px] pl-[10px] pr-[6px]
                  text-[10px] font-semibold tracking-[0.02em]
                  rounded-[6px] bg-[#1E96FC] text-white
                  shadow-[0_1px_2px_rgba(0,0,0,0.06)]
                "
              >
                LOGIN
                <span className="ml-[8px] inline-flex items-center justify-center w-[22px] h-full">
                <Image
            src={loginvector}          // big brand watermark
            alt="Brand watermark"
            width={180}
            height={120}
            className="w-[180px] h-auto"
            priority
          />
                </span>
              </Link>
            </div>


          </div>
        </div>

        {/* Card 2 */}
        <div className="
          relative rounded-[12px]
          
          p-[4px]
        ">
          <div className="flex items-start gap-[12px]">
            <div className="flex-1">
               {/* Illustration box */}
            <div className="
              w-[116px] h-[88px] shrink-0
              rounded-[10px]
              bg-[#ffffffb]
              
              flex items-center justify-center overflow-hidden
            ">
<div>
<Image
                src={strock}
                alt="Corporate Service"
                className="max-w-full h-auto"
                priority
              />
</div>

            </div>
              
              <p className=" manage_update_text_343785  max-w-[236px]">
                Manage, Update policies through your dedicated Corporate Services Portal
              </p>

              <Link
                href="/login/stork"
                className="
                  mt-[10px] inline-flex items-center
                  h-[24px] pl-[10px] pr-[6px]
                  text-[10px] font-semibold tracking-[0.02em]
                  rounded-[6px] bg-[#1E96FC] text-white
                  shadow-[0_1px_2px_rgba(0,0,0,0.06)]
                "
              >
                LOGIN
                <span className="ml-[8px] inline-flex items-center justify-center w-[22px] h-full">
                <Image
            src={loginvector}          // big brand watermark
            alt="Brand watermark"
            width={180}
            height={120}
            className="w-[180px] h-auto"
            priority
          />
                </span>
              </Link>
            </div>

            
          </div>
        </div>

      {/* </div> */}
    </div>
  </div>
)}


</div>
                                </div>
                                <p className='claim_rnew_manage_754827 mt-1 hidden md:block'>Claim, renew, manage & more</p>
                                </div>
                            ) : null
                        }
                    </div>
                </div>

                {dropdown.open && (
                    <div className='w-full bg-white rounded-b-[28px] border-t-[0.7px] mb-4 mt- grid grid-cols-4 gap-x-5 gap-y-4 pt-4'>
                        {dropdownLinks[dropdown.type].map(({ label, href }) => (
                            <Link
                                key={label}
                                href={href}
                                className='w-fit font-medium text-sm uppercase text-primary hover:text-heading'>
                                {label}
                            </Link>
                        ))}
                    </div>
                )}
            </nav>
        </header>
    );
};

// Dynamic export configuration
const TheHeader = dynamic(() => Promise.resolve(HeaderComponent), {
    ssr: false,
    loading: () => <p>Loading header...</p>, // Optional loading component
});

export default TheHeader;
