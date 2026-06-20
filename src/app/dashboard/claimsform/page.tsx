'use client';

import React, { useEffect, useState } from 'react';
import './claimsform.css';
import '../policies/polices.css'
import '../agent/AgentPage.css'
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { CldUploadWidget } from 'next-cloudinary';
import { Textarea } from '@/components/ui/textarea';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/input';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css'
import { ToastError, ToastSuccess } from '@/components/ui/custom/toast';
import { Icons } from '@/components/ui/custom/icons';
import RielInterceptor from '@/lib/interceptor';
import { AutoComplete } from 'antd';
import { useAuthStore } from '@/store/authStore';
import Greetings from '@/components/Dashboard/Profile/Greetings';




const page = () => {
  const [publicId, setPublicId] = useState<any | null>(null);
  const { user_email, token } = useAuthStore();
const [activeIds, setActiveIds] = useState<string[]>([]);


const formSchema = z
    .object({
        email: z.string().email({
            message: 'Invalid email idnumber',
        }),
        username: z.string().nonempty({
            message: 'Name is required',
        }),
        idnumber: z
      .string()
      .nonempty({ message: 'ID is required' })
      .refine((val) => activeIds.includes(val), {
        message: 'ID must be selected from active policies',
      }),
        phone: z.string().refine(
            (value) => {
                // const phoneData = getPhoneData(value);
                // return phoneData.isValid;
            },
            {
                message: 'Invalid phone number',
            },
        ),
        registerDoc: z.string().optional(),
        emailActive: z.string().optional(),
        accountApproved: z.string().optional(),
    })
    .superRefine((data, ctx) => {
        if (!data.registerDoc) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: 'Register document is required for Agents',
                path: ['registerDoc'],
            });
        }
        // if (data.idnumber === '') {
        //     ctx.addIssue({
        //         code: z.ZodIssueCode.custom,
        //         message: 'Address is required for Agent',
        //         path: ['idnumber'],
        //     });
        // }
    });



    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            idnumber: '',
            username: '',
            email: '',
            // password: '',
            phone: '',
            emailActive: 'false',
            accountApproved: 'false',
            registerDoc: '',
        },
    });






useEffect(() => {
  const fetchActivePolicies = async () => {
    try {
    //   const res = await fetch('/api/service/get-active-policy');
      const res = await RielInterceptor.get(
        `/api/service/get-active-policy?user=${localStorage.getItem('user_email')}`,
    );
    // console.log("/api/service/get-active-policy ",res)
      const data = res?.data

      if (Array.isArray(data)) {
        // Assuming data looks like: [{ id: '123' }, { id: '456' }]
        const ids = data.map((item) => item.PolicyNo);
        setActiveIds(ids);
      }
    } catch (error) {
      console.error('Failed to fetch policy IDs:', error);
    }
  };

  fetchActivePolicies();
}, []);

// console.log("activeIds ",activeIds)


