'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import HamburgerIcon from '../../../public/Icons/Reilverse_Assets/menubar_icon.svg';
import arrow from '../../../public/Icons/Reilverse_Assets/ArrowDown.svg';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetTitle,
    SheetTrigger,
} from '../ui/sheet';
import logo from '../../../public/Icons/Reilverse_Assets/Logo.svg';
import CallIcon from '@/assets/icons/call.svg';
import SupportIcon from '../../../public/Icons/Reilverse_Assets/Suppoer.svg';
import Link from 'next/link';
import { navLinks, dropdownLinks } from './constant';
import { cn } from '@/lib/utils';

type DropdownContext = {
    open: boolean;
    type: 'business' | 'personal';
};

const MobileNavBar = () => {
    const [open, setOpen] = useState(false);
    const [dropdown, setDropdown] = useState<DropdownContext>({
        open: false,
        type: 'business',
    });
    const onOpenChange = (arg: boolean) => {
        setOpen(arg);
    };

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

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetTrigger asChild>
                <button
                    type='button'
                    className='xl:hidden mr-3'
                    onClick={() => onOpenChange(true)}>
                    <Image
                        src={HamburgerIcon}
                        alt='hamburger'
                        className='min-w-6 min-h-6'
                    />
                </button>
            </SheetTrigger>

            <SheetContent
                className='bg-white flex flex-col gap-0 p-0 font-arboria overflow-y-auto w-[83%] max-w-[382px]'
                side='left'
                hideClose>
                <SheetTitle className='w-full px-6 py-9 h-[145px] bg-[linear-gradient(99.62deg,_rgba(30,_150,_252,_0.45)_0%,_rgba(242,_242,_242,_0.15)_98.66%)]'>
                    <span className='flex items-center gap-8 font-normal'>
                        <span className='flex-1'>
                            <Image
                                src={logo}
                                alt='rielverse'
                                className='w-[171px] h-[29.29px]'
                            />

                            <span className='text-black text-sm w-[129px] mt-1 block'>
                                Track & Policy Download
                            </span>
                        </span>

                        <Link
                                    href={isLoginIn ? '/dashboard' : '/signup'}
                                    className='w-[90px] flex items-center font-normal justify-center h-[35px] rounded-[5px] text-white text-sm bg-primary'>
                                    {isLoginIn ? 'Dashboard' : 'Sign Up'}
                                </Link>
                    </span>
                </SheetTitle>

                <SheetDescription aria-describedby={undefined} />

                <ul className='flex-grow bg-white py-[17px] px-6'>
                    {navLinks.map(({ href, label, type }) => (
                        <li
                            key={label}
                            className='cursor-pointer text-[#4A4B4B] text-base font-bold'>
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
                                    className='hover:opacity-70 py-3 block'>
                                    {label}
                                </Link>
                            ) : (
                                <ul>
                                    <li
                                        className='flex items-center gap-3 leading-none py-3 hover:opacity-70'
                                        onClick={() =>
                                            handleToggleDropdown( href as 'business' | 'personal',)
                                        }>
                                        {label}
                                        <Image src={arrow} alt='dropdown' />
                                    </li>

                                    <li
                                        className={cn(
                                            'block h-full overflow-hidden transition-all duration-300',
                                            dropdown.type === href &&
                                                dropdown.open
                                                ? 'max-h-[700px]'
                                                : 'max-h-0',
                                        )}>
                                        <div className='h-[300px] overflow-y-auto grid grid-cols-1 gap-3'>
                                            {dropdownLinks[dropdown.type].map(
                                                ({ label, href }) => (
                                                    <Link
                                                        key={label}
                                                        href={href}
                                                        className='w-fit font-medium text-sm uppercase text-primary hover:text-heading'>
                                                        {label}
                                                    </Link>
                                                ),
                                            )}
                                        </div>
                                    </li>
                                </ul>
                            )}
                        </li>
                    ))}
                </ul>

                <div className='h-[171px] relative bg-[#FAFAFA] px-6 flex flex-col justify-center'>
                    <p className='text-lg text-[#424242] font-medium'>
                        ID Assistance
                    </p>
                    <p className='text-sm text-[#737171]'>
                        We are available 24/7 to serve you better
                    </p>

                    <button
                        type='button'
                        className='w-[125px] flex items-center gap-2 mt-4 h-10 px-[18px] border border-[#DEDEDE] rounded-[5px]'>
                        <Image src={CallIcon} alt='call' /> Call
                    </button>

                    <Image
                        src={SupportIcon}
                        alt='support'
                        className='absolute -top-[26px] left-5 block size-[52px]'
                    />
                </div>
            </SheetContent>
        </Sheet>
    );
};

export default MobileNavBar;
