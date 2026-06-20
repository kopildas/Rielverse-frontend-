import React, { useEffect, useState } from 'react';
import { Plus, Minus, AlertCircle } from 'lucide-react';

import PlusIcon from '../../assets/icons/icon_plus_dashboard.svg';
import MinusIcon from '../../assets/icons/icon_minus.svg';
import AlertCircleIcon from '../../assets/icons/icon_exclametery.svg';
import Image from 'next/image';
import { useAuthStore } from '@/store/authStore';

interface OldPolicyCount {
  month: string;
  value: number;
}

export interface PolicyCountData {
  currentPolicyCount: number;
  oldPolicyCount: OldPolicyCount[];
  currentTotalEarning: number;
  totalPolicyCount: number;
}

export interface PaymentsData {
  totalAmount: number;
  // totalPolicyCount: number;
  // …any other fields your payments API returns
}

export interface PolicyCardsProps {
  totalQuotes: number;
  payments: PaymentsData | null;
  policyCountData: PolicyCountData | null;
}

export function PolicyCards({
  totalQuotes,
  payments,
  policyCountData
}: PolicyCardsProps) {
  // State for API data

  const totalPolicies     = policyCountData?.totalPolicyCount     ?? 0;
  const totalPayments     = payments       ?.totalAmount.toFixed(2)         ?? 0;
  const totalEarnings     = policyCountData?.currentTotalEarning ?? 0;
  const currentPolicies   = policyCountData?.currentPolicyCount   ?? 0;

  const {
    user_role,
} = useAuthStore();

// console.log("user role vvv", user_role)

  // Prepare the card data
  // Here, "Total Policies" and "Total Quotes" are static (as they are not provided by the APIs yet)
  // For "Total Earnings", we use the API response if available, defaulting to 0 otherwise.
  const cards = (user_role=== "SuperAdmin" ? [
    { name: 'Total Policies', value: totalPolicies? totalPolicies: 0, currency: false },
    { name: 'Total Quotes', value: totalQuotes ? totalQuotes : 0, currency: false },
    { 
      name: 'Total Premium',
      value: totalPayments ? totalPayments : 0,
      currency: true
    },
  ] :[
    { name: 'Total Policies', value: totalPolicies? totalPolicies: 0, currency: false },
    { name: 'Total Quotes', value: totalQuotes ? totalQuotes : 0, currency: false },
    { 
      name: 'Total Premium',
      value: totalPayments ? totalPayments : 0,
      currency: true
    },
    { 
      name: 'Total Commission',
      value: totalPayments ? totalPayments : 0,
      currency: true
    },
  ]);

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2  gap-4 mb-4 ${user_role==="SuperAdmin" ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
      {cards.map((card, index) => (
        <div
          key={index}
          className='w-full p-4 border rounded-lg shadow-md border-gray-200 bg-white flex flex-col items-center relative'
        >
          <div className='flex items-center justify-between bg-re w-full'>
            <div className='flex items-center bg-gre gap-2'>
              <button className='flex items-center justify-center w-10 h-10 text-white border-lightContent border-2 rounded-lg'>
                <Image src={PlusIcon} alt='PlusIcon' />
              </button>
              <span className='font-semibold text-lightSecondary text-lg'>
                {card.name}
              </span>
            </div>

            <div className=' bg- left- transform '>
              <Image src={AlertCircleIcon} alt='AlertCircleIcon' />
            </div>

            <button className='flex items-center bg-y justify-center w-6 h-6 text-white border-lightContent border-2 rounded-lg'>
              <Image src={MinusIcon} alt='MinusIcon' />
            </button>
          </div>

          <div className='mt-2 self-start ml-14 bg-fuchs text-2xl font-bold text-darkBlack'>
            {card.currency ? `$${card.value}` : card.value}
          </div>
        </div>
      ))}
    </div>
  );
}