async function onSubmit(values: z.infer<typeof formSchema>) {
  const { email, username, phone, idnumber, registerDoc } = values;

  const digitsOnly = phone.replace(/\D/g, '');
  let numericPhone = Number(digitsOnly);

  try {
     
      if (!username.includes(' ')) {
          console.error(
              'Username validation failed—no space found:',
              username,
          );
          throw new Error(
              'Username must contain a space (e.g. "first last").',
          );
      }

    

      if (!digitsOnly || Number.isNaN(numericPhone)) {
          console.error('Invalid phone number format:', phone);
          throw new Error('Please enter a valid phone number.');
      }
  } catch (err) {
      const message =
          err instanceof Error
              ? err.message
              : 'An unexpected error occurred';
      ToastError(message);

      throw err;
  }

 
  const payload = {
     Email :email,
      Name:username,
     PolicyNo: idnumber,
     FormLink :registerDoc,
      PhoneNumber: numericPhone,
  };


  try {
    const response = await RielInterceptor.post(
        '/api/service/policy-claims',
        payload,
        { params: { user: user_email } },
    );

    const result = response.data;

    if (response.status < 200 || response.status >= 300) {
        const serverMsg =
            typeof result.message === 'string'
                ? result.message
                : 'Claims Creation failed. Please try again.';
        throw new Error(serverMsg);
    }

    ToastSuccess('Claims created successfully.');
    // setAddAgentFlag(false);
    // await fetchAgents();
    return result;
} catch (err: any) {
    let message = 'An unexpected error occurred';
    if (err.response?.data?.message) {
        message = err.response.data.message;
    } else if (err.message) {
        message = err.message;
    }
    ToastError(message);
    throw err;
}



  // try {
  //     const res = await fetch(
  //         `${process.env.NEXT_PUBLIC_TEST_SERVER}/api/admin/create-agent?user=${
  //             user_email
  //         }`,
  //         {
  //             method: 'POST',
  //             headers: {
  //                 'Content-Type': 'application/json',
  //                 Authorization: `Bearer ${localStorage.getItem('token')}`,
  //             },
  //             body: JSON.stringify(payload),
  //         },
  //     );

      
  //     const result = await res.json().catch(() => {
  //         throw new Error('Invalid response from server.');
  //     });

  //     if (!res.ok) {
  //         const serverMsg =
  //             typeof result.message === 'string'
  //                 ? result.message
  //                 : 'Registration failed. Please try again.';
  //         console.error('Server error:', serverMsg, result);
  //         throw new Error(serverMsg);
  //     }
  //     ToastSuccess('Agent created successfully.');
  //     setAddAgentFlag(false);
  //     await fetchAgents();
      //   console.log('Agent created successfully:', result);
  //     return result;
  // } catch (err: unknown) {
  //     const message =
  //         err instanceof Error
  //             ? err.message
  //             : 'An unexpected error occurred';
  //     ToastError(message);

  //     throw err;
  // }
}





    return (
        <div>
             <Greetings/>
            <p className='claimsfor_txt_4353 mt-2'>Claims for Forte Insurance</p>
            <div className='flex w-full flex-wrap gap-10 mt-2 quotenumber_box_3422'>
                <div className='flex flex-col'>
                    <p className='claim_frm_txt_1_34573'>Claim Form</p>
                    <div className='claim_frm_pdf_btn_1_34534 flex items-center justify-center w-full px-5 gap-2'>
                        <p className='EnglishKhmerChinese'>
                            English-Khmer-Chinese 
                        </p>
                        <svg
                            width='16'
                            height='16'
                            viewBox='0 0 16 16'
                            fill='none'
                            xmlns='http://www.w3.org/2000/svg'>
                            <path
                                d='M2.6665 4.66671C3.05973 5.07127 4.10632 6.66671 4.6665 6.66671C5.22668 6.66671 6.27328 5.07127 6.6665 4.66671M4.6665 6.00004V1.33337'
                                stroke='white'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                            />
                            <path
                                d='M2.6665 8.66671V9.69617C2.6665 11.8595 2.6665 12.9412 3.25722 13.6738C3.37656 13.8218 3.51138 13.9566 3.65939 14.076C4.39204 14.6667 5.47372 14.6667 7.63704 14.6667C8.10744 14.6667 8.34257 14.6667 8.55797 14.5907C8.60277 14.5749 8.64664 14.5567 8.6895 14.5362C8.89557 14.4376 9.06184 14.2714 9.39444 13.9388L12.5521 10.7811C12.9375 10.3957 13.1302 10.203 13.2317 9.95797C13.3332 9.71297 13.3332 9.44044 13.3332 8.89544V6.66671C13.3332 4.15255 13.3332 2.89547 12.5521 2.11442C11.7711 1.33337 10.514 1.33337 7.99984 1.33337M8.6665 14.3334V14C8.6665 12.1144 8.6665 11.1716 9.2523 10.5858C9.8381 10 10.7809 10 12.6665 10H12.9998'
                                stroke='white'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                            />
                        </svg>
                    </div>
                </div>
                <div className='flex flex-col'>
                    <p className='claim_frm_txt_1_34573'>Claim Procedure Details</p>
                    <div className='claim_frm_pdf_btn_1_34534 flex items-center justify-center w-full px-5 gap-2'>
                        <p className='EnglishKhmerChinese'>
                            English-Khmer
                        </p>
                        <svg
                            width='16'
                            height='16'
                            viewBox='0 0 16 16'
                            fill='none'
                            xmlns='http://www.w3.org/2000/svg'>
                            <path
                                d='M2.6665 4.66671C3.05973 5.07127 4.10632 6.66671 4.6665 6.66671C5.22668 6.66671 6.27328 5.07127 6.6665 4.66671M4.6665 6.00004V1.33337'
                                stroke='white'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                            />
                            <path
                                d='M2.6665 8.66671V9.69617C2.6665 11.8595 2.6665 12.9412 3.25722 13.6738C3.37656 13.8218 3.51138 13.9566 3.65939 14.076C4.39204 14.6667 5.47372 14.6667 7.63704 14.6667C8.10744 14.6667 8.34257 14.6667 8.55797 14.5907C8.60277 14.5749 8.64664 14.5567 8.6895 14.5362C8.89557 14.4376 9.06184 14.2714 9.39444 13.9388L12.5521 10.7811C12.9375 10.3957 13.1302 10.203 13.2317 9.95797C13.3332 9.71297 13.3332 9.44044 13.3332 8.89544V6.66671C13.3332 4.15255 13.3332 2.89547 12.5521 2.11442C11.7711 1.33337 10.514 1.33337 7.99984 1.33337M8.6665 14.3334V14C8.6665 12.1144 8.6665 11.1716 9.2523 10.5858C9.8381 10 10.7809 10 12.6665 10H12.9998'
                                stroke='white'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                            />
                        </svg>
                    </div>
                </div>
                <div className='flex flex-col'>
                    <p className='claim_frm_txt_1_34573'>Private Vehicle Policy Wording</p>
                    <div className='claim_frm_pdf_btn_1_34534 flex items-center justify-center w-full px-5 gap-2'>
                        <p className='EnglishKhmerChinese'>
                            English
                        </p>
                        <svg
                            width='16'
                            height='16'
                            viewBox='0 0 16 16'
                            fill='none'
                            xmlns='http://www.w3.org/2000/svg'>
                            <path
                                d='M2.6665 4.66671C3.05973 5.07127 4.10632 6.66671 4.6665 6.66671C5.22668 6.66671 6.27328 5.07127 6.6665 4.66671M4.6665 6.00004V1.33337'
                                stroke='white'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                            />
                            <path
                                d='M2.6665 8.66671V9.69617C2.6665 11.8595 2.6665 12.9412 3.25722 13.6738C3.37656 13.8218 3.51138 13.9566 3.65939 14.076C4.39204 14.6667 5.47372 14.6667 7.63704 14.6667C8.10744 14.6667 8.34257 14.6667 8.55797 14.5907C8.60277 14.5749 8.64664 14.5567 8.6895 14.5362C8.89557 14.4376 9.06184 14.2714 9.39444 13.9388L12.5521 10.7811C12.9375 10.3957 13.1302 10.203 13.2317 9.95797C13.3332 9.71297 13.3332 9.44044 13.3332 8.89544V6.66671C13.3332 4.15255 13.3332 2.89547 12.5521 2.11442C11.7711 1.33337 10.514 1.33337 7.99984 1.33337M8.6665 14.3334V14C8.6665 12.1144 8.6665 11.1716 9.2523 10.5858C9.8381 10 10.7809 10 12.6665 10H12.9998'
                                stroke='white'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                            />
                        </svg>
                    </div>
                </div>
                <div className='flex flex-col'>
                    <p className='claim_frm_txt_1_34573'>Motorcycle Policy Wording</p>
                    <div className='claim_frm_pdf_btn_1_34534 flex items-center justify-center w-full px-5 gap-2'>
                        <p className='EnglishKhmerChinese'>
                            English
                        </p>
                        <svg
                            width='16'
                            height='16'
                            viewBox='0 0 16 16'
                            fill='none'
                            xmlns='http://www.w3.org/2000/svg'>
                            <path
                                d='M2.6665 4.66671C3.05973 5.07127 4.10632 6.66671 4.6665 6.66671C5.22668 6.66671 6.27328 5.07127 6.6665 4.66671M4.6665 6.00004V1.33337'
                                stroke='white'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                            />
                            <path
                                d='M2.6665 8.66671V9.69617C2.6665 11.8595 2.6665 12.9412 3.25722 13.6738C3.37656 13.8218 3.51138 13.9566 3.65939 14.076C4.39204 14.6667 5.47372 14.6667 7.63704 14.6667C8.10744 14.6667 8.34257 14.6667 8.55797 14.5907C8.60277 14.5749 8.64664 14.5567 8.6895 14.5362C8.89557 14.4376 9.06184 14.2714 9.39444 13.9388L12.5521 10.7811C12.9375 10.3957 13.1302 10.203 13.2317 9.95797C13.3332 9.71297 13.3332 9.44044 13.3332 8.89544V6.66671C13.3332 4.15255 13.3332 2.89547 12.5521 2.11442C11.7711 1.33337 10.514 1.33337 7.99984 1.33337M8.6665 14.3334V14C8.6665 12.1144 8.6665 11.1716 9.2523 10.5858C9.8381 10 10.7809 10 12.6665 10H12.9998'
                                stroke='white'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                            />
                        </svg>
                    </div>
                </div>
            </div>


            <div className="mt-10 quotenumber_box_3422">
            <p className='claimsfor_txt_4353'>Claims Form</p>
            <div className=''>
            <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className='space-y-6'>
                            <div className='flex flex-col gap-7 mt-8'>
                               <div className="flex gap-5">
                               <FormField
                                    control={form.control}
                                    name='username'
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>NAME</FormLabel>
                                            <FormControl>
                                                <div className='relative w-80'>
                                                    {/* <svg
                                                        className='absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none'
                                                        width='18'
                                                        height='18'
                                                        viewBox='0 0 18 18'
                                                        fill='none'
                                                        xmlns='http://www.w3.org/2000/svg'>
                                                        <path
                                                            d='M11.5 7.33358L8.16667 10.6669L6.5 9.00024M9 16.5002
                 C4.85786 16.5002 1.5 13.1424 1.5 9.00024C1.5 4.85811
                 4.85786 1.50024 9 1.50024C13.1421 1.50024 16.5 4.85811
                 16.5 9.00024C16.5 13.1424 13.1421 16.5002 9 16.5002Z'
                                                            stroke='#809FB8'
                                                            strokeWidth='1.5'
                                                            strokeLinecap='round'
                                                            strokeLinejoin='round'
                                                        />
                                                    </svg> */}

                                                    {/* <svg
                                                        className='absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none'
                                                        width='18'
                                                        height='18'
                                                        viewBox='0 0 18 18'
                                                        fill='none'
                                                        xmlns='http://www.w3.org/2000/svg'>
                                                        <path
                                                            d='M6.62207 6.56159C6.7644 6.12301 7.02513 5.73271 7.37565 5.43315C7.72618 5.13358 8.15316 4.93673 8.60856 4.86448C9.06396 4.79222 9.53018 4.84724 9.95622 5.0236C10.3823 5.19996 10.7512 5.49087 11.0223 5.86385C11.2934 6.23684 11.4557 6.67738 11.492 7.13704C11.5282 7.59671 11.4365 8.05757 11.2272 8.46842C11.0179 8.87928 10.6995 9.22399 10.3063 9.46492C9.9132 9.70586 9.46109 9.83338 9 9.83338V10.6671M9 16.5002C4.85786 16.5002 1.5 13.1424 1.5 9.00024C1.5 4.85811 4.85786 1.50024 9 1.50024C13.1421 1.50024 16.5 4.85811 16.5 9.00024C16.5 13.1424 13.1421 16.5002 9 16.5002ZM9.0415 13.1669V13.2502L8.9585 13.2504V13.1669H9.0415Z'
                                                            stroke='#809FB8'
                                                            strokeWidth='1.5'
                                                            strokeLinecap='round'
                                                            strokeLinejoin='round'
                                                        />
                                                    </svg> */}

                                                    <Input
                                                        {...field}
                                                        placeholder='Name'
                                                        className='input-with-icon pl- pb-2  border-2 border-[#D9E1E7] focus:border-[#9ac8ecb6] transition duration-300 ease-in-out'
                                                    />
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name='email'
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>EMAIL ID</FormLabel>
                                            <FormControl>
                                                <div className='relative w-80 flex items-center justify-center'>
                                                    {/* <svg
                                                        className='absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none'
                                                        width='20'
                                                        height='20'
                                                        viewBox='0 0 20 20'
                                                        fill='none'
                                                        xmlns='http://www.w3.org/2000/svg'>
                                                        <path
                                                            d='M3.33333 5.00008L8.42303 8.84364L8.42473 8.84504C8.98987 9.25948 9.27261 9.46683 9.5823 9.54693C9.85602 9.61773 10.1438 9.61773 10.4175 9.54693C10.7274 9.46676 11.011 9.25881 11.5771 8.84364C11.5771 8.84364 14.8417 6.33836 16.6667 5.00008M2.5 13.1669V6.83358C2.5 5.90016 2.5 5.4331 2.68166 5.07658C2.84144 4.76298 3.09623 4.50819 3.40983 4.3484C3.76635 4.16675 4.23341 4.16675 5.16683 4.16675H14.8335C15.7669 4.16675 16.233 4.16675 16.5895 4.3484C16.9031 4.50819 17.1587 4.76298 17.3185 5.07658C17.5 5.43275 17.5 5.89924 17.5 6.83084V13.1697C17.5 14.1013 17.5 14.5671 17.3185 14.9233C17.1587 15.2369 16.9031 15.4921 16.5895 15.6519C16.2333 15.8334 15.7675 15.8334 14.8359 15.8334H5.16409C4.23249 15.8334 3.766 15.8334 3.40983 15.6519C3.09623 15.4921 2.84144 15.2369 2.68166 14.9233C2.5 14.5668 2.5 14.1003 2.5 13.1669Z'
                                                            stroke='#809FB8'
                                                            strokeWidth='1.5'
                                                            strokeLinecap='round'
                                                            strokeLinejoin='round'
                                                        />
                                                    </svg> */}

                                                    <Input
                                                        placeholder='example@gmail.com'
                                                        {...field}
                                                        className='input-with-icon pl-  border-2 border-[#D9E1E7] focus:border-[#9ac8ecb6] transition duration-300 ease-in-out pb-2'
                                                    />
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                               </div>
                                

                               <div className='flex gap-5'>
                               <FormField
                                    control={form.control}
                                    name='phone'
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>PHONE NUMBER</FormLabel>
                                            <FormControl>
                                                {/* position the wrapper relative so z-50 works */}
                                                <div className='relative w-80 z-50'>
                                                    {/* <PhoneInput
                                                        id='number-input'
                                                        {...field}
                                                        defaultCountry='AU'
                                                        className=' transition duration-300 ease-in-out'
                                                    /> */}
                                                    <PhoneInput
                    country={'us'}
                    // value={this.state.phone}
                    // onChange={phone => this.setState({ phone })}
                />
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

<FormField
  control={form.control}
  name='idnumber'
  render={({ field }) => (
    <FormItem>
      <FormLabel>ID NUMBER</FormLabel>
      <FormControl>
        <div className="w-80 id_number_4353 !h-[39px] py-">
          <AutoComplete
            style={{ width: '100%' }}
            options={activeIds.map(id => ({ value: id }))}
            placeholder="Type your Policy Number"
            onChange={(value) => field.onChange(value)}
            value={field.value}
            filterOption={(inputValue, option) =>
              option?.value?.toUpperCase().includes(inputValue.toUpperCase()) || false
            }
            className="antd-custom-autocomplete w-80 !h-[38px]"
          />
        </div>
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>

                               </div>
                                {/* File input for Agents */}
                                <FormField
                                    control={form.control}
                                    name='registerDoc'
                                    render={() => (
                                        <FormItem>
                                            <FormControl>
                                                <CldUploadWidget
                                                    onSuccess={(
                                                        results: any,
                                                    ) => {
                                                        if (results) {
                                                            setPublicId(
                                                                results,
                                                            );
                                                            // Update the registerDoc field with the secure URL
                                                            form.setValue(
                                                                'registerDoc',
                                                                results.info
                                                                    .secure_url,
                                                            );
                                                            
                                                        }
                                                    }}
                                                    uploadPreset='relv_v2'>
                                                    {({ open }) => {
                                                        return (
                                                            <div
                                                                className='w-80'
                                                                onClick={() =>
                                                                    open()
                                                                }>
                                                                <p className='IDProff_343 mb-3'>
                                                                upload form
                                                                </p>
                                                                <div className='flex items-center gap-2 relative upload_box_327847523 py-2 px-3'>
                                                                    <svg
                                                                        width='16'
                                                                        height='16'
                                                                        viewBox='0 0 16 16'
                                                                        fill='none'
                                                                        xmlns='http://www.w3.org/2000/svg'>
                                                                        <g clipPath='url(#clip0_624_13487)'>
                                                                            <path
                                                                                d='M7.67217 1.99365C4.68362 1.99365 3.18936 1.99365 2.26093 2.92171C1.33252 3.84977 1.33252 5.34345 1.33252 8.33085C1.33252 11.3182 1.33252 12.8119 2.26093 13.74C3.18936 14.668 4.68362 14.668 7.67217 14.668C10.6606 14.668 12.1549 14.668 13.0834 13.74C14.0118 12.8119 14.0118 11.3182 14.0118 8.33085V7.99732'
                                                                                stroke='#2983D3'
                                                                                strokeLinecap='round'
                                                                            />
                                                                            <path
                                                                                d='M3.33252 13.9932C6.13917 10.8257 9.29331 6.62487 13.9992 9.77549'
                                                                                stroke='#2983D3'
                                                                            />
                                                                            <path
                                                                                d='M11.9971 1.33228V6.67102M14.6675 3.98494L9.32666 3.99486'
                                                                                stroke='#2983D3'
                                                                                strokeLinecap='round'
                                                                                strokeLinejoin='round'
                                                                            />
                                                                        </g>
                                                                        <defs>
                                                                            <clipPath id='clip0_624_13487'>
                                                                                <rect
                                                                                    width='16'
                                                                                    height='16'
                                                                                    fill='white'
                                                                                />
                                                                            </clipPath>
                                                                        </defs>
                                                                    </svg>

                                                                    
                                                                    <div className='scale-75'></div>
                                                                    {publicId ? (
                                                                        <p>
                                                                            {
                                                                                publicId
                                                                                    .info
                                                                                    .original_filename
                                                                            }
                                                                            .
                                                                            {
                                                                                publicId
                                                                                    .info
                                                                                    .format
                                                                            }
                                                                        </p>
                                                                    ) : <FormLabel>
                                                                    Upload
                                                                </FormLabel>}
                                                                </div>
                                                            </div>
                                                        );
                                                    }}
                                                </CldUploadWidget>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="flex items-center justify-start gap-2">
                            <Button
                                type='submit'
                                disabled={form.formState.isSubmitting}
                                className='w-40 create_color_34534'>
                                {form.formState.isSubmitting && (
                                    <Icons.spinner className='mr-2 h-4 w-4 animate-spin group-hover:text-gray-500' />
                                )}
                                SUBMIT
                            </Button>
                            <p className="by_submitting_the_form_43533">By submitting the form, you agree to our <span>Terms of service</span> and <span>Privacy Policy</span>.</p>
                            </div>
                        </form>
                    </Form>
            </div>
            </div>


        </div>
    );
};

export default page;
