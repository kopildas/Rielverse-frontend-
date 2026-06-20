'use client';

import { useEffect, useRef, useState } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { Icons } from '@/components/ui/custom/icons';
import { useRouter, useSearchParams } from 'next/navigation';
import { ToastError, ToastSuccess } from '@/components/ui/custom/toast';
import { useAuthStore } from '@/store/authStore';

const formSchema = z.object({
    otp: z.string().length(4, { message: 'OTP must be exactly 4 digits' }),
});

export default function VerifyOTPForm() {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: { otp: '' },
    });
    const params = useSearchParams();
    const router = useRouter();
    const redirectValue = params.get('redirect');
    // const setToken = useAuthStore((state) => state.setToken);
    const user_email = useAuthStore(
        (state: { user_email: any }) => state.user_email,
    );

    // console.log('user_email lala ', user_email);

    const {
        setToken,
        setEmail,
        setUserId,
        setId,
        password,
        user_registration,
        setUserRegistration,
    } = useAuthStore();

    const {
        handleSubmit,
        setValue,
        formState: { isSubmitting },
    } = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: { otp: '' },
    });

    const [otpValues, setOtpValues] = useState(['', '', '', '']);

    const inputRefs = [
        useRef<HTMLInputElement>(null),
        useRef<HTMLInputElement>(null),
        useRef<HTMLInputElement>(null),
        useRef<HTMLInputElement>(null),
    ];

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>,
        index: number,
    ) => {
        const { value } = e.target;

        if (/^\d$/.test(value)) {
            const newOtpValues = [...otpValues];
            newOtpValues[index] = value;
            setOtpValues(newOtpValues);

            if (index < inputRefs.length - 1) {
                inputRefs[index + 1].current?.focus();
            }
        } else if (value === '') {
            const newOtpValues = [...otpValues];
            newOtpValues[index] = '';
            setOtpValues(newOtpValues);
        }
    };

    const handleKeyDown = (
        e: React.KeyboardEvent<HTMLInputElement>,
        index: number,
    ) => {
        // On backspace, if the field is empty, move focus to previous input
        if (
            (e.key === 'Backspace' || e.key === 'Delete') &&
            otpValues[index] === ''
        ) {
            if (index > 0) {
                inputRefs[index - 1].current?.focus();
            }
        }
    };

    useEffect(() => {
        setValue('otp', otpValues.join(''));
    }, [otpValues, setValue]);

    async function onSubmit(data: z.infer<typeof formSchema>) {
        // Prepare the OTP verification payload.
        const payload = {
            email: user_email,
            otp: Number(data.otp),
        };

        // console.log('payload frm verify ', payload);

        try {
            // Call the OTP verification API.

            const otpUrl = user_registration ? 'verify-otp' : 'login-otp';
            // console.log("otpUrlde sdhf  ",otpUrl)
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_TEST_SERVER}/api/auth/${otpUrl}`,
                {
                    method: 'POST',
                    headers: {
                        'content-type': 'application/json',
                    },
                    body: JSON.stringify(payload),
                },
            );

            const result = await response.json();

            console.log('result of otp frm kas ', result);
            // Check if OTP verification succeeded.
            if (!response.ok) {
                const errorMessage =
                    result.message ||
                    'OTP verification failed. Please check your OTP and try again.';
                ToastError(errorMessage);
                return;
            }

            const values = {
                email: user_email,
                password: password, // Ensure that password is defined appropriately.
            };

            setEmail(user_email);
            setUserId(result.userId);
            setId(result.id);

            // console.log('resukt of otp jahsjdh ', result);
console.log("typeof window ",typeof(window))
            if (typeof window !== 'undefined') {
                localStorage.setItem('user_email', user_email);
                localStorage.setItem('userId', result.userId);
                localStorage.setItem('id', result.id);
                localStorage.setItem('role', result.role);
            }
            document.cookie = `user_email=${values.email}; path=/;`;
            document.cookie = `role=${result.role}; path=/;`;

            // Prepare payload for JWT generation.
            const jwtPayload = {
                email: values.email,
                userId: String(result.userId),
                role: result.role,
                id: result.id,
            };

            // console.log('jwtPayload of otp jahsjdh ', jwtPayload);

            const jwtResponse = await fetch(
                `${process.env.NEXT_PUBLIC_TEST_SERVER}/api/auth/jwt`,
                {
                    method: 'POST',
                    headers: { 'content-type': 'application/json' },
                    body: JSON.stringify(jwtPayload),
                },
            );

            const jwtResult = await jwtResponse.json();

            // Handle JWT request errors.
            if (!jwtResponse.ok || !jwtResult.token) {
                const jwtErrorMessage =
                    jwtResult.message ||
                    'Login failed during token generation. Please try again later.';
                ToastError(jwtErrorMessage);
                return;
            }

            if (typeof window !== 'undefined') {
                setToken(jwtResult.token);
                localStorage.setItem('token', jwtResult.token);
                const isProduction =
                    process.env.NEXT_PUBLIC_NODE_ENV === 'production';
                document.cookie = `token=${jwtResult.token}; path=/; SameSite=Lax${isProduction ? '; Secure' : ''}`;
            }

            ToastSuccess('Login successful!');

            // Redirect the user based on the presence of a "redirect" query parameter.
            if (redirectValue) {
                // Decode the redirect URL value.
                const decodedRedirect = decodeURIComponent(redirectValue);
                // Remove the leading slash if needed (e.g., "/car" becomes "car") and build the URL.
                const redirectPath = decodedRedirect.startsWith('/')
                    ? decodedRedirect
                    : `/${decodedRedirect}`;
                window.location.href = redirectPath;
            } else {
                window.location.href = '/';
            }
        } catch (error: any) {
            ToastError(
                error.message ||
                    'An unexpected error occurred during OTP verification.',
            );
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
                <div id='inputs' className='flex justify-center'>
                    {otpValues.map((digit, index) => (
                        <input
                            key={index}
                            ref={inputRefs[index]}
                            type='number'
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handleChange(e, index)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            autoFocus={index === 0}
                            className='w-8 h-8 text-center border-b-2 border-gray-300 mx-2 focus:border-deepskyblue outline-none'
                        />
                    ))}
                </div>
                <Button
                    type='submit'
                    disabled={isSubmitting}
                    className='w-full bg-[#003780]'>
                    {isSubmitting && (
                        <Icons.spinner className='mr-2 h-4 w-4 animate-spin' />
                    )}
                    Verify
                </Button>
            </form>
        </Form>
    );
}
