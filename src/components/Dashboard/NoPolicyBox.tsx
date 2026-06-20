import React, { useMemo } from 'react'

import Image, { StaticImageData } from 'next/image'
import NoPolicy from '../../../src/assets/icons/NoPolicy.svg';
import UserLogo_54 from '../../../src/assets/icons/UserLogo_54.svg';
import { addDays, format } from 'date-fns';
import { useAuthStore } from '@/store/authStore';
import Link from 'next/link';


interface NoPolicyBoxProps {
  /** URL string or imported image data */
//   imageSrc: string | StaticImageData
  /** Alt text for the image */
//   imageAlt?: string
  /** Main heading text */
  title: string
  /** Description text; can include line breaks */
  description: string
  /** Destination URL for the link */
  linkHref: string
  /** Text label for the link button */
  linkLabel: string
  /** Optional additional CSS classes on wrapper */
  className?: string
}

const NoPolicyBox: React.FC<NoPolicyBoxProps> = ({
//   imageSrc,
//   imageAlt = '',
  title,
  description,
  linkHref,
  linkLabel,
  className = ''
}) => {


    const { user_username, userId } = useAuthStore();

    const { currentDate, greeting } = useMemo(() => {
        const now = new Date()
    
        // 1) Date with ordinal suffix: "Sunday, July 20th"
        const currentDate = format(now, 'EEEE, MMMM do')
    
        // 2) Time-based greeting
        const hour = now.getHours()
        let greeting: string
        if (hour >= 5 && hour < 12) {
          greeting = 'Good morning'
        } else if (hour >= 12 && hour < 17) {
          greeting = 'Good afternoon'
        } else if (hour >= 17 && hour < 21) {
          greeting = 'Good evening'
        } else {
          greeting = 'Good night'
        }
    
        return { currentDate, greeting }
      }, [])



  return (
    <div>
 {/* <p className="date_no_po_34534">{currentDate}</p>
                             <p className="good_ev_84398349853 mt-2">
        {greeting}, {user_username ?? 'User'}.
      </p>
                            <div className='user_details_box_no_po_3453453 w-full mt-1 gap-4 flex p-5'>
                                <div className=''>
                                    <Image
                                        data-aos='zoom-in'
                                        src={UserLogo_54}
                                        className='w-auto h-auto object-contain'
                                        alt=''
                                    />
                                </div>
                                <div>
                                    <p className='no_po_user_name_4853945'>
                                        {user_username ? user_username : 'User'}
                                    </p>
                                    <p className='no_po_user_id_4853945 mt-1'>
                                        {userId ? userId : '222'}
                                    </p>
                                </div>
                            </div> */}

    <div className={`flex w-full no_policy_box_593485 mt-5 p-5 h-auto items-center justify-start ${className}`}>      
      <div className="mr-6">
        <Image
          data-aos="zoom-in"
          src={NoPolicy}
          alt='{imageAlt}'
          className="w-auto h-auto md:h-[500px] lg:h-[600px] object-contain"
        />
      </div>
      <div>
        <p className="text-2xl font-semibold mb-2">{title}</p>
        <p className="text-base mb-4 whitespace-pre-line">{description}</p>
        <Link href={linkHref} passHref>
          <div className="inline-flex items-center justify-center py-2 px-3 md:px-4 w-40 text-xs rounded-md bg-primary uppercase text-white gap-2">
            {linkLabel}
            <svg
              width="6"
              height="10"
              viewBox="0 0 6 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1 1s4 2.9459 4 4c0 1.0541-4 3-4 3"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </Link>
      </div>
    </div>
    </div>
  )
}

export default NoPolicyBox
