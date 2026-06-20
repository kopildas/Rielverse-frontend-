import Image from 'next/image';
import MailIcon from '@/assets/icons/mail.svg';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import helpIcon1 from '../../../public/Icons/Reilverse_Assets/helpIcon1.svg';
import helpIcon2 from '../../../public/Icons/Reilverse_Assets/helpIcon2.svg';
import helpIcon3 from '../../../public/Icons/Reilverse_Assets/helpIcon3.svg';
import helpIcon4 from '../../../public/Icons/Reilverse_Assets/helpIcon4.svg';

const NotificationBadge = () => {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <div className='relative max-md:hidden size-[27.7px] flex justify-center items-center rounded-full bg-slate-100 mr- cursor-pointer'>
                    <Image src={MailIcon} alt='notification' />
                    <span className='size-[5px] absolute top-0 right-[3px] bg-primary rounded-full' />
                </div>
            </PopoverTrigger>

            <PopoverContent
                className='w-[400px] mt-3 border-none bg-white gap-2 p-4 rounded-xl shadow-2xl border-t'
                align='center'>
                <div className=''>
                    <div className='text-left w-full'>
                        <p className='text-[#000] text-[14px] font-medium'>
                            How can we help you?
                        </p>
                        <p className='text-[#000] text-[12px] font-medium mt-1'>
                            Contact our support team now!
                        </p>
                        <hr className='w-[90%] mt-3' />
                    </div>

                    <div className='w-full mt-3 flex justify-between'>
                        <div className='flex w-[45%] items-center gap-1 justify-start'>
                            <div>
                                <Image
                                    className='w-[30px]'
                                    src={helpIcon1}
                                    alt='Call Center'
                                    width={30}
                                    height={30}
                                />
                            </div>
                            <div className='text-left'>
                                <p className='text-[#000] text-[10px]'>
                                    Call Center
                                </p>
                                <p className='text-primary text-[12px] font-medium'>
                                +855 76 821 5735
                                </p>
                                <p className='text-primary text-[12px] font-medium'>
                                +855 76 823 4427
                                </p>
                            </div>
                        </div>
                        <div className='flex w-[55%] items-center gap-1 justify-start'>
                            <div>
                                <Image
                                    className='w-[30px]'
                                    src={helpIcon2}
                                    alt='Email'
                                    width={30}
                                    height={30}
                                />
                            </div>
                            <div className='text-left'>
                                <p className='text-[#000] text-[10px]'>Email</p>
                                <p className='text-primary text-[12px] font-medium'>
                                rielverse@worldbridgeins.com
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className='w-full mt-7 flex justify-between'>
                        <div className='flex w-[45%] items-center gap-1 justify-start'>
                            <div>
                                <Image
                                    className='w-[30px]'
                                    src={helpIcon4}
                                    alt='Support Ticket'
                                    width={30}
                                    height={30}
                                />
                            </div>
                            <div className='text-left'>
                                <p className='text-[#000] text-[10px]'>
                                    Open a support ticket
                                </p>
                                <p className='text-primary text-[12px] font-medium'>
                                    Submit a request
                                </p>
                                <p className='text-[#000] text-[10px]'>
                                    Anytime 24/7
                                </p>
                            </div>
                        </div>
                        <div className='flex w-[55%] items-center gap-1 justify-start'>
                            <div>
                                <Image
                                    className='w-[30px]'
                                    src={helpIcon3}
                                    alt='WhatsApp'
                                    width={30}
                                    height={30}
                                />
                            </div>
                            <div className='text-left'>
                                <p className='text-[#000] text-[10px]'>
                                    WhatsApp
                                </p>
                                <p className='text-primary text-[12px] font-medium'>
                                +855 76 821 5735
                                </p>
                                <p className='text-primary text-[12px] font-medium'>
                                +855 76 823 4427
                                </p>
                                <p className='text-[#000] text-[10px]'>
                                    This is a chat-only number
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    );
};

export default NotificationBadge;
