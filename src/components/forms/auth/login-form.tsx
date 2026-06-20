'use client';

import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Icons } from '@/components/ui/custom/icons';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ToastError, ToastSuccess } from '@/components/ui/custom/toast';
import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { ROUTES } from '@/config/routes';
import RielInterceptor from '@/lib/interceptor';

const formSchema = z.object({
    email: z
        .string()
        .email({ message: 'Invalid email address' })
        .transform((s) => s.toLowerCase()),
});

interface LoginFormProps {
    redirect?: string;
    reqfrom?: string;
  }


export default function LoginForm({ redirect,reqfrom  }: LoginFormProps) {
    const params = useSearchParams();
    const router = useRouter();
    const redirectValue = redirect || params.get('redirect');


    // Extract only the pathname from redirectValue
    const cleanRedirectValue = redirectValue
    ? redirectValue.split('?')[0] // remove query params
    : null;

    
    // Build login base route
    const signupBase = reqfrom === 'hatchling'
        ? ROUTES.AUTH.HATCHLINGSIGNUP
        : reqfrom === 'stork'
        ? ROUTES.AUTH.STORKSIGNUP
        : ROUTES.AUTH.SIGNUP;

    // Final login URL (only path is passed, no query)
    const signupUrl = cleanRedirectValue
    ? `${signupBase}?redirect=${encodeURIComponent(cleanRedirectValue)}`
    : signupBase;



    const { setEmail } = useAuthStore();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: { email: '' },
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        try {
          // interceptor
          const payload = await RielInterceptor.post<{ message: string }>(
            '/api/auth/login',
            { email: values.email }
          );
      
          setEmail(values.email);
          localStorage.setItem('user_email', values.email);
          ToastSuccess('OTP sent to ' + values.email);
      
          const dest = redirectValue
            ? `/verify-otp?redirect=${encodeURIComponent(redirectValue)}`
            : '/verify-otp';
          router.push(dest);
      
        } catch (err: any) {
          // interceptor errors come through here

          if (err.response?.data?.message === 'User not found!') {
            router.push(reqfrom === 'hatchling' ? ROUTES.AUTH.HATCHLINGSIGNUP : reqfrom === 'stork' ? ROUTES.AUTH.STORKSIGNUP : ROUTES.AUTH.SIGNUP);
          } else {
            ToastError(err.response?.data?.message || err.message || 'An error occurred');
          }
        }
      }
      

    useEffect(() => {
        if (params.get('refresh') === 'true') {
            window.location.href = reqfrom === 'hatchling' ? ROUTES.AUTH.HATCHLOGIN : reqfrom === 'stork' ? ROUTES.AUTH.STORKLOGIN : ROUTES.AUTH.LOGIN;
        }
    }, [params]);

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
                <FormField
                    control={form.control}
                    name='email'
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input
                                    placeholder='you@example.com'
                                    {...field}
                                    onChange={(e) => {
                                        const lower =
                                            e.target.value.toLowerCase();
                                        field.onChange(lower);
                                    }}
                                    style={{ textTransform: 'lowercase' }}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <Button
                    type='submit'
                    disabled={form.formState.isSubmitting}
                    className='w-full bg-[#003780]'>
                    {form.formState.isSubmitting && (
                        <Icons.spinner className='mr-2 h-4 w-4 animate-spin' />
                    )}
                    Login
                </Button>
            </form>

            <div className='text-center text-sm'>
                Don’t have an account?{' '}
                <Link
                    href={signupUrl}                    
                    className='underline underline-offset-4 text-[#003780] font-semibold'>
                    Sign up
                </Link>
            </div>
        </Form>
    );
}
