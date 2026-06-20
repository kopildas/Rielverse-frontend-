'use client';

import Image from 'next/image';
import Loader from '@/components/ui/custom/Loader';
import React, { useEffect, useMemo, useState } from 'react';
import SuccessBg from '@/assets/icons/success-bg.svg';
import FileIcon from '@/assets/icons/file.svg';
import './trxId.css';
import { ToastError } from '@/components/ui/custom/toast';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import dayjs from 'dayjs';
import { Button } from '@/components/ui/button';
import RielInterceptor from '@/lib/interceptor';

export default function SuccessDetails() {
    const { trxId } = useParams();
    const [paymentData, setPaymentData] = useState<any>(null);
    const [policyData, setPolicyData] = useState<any>(null);
    const [isDownloading, setIsDownloading] = useState(false);

    useEffect(() => {
        const controller = new AbortController();
        const user_email = localStorage.getItem('user_email')!;


       


      
        async function fetchPaymentAndPolicyData() {

          try {
            // Payment info
            const { data: paymentResult } = await RielInterceptor.post<{ ProposalNo: string }>(
              `/api/service/payment-info/${trxId}`,
              {},
              { params: { user: user_email }, signal: controller.signal }
            );
            setPaymentData(paymentResult);
      
            // Policy issuance
            if (paymentResult.ProposalNo) {
              const { data: policyPayload } = await RielInterceptor.post<{ result: any; message?: string }>(
                `/api/service/policy-issuance/${trxId}`,
                { ProposalNo: paymentResult.ProposalNo },
                { params: { user: user_email }, signal: controller.signal }
              );
              setPolicyData(policyPayload.result);
            }
          } catch (err: any) {
            if (err.name === 'CanceledError') {
                console.error('Request canceled on cleanup');
            } else if (err.response?.status === 422) {
              ToastError('Policy already issued and cannot be re‑issued.');
            } else {
              ToastError(err.message || 'An error occurred');
            }
          }


          try {
            const { data: apiResp } = await RielInterceptor.post<{
                result: any;
                message?: string;
            }>(
                `/api/service/step-upload?user=${localStorage.getItem('user_email')}`,
                {
                    id: localStorage.getItem('quote_step_id'),
                    step: '5',
                    // data: {
                    //     ...payload,
                    //     duePremium: d.duePremium,
                    //     ProposalData: d.ProposalData,
                    //     paymentURL: proposalApiData.data.url,
                    // },
                },
                {
                    //   params: { user: localStorage.getItem('user_email') },
                    signal: controller.signal,
                },
            );
            localStorage.removeItem('quote_step_id');
            localStorage.removeItem('car_payment_context');
            document.cookie = 'quote_step_id=; path=/; max-age=0';
            document.cookie = 'quote_step_data=; path=/; max-age=0';
        } catch (error) {
            console.error('Error submitting quote step:', error);
        }




        }




      
        if (trxId) {
            fetchPaymentAndPolicyData();
          }
        return () => { controller.abort(); };
      }, [trxId]);
      

    // handler for the Policy Certificate button
    const handlePolicyCertificateClick = async () => {
        if (isDownloading) return;
        try {
            const token = localStorage.getItem('token');
            const user_email = localStorage.getItem('user_email');
            const policyNo = policyData?.PolicyNo;
            if (!policyNo) {
                ToastError('Policy Number is not available.');
                return;
            }

            setIsDownloading(true);
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_TEST_SERVER}/api/service/print-pdf?user=${user_email}&policyNo=${policyNo}`,
                {
                    method: 'GET',
                    headers: {
                        Authorization: token ? `Bearer ${token}` : '',
                    },
                },
            );
            if (!response.ok) {
                throw new Error('Failed to fetch the PDF');
            }
            const blob = await response.blob();

            const url = window.URL.createObjectURL(blob);
            window.open(url, '_blank');
        } catch (error: any) {
            ToastError(error.message || 'Error fetching the PDF');
        } finally {
            setIsDownloading(false);
        }
    };

    const transactionDetails = useMemo(() => {
        return [
            { label: 'Policy No', value: policyData?.PolicyNo || 'Loading...' },
            // { label: 'Ref Number', value: '' },
            {
                label: 'Payment Time',
                value: paymentData?.createdAt
                    ? dayjs(paymentData.createdAt).format(
                          'DD-MM-YYYY, hh:mm:ss',
                      )
                    : 'Loading...',
            },
            // { label: 'Payment Method', value: 'PB - 0000043449-01' },
            { label: 'Transaction ID', value: trxId },
            {
                label: 'Amount',
                value: paymentData?.amount ? `$${paymentData.amount}` : 'Loading...',
            },
        ];
    }, [policyData, paymentData]);

    return (
        <div className='relative font-arboria w-full flex justify-center items-center lg:pt-[3%] max-w-[1512px] mx-auto h-dvh max-h-[982px] overflow-hidden'>
            <Link  href="/">

            <Image
                src={SuccessBg}
                alt='successful'
                priority
                className='w-full object-cover object-center -translate-y-8 max-md:hidden absolute top-0 left-0 hidden lg:block'
                />
                </Link>

            <div className='w-full relative max-w-[95%] py-8 sm:max-w-[600px] xl:-translate-x-[128px] bg-white rounded-xl z-[2] border border-[#E4E4E7] shadow-[0px_1px_3px_0px_#0000001A,0px_1px_2px_-1px_#0000001A]'>
                <h1 className='text-primary text-center text-2xl md:text-[2.08rem] font-bold leading-none'>
                    Payment Success!
                </h1>
                <p className='text-center text-sm md:text-base text-[#343434B8] leading-none mt-3'>
                    Your payment has been successfully done.
                </p>

                <div className='mt-10 max-w-[500px] mx-auto max-[540px]:px-4 space-y-6'>
                    {transactionDetails.map(({ label, value }) => (
                        <div
                            key={label}
                            className='flex justify-between group last:pt-4 last:border-t-[2px] last:border-dashed last:border-t-[#EDEDED]'>
                            <p className='text-sm md:text-xl text-[#707070] group-last:font-medium'>
                                {label}
                            </p>
                            <p className='text-sm md:text-xl text-primary font-medium text-right'>
                                {value}
                            </p>
                        </div>
                    ))}
                </div>

                <div className='absolute max-[1330px]:bottom-0 max-[1330px]:left-2 max-[1330px]:w-[calc(100%-10px)] max-[1330px]:translate-y-[132px] min-[1330px]:top-6 min-[1330px]:right-0 p-[1px] flex min-[1330px]:translate-x-[257px] min-[1330px]:w-[257px] min-[1330px]:h-[calc(100%-30px)] z-[1] max-[1330px]:rounded-b-[10px] min-[1330px]:rounded-r-[10px] max-[1330px]:bg-[linear-gradient(0deg,_#A8A8A8_1.24%,_rgba(66,_66,_66,_0)_98.27%)] min-[1330px]:bg-[linear-gradient(268.23deg,_#A8A8A8_1.24%,_rgba(66,_66,_66,_0)_98.27%)]'>
                    <div className='flex-1 bg-white rounded-[9.5px] px-8 py-6'>
                        <p className='text-xl font-medium text-primary'>
                            Download Files
                        </p>

                        <div className='mt-5 gap-5 flex min-[1330px]:flex-col'>
                            <Button className='h-9 px-[18px] gap-4 rounded-[5px]'>
                                <Image src={FileIcon} alt='file' />
                                Invoice
                            </Button>

                            <Button
                                className='h-9 px-[18px] gap-4 rounded-[5px]'
                                onClick={handlePolicyCertificateClick}>
                                <Image src={FileIcon} alt='file' />
                                {isDownloading
                                    ? 'Please wait...'
                                    : 'Policy Certificate'}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
