'use client';

import Image from 'next/image';
import Loader from '@/components/ui/custom/Loader';
import React, { useEffect, useState } from 'react';
import TopLogin from '../../../../public/Icons/Reilverse_Assets/TopContainer.svg';
import BottomLogin from '../../../../public/Icons/Reilverse_Assets/BottomContainer.svg';
import LeftLogin from '../../../../public/Icons/Reilverse_Assets/LeftBottomContainer.svg';
import RightLogin from '../../../../public/Icons/Reilverse_Assets/RightBottomContainer.svg';
import LoginLogo from '../../../../public/Icons/Reilverse_Assets/LoginLogo.svg';
import './trxId.css';
import { ToastError } from '@/components/ui/custom/toast';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function SuccessDetails() {
  const { trxId } = useParams();
  const [paymentData, setPaymentData] = useState<any>(null);
  const [policyData, setPolicyData] = useState<any>(null);

  useEffect(() => {
    async function fetchPaymentAndPolicyData() {
      try {
        const token = localStorage.getItem('token');
        const user_email = localStorage.getItem('user_email');
        
        // First API call: fetch payment info using trxId and user_email
        const paymentResponse = await fetch(
          `${process.env.NEXT_PUBLIC_TEST_SERVER}/api/service/payment-info/${trxId}?user=${user_email}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: token ? `Bearer ${token}` : '',
            },
          }
        );
        const paymentResult = await paymentResponse.json();
        setPaymentData(paymentResult);

      
        const { ProposalNo } = paymentResult;
        if (ProposalNo) {
          // Second API call: call policy issuance API with ProposalNo
          try {
            const policyResponse = await fetch(
              `${process.env.NEXT_PUBLIC_TEST_SERVER}/api/service/policy-issuance/${trxId}?user=${user_email}`,
              {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  Authorization: token ? `Bearer ${token}` : '',
                },
                body: JSON.stringify({ ProposalNo }),
              }
            );
          
            const policyResult = await policyResponse.json();
          
            if (!policyResponse.ok) {
              
              if (policyResponse.status === 422) {
                ToastError("Policy has already been issued and cannot be issued again.");
              } else {
                ToastError(policyResult.message || "An error occurred during policy issuance.");
              }
              return;
            }
          
           
            setPolicyData(policyResult.result);
          } catch (error: any) {
            ToastError(error.message || "An error occurred during policy issuance.");
          }
        }
      } catch (error: any) {
        ToastError(error.message || 'An error occurred');
      }
    }
    if (trxId) {
      fetchPaymentAndPolicyData();
    }
  }, [trxId]);


  // handler for the Policy Certificate button
  const handlePolicyCertificateClick = async () => {
    try {
      const token = localStorage.getItem('token');
      const user_email = localStorage.getItem('user_email');
      const policyNo = policyData?.PolicyNo;
      if (!policyNo) {
        ToastError("Policy Number is not available.");
        return;
      }
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_TEST_SERVER}/api/service/print-pdf?user=${user_email}&policyNo=${policyNo}`,
        {
          method: 'GET',
          headers: {
            Authorization: token ? `Bearer ${token}` : '',
          },
        }
      );
      if (!response.ok) {
        throw new Error('Failed to fetch the PDF');
      }
      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);
      window.open(url, '_blank');
    } catch (error: any) {
      ToastError(error.message || 'Error fetching the PDF');
    }
  };

  return (
    <div className='relative w-screen h-screen flex items-center justify-center overflow-hidden'>
      <div className='relative flex sucess_box_whole items-center justify-center'>
        <div className='bg-green200 success_box flex flex-col items-center justify-center z-20'>
          <p className='Payment_Success_Txt pt-8 bg-red-00'>Payment Success!</p>
          <p className='success_txt_2'>
            Your payment has been successfully done.
          </p>
          <div className='w-full px-5 md:px-10 py-14 flex flex-col gap-4'>
            <div className='w-full flex items-center gap-2 justify-between'>
              <p className='policy_no'>Policy No</p>
              <p className='policy_no_left_text'>{policyData?.PolicyNo || 'N/A'}</p>
            </div>
            {/* <div className='w-full flex items-center gap-2 justify-between'>
              <p className='policy_no'>Ref Number</p>
              <p className='policy_no_left_text'>PB - 0000043449-01</p>
            </div> */}
            <div className='w-full flex items-center gap-2 justify-between'>
              <p className='policy_no'>Payment Time</p>
              <p className='policy_no_left_text'>{paymentData?.createdAt ? new Date(paymentData.createdAt).toLocaleString() : 'N/A'}</p>
            </div>
            <div className='w-full flex items-center gap-2 justify-between'>
              <p className='policy_no'>Payment Method</p>
              <p className='policy_no_left_text'>PB - 0000043449-01</p>
            </div>
            <div className='w-full flex items-center gap-2 justify-between'>
              <p className='policy_no'>Transaction ID</p>
              <p className='policy_no_left_text'>{trxId}</p>
            </div>
            <div className='w-full h-[1.66px] border border-[#EDEDED] border-dashed'></div>
            <div className='w-full flex items-center pb-8 gap-2 justify-between'>
              <p className='policy_no'>Amount</p>
              <p className='policy_no_left_text'>{paymentData?.amount ? `$${paymentData.amount}` : 'N/A'}</p>
            </div>
          </div>
        </div>
        {/* Additional layout elements */}
        <div className='second_success_box absolute py-3 px-7 z-0 '>
          <p className='download_file'>Download Files</p>
          <button
            onClick={handlePolicyCertificateClick}
            className='invoice_btn px-4 flex mt-2'
          >
            <p className='invoice_txt'>Policy Certificate</p>
          </button>
        </div>
        <div className='absolute bg-red-00 top-[-130px] left-1/2 transform -translate-x-1/2 hidden sm:block '>
          <Link  href="/"><Image src={LoginLogo} alt='Logo' width={300} quality={100} /></Link>
        </div>
        <div className='absolute -red-300 top-[-95px] left-1/2 transform -translate-x-1/2 hidden sm:block pointer-events-none'>
          <Image src={TopLogin} alt='Top Icon' />
        </div>
        <div className='absolute -red-200 bottom-[-100px] left-1/2 transform -translate-x-1/2 hidden sm:block pointer-events-none'>
          <Image src={BottomLogin} alt='Bottom Icon' />
        </div>
        <div className='absolute -red-300 top-0 left-[-300px] hidden sm:block pointer-events-none'>
          <Image src={LeftLogin} alt='Left Icon' width={300} height={200} />
        </div>
        <div className='absolute bg-red-00 -z-10 top-0 right-[-300px] hidden sm:block pointer-events-none'>
          <Image src={RightLogin} alt='Right Icon' width={300} height={200} />
        </div>
      </div>
    </div>
  );
}
