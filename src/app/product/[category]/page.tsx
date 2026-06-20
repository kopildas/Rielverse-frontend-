'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import lefthead from '../../../../public/Icons/Reilverse_Assets/bg_left.svg';
import righthead from '../../../../public/Icons/Reilverse_Assets/bg_right.svg';
import Footer from '@/components/footer/Footer';
import { IoIosArrowForward } from 'react-icons/io';
import operator from '../../../../public/Icons/Reilverse_Assets/operator.svg';
import call from '../../../../public/Icons/Reilverse_Assets/support call.svg';
import mail from '../../../../public/Icons/Reilverse_Assets/mail.svg';
import couple from '../../../../public/Icons/Reilverse_Assets/couple 2.svg';
import { useSearchParams } from 'next/navigation';
import { BUSINESS_CATEGORIES, CATEGORIES } from '@/utils/constants';
import TheHeader from '@/components/landingPage/the-header';

export default function Page() {
  const [heading, setHeading] = useState('');
  const [description, setDescription] = useState('');
  const normalizeText = (slug: string) => {
    return slug
      .replace(/_/g, ' ') // Replace underscores with spaces
      .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize first letter of each word
  };
  useEffect(() => {
    const urlParts = window.location.href.split('/');
    const slug = urlParts[urlParts.length - 1];
    const normal = normalizeText(slug);
    const data = [...CATEGORIES,...BUSINESS_CATEGORIES];

    // const heading =
    const heading =
      data.find((item) => item.card_title.toLowerCase() === normal.toLowerCase())?.heading ||
      'Heading';
    const description =
      data.find((item) => item.card_title.toLowerCase() === normal.toLowerCase())?.description ||
      'Description';
    setDescription(description);
    setHeading(heading);
  }, []);
  return (
    <>
      <Image className='absolute left-0 top-0' src={lefthead} alt='lefthead' />
      <Image
        className='absolute right-0 top-0'
        src={righthead}
        alt='righthead'
      />
      <TheHeader />
      <div className='w-full flex justify-center pt-4 md:pt-8 px-4 md:px-8 sm:px-2 lg:px-16 min-h-creen mb-10'>
        <div className='w-full max-w-[1200px] bg-gradient-to-b from-[#1A45D6] to-white rounded-[10px] p-[1px] z-10'>
          <div className='flex w-full justify-between flex-col gap-3 lg:flex-row h-ful mb- mt- overflow-hidden p-6 bg-white rounded-[11px]'>
            {/* Left Section */}
            <div className='flex-3 w-full flex flex-col items-start'>
              <p className='text-[#13519C] text-[24px] font-semibold'>
                {heading}
              </p>
              <span className='text-[#717171] font-normal text-[14px] mt-2'>
                {description}
              </span>

              <div className='w-full  mt-10'>
                <form>
                  <div className='grid grid-cols-1 md:grid-cols-2 w-full gap-10'>
                    <div>
                      <input
                        className='w-full border-b-2 border-[#1A45D6] outline-0 bg-transparent pl-4 pb-1 mt-2 rounded-b-md text-[#8D8D8D] placeholder-[#8D8D8D]'
                        type='text'
                        name='firstName'
                        placeholder='First Name'
                      />
                    </div>
                    <div>
                      <input
                        className='w-full border-b-2 border-[#1A45D6] outline-0 bg-transparent pb-1 pl-4 mt-2 rounded-b-md text-[#8D8D8D] placeholder-[#8D8D8D]'
                        type='text'
                        name='lastName'
                        placeholder='Last Name'
                      />
                    </div>
                    <div>
                      <input
                        className='w-full border-b-2 border-[#1A45D6] outline-0 bg-transparent pb-1 pl-4 mt-2 rounded-b-md text-[#8D8D8D] placeholder-[#8D8D8D]'
                        type='email'
                        name='email'
                        placeholder='example@email.com'
                      />
                    </div>
                    <div>
                      <input
                        className='w-full border-b-2 border-[#1A45D6] outline-0 bg-transparent pb-1 pl-4 mt-2 rounded-b-md text-[#8D8D8D] placeholder-[#8D8D8D]'
                        type='tel'
                        name='phoneNumber'
                        placeholder='Phone'
                      />
                    </div>
                  </div>
                </form>
              </div>

              <div className='overflow-hidden w-[180px] h-10 flex pl-7 items-center self-start rounded-xl text-[11px] text-white font-semibold bg-[#1E96FC] relative mt-8 cursor-pointer'>
                <span className='font-normal uppercase'>SEND</span>
                <IoIosArrowForward className='text-[150px] absolute -right-8 opacity-40' />
              </div>

              <div className='flex items-center gap-4 mt-6'>
                <input
                  type='checkbox'
                  id='authorize'
                  className='w-6 min-w-4 md:min-w-6 h-4 md:h-6 appearance-none bg-blue-200 rounded border border-gray-300 checked:bg-blue-600 checked:border-blue-600'
                />
                <p className='text-[12px]'>
                  I hereby authorize Rielverse Insurance to
                  contact me on my given mobile number.
                </p>
              </div>
            </div>

            {/* Right Section */}
            <div className={'flex flex-col items-start text-start gap-4 mt-5 md:mt-10'}>
              <div className={'flex items-center gap-3'}>
                <Image
                  className={'w-[24px] h-[24px] object-contain '}
                  src={operator}
                  alt={'operator'}
                />
                <div className={'flex flex-col items-start text-start'}>
                  <span className={'text-[16px] font-semibold text-[#13519C]'}>
                    Customer Care
                  </span>
                  <span
                    style={{ fontFamily: 'Arboria-Book', fontWeight: '400' }}
                    className={'text-[12px] '}>
                    Looking for help regarding policy?
                  </span>
                </div>
              </div>

              <div className={'flex items-center gap-3'}>
                <Image
                  className={'w-[24px] h-[24px] object-contain '}
                  src={call}
                  alt={'call'}
                />
                <div className={'flex  items-start gap-2 text-start'}>
                  <div className={'text-[16px] font-semibold flex items-start'}>
                    Customer Service :
                  </div>
                  <div className='font-semibold'>
                  <div className="text-[12px]">+855 76 821 5735</div>
                  <div className="text-[12px]">+855 76 823 4427</div>
                  <div
                    style={{ fontFamily: 'Arboria', fontWeight: '400' }}
                    className={'text-[9px] self-center '}>
                    24/7 available
                  </div>
                  </div>
                  
                </div>
              </div>

              <div className={'flex items-center gap-3'}>
                <Image
                  className={'w-[33px] h-[33px] object-contain '}
                  src={mail}
                  alt={'mail'}
                />
                <div className={'flex flex-col items-start text-start'}>
                  <span className={'text-[16px] font-semibold text-[#13519C]'}>
                    Drop Email At
                  </span>
                  <span
                    style={{ fontFamily: 'Arboria-Book', fontWeight: '400' }}
                    className={'text-[12px] '}>
                    reilverse@worldbridgeins.com
                  </span>
                </div>
              </div>

              <Image
                className={
                  'object-contain max-[800px]:w-[259px] max-[800px]:h-fit max-w-[379px] max-h-[207px] mt-10 max-[800px]:self-center self-end'
                }
                src={couple}
                alt={'couple'}
              />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
