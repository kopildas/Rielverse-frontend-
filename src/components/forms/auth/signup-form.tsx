'use client';

import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { UserRolesSchema } from '@/types/user';
import { getPhoneData } from '@/components/ui/custom/phone-input';
import { Textarea } from '@/components/ui/textarea';
import { useEffect, useState } from 'react';
import { Icons } from '@/components/ui/custom/icons';
import { useRouter, useSearchParams } from 'next/navigation';
import { ROUTES } from '@/config/routes';
import Link from 'next/link';
import { ToastError, ToastSuccess } from '@/components/ui/custom/toast';
import { PasswordInput } from '@/components/ui/custom/password-input';
import { Dropbox } from 'dropbox';
import { useAuthStore } from '@/store/authStore';
import { CldUploadWidget } from 'next-cloudinary';
import RielInterceptor from '@/lib/interceptor';

import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input'
import 'react-phone-number-input/style.css';

type UserRole = z.infer<typeof UserRolesSchema>;

const formSchema = z
    .object({
        email: z.string().email({
            message: 'Invalid email address',
        }),
        // password: z
        //     .string()
        //     .nonempty({
        //         message: 'Password is required',
        //     })
        //     .min(8, {
        //         message: 'Password must be at least 8 characters',
        //     }),
        username: z.string()
        .nonempty({
          message: 'Name is required',
        })
        .refine(value => {
          // Split on whitespace and remove empty strings
          const words = value.trim().split(/\s+/).filter(word => word.length > 0);
          return words.length >= 2;
        }, {
          message: 'Name must contain at least two words (e.g. "John Doe")',
        }),
        role: UserRolesSchema,
        address: z.string().optional(),
        phone: z.string().refine(
            (value) => {
                const phoneData = getPhoneData(value);
                return phoneData.isValid;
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
        const isAgentRole = data.role === 'Hatchling' || data.role === 'Stork';
      
        if (isAgentRole && !data.registerDoc) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `Register document is required for ${data.role}`,
            path: ['registerDoc'],
          });
        }
      
        if (isAgentRole && !data.address?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `Address is required for ${data.role}`,
            path: ['address'],
          });
        }
      
        if (data.role === 'User' && !!data.address?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Address is not required for User',
            path: ['address'],
          });
        }
      });
      

interface LoginFormProps {  
    reqfrom?: 'customer' | 'hatchling' | 'stork';
    rolePass?: UserRole;
    redirect?: string;
      }



export default function SignupForm({ reqfrom,rolePass,redirect  }: LoginFormProps) {
    const [isUser, setIsUser] = useState(true);
    const [publicId, setPublicId] = useState<any | null>(null);
    const params = useSearchParams();
    const router = useRouter();
    const redirectValue = redirect || params.get('redirect');
    const loginBase =
  reqfrom === 'hatchling'
    ? ROUTES.AUTH.HATCHLOGIN
    : reqfrom === 'stork'
    ? ROUTES.AUTH.STORKLOGIN
    : ROUTES.AUTH.LOGIN;

const loginUrl = redirectValue
  ? `${loginBase}?redirect=${encodeURIComponent(redirectValue)}`
  : loginBase;


    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            role: rolePass,
            address: 'fsd',
            username: '',
            email: '',
            // password: '',
            phone: '',
            emailActive: 'false',
            accountApproved: 'false',
            registerDoc: '',
        },
    });

    const { setEmail, setPassword,setUserRegistration } = useAuthStore();

    async function onSubmit(values: z.infer<typeof formSchema>) {
        // console.log("frp submit");
        try {
          const {
            email,
            username,
            role,
            address,
            registerDoc,
            emailActive,
            accountApproved,
          } = values;
      
          // Build payload
          let payload: any = {
            email,
            username,
            role,
            accountApproved,
            emailActive,
          };
      
          // For non-User roles, ensure file upload exists
          if (role !== 'User' || reqfrom === 'hatchling' || reqfrom === 'stork') {
            if (publicId) {
              payload = { ...payload, address, registerDoc };
            } else {
              ToastError('Please upload your file.');
              return;
            }
          }
      
        //   console.log('Payload:', JSON.stringify(payload, null, 2));
      
          // Use interceptor for registration call
          const result = await RielInterceptor.post<{ message: string }>(
            '/api/auth/register',
            payload
          );
      
          // interceptor unwraps response.data, so result is { message }
          setEmail(payload.email);
          localStorage.setItem('user_email', payload.email);
          ToastSuccess('OTP sent to ' + payload.email);
          setUserRegistration(true);
          const dest = redirectValue
            ? `/verify-otp?redirect=${encodeURIComponent(redirectValue)}`
            : '/verify-otp';
          router.push(dest);
          form.reset();
      
        } catch (err: any) {
          // interceptor errors surface here; data.message may hold API error
          const msg =
            err.response?.data?.message ||
            err.message ||
            'An error occurred during registration.';
          console.error('Error during registration:', msg);
          ToastError(msg);
        }
      }
      

    const value = form.watch('role');

    useEffect(() => {
        setIsUser(value === 'User');
        // Clear address when role changes (if needed)
        form.setValue('address', '');
        form.clearErrors('address');
    }, [value]);

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col justify-between h-full -green-400">
                <div className="flex flex-col gap-2 h-full justify-between">
                    <div className={`${reqfrom === 'customer' ? "block" : "hidden"} bg-red-300`}>
                    <FormField
                        control={form.control}
                        name="role"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <Tabs
                                        defaultValue={field.value}
                                        onValueChange={field.onChange}>
                                        <TabsList className="w-full">
                                            {['User', 'Agent'].map((val, key) => (
                                                <TabsTrigger
                                                    key={key}
                                                    className="w-1/2 data-[state=active]:bg-[#003780] data-[state=active]:text-primary-foreground"
                                                    value={val}>
                                                    {val}
                                                </TabsTrigger>
                                            ))}
                                        </TabsList>
                                    </Tabs>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    </div>
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                    <Input placeholder="Acme@gmail.com" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    {/* <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Password</FormLabel>
                                <FormControl>
                                    <PasswordInput placeholder="*********" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    /> */}
                    <FormField
                        control={form.control}
                        name="username"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Name</FormLabel>
                                <FormControl>
                                    <Input placeholder="John Watson" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                            <Controller
  control={form.control}
  name="phone"
  rules={{
    required: 'Phone number is required',
    validate: (value) =>
      (!!value && isValidPhoneNumber(value)) || 'Invalid phone number',
  }}
  render={({ field: { onChange, value } }) => (
    <FormItem>
      <FormLabel>Phone Number {reqfrom}</FormLabel>
      <FormControl>
        <PhoneInput
          international
          defaultCountry="US"
          value={value}
          onChange={onChange}
        />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
                        )}
                    />
                    {(!isUser || reqfrom === 'hatchling' || reqfrom === 'stork') && (
                        <>
                            <FormField
                                control={form.control}
                                name="address"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Address</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="Write your address here"
                                                className="resize-none"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            {/* File input for Agents */}
                            <FormField
                                control={form.control}
                                name="registerDoc"
                                render={() => (
                                    <FormItem>
                                        <FormControl>
                                            <CldUploadWidget
                                                onSuccess={(results: any) => {
                                                    if (results) {
                                                        setPublicId(results);
                                                        // Update the registerDoc field with the secure URL
                                                        form.setValue(
                                                            'registerDoc',
                                                            results.info.secure_url,
                                                        );
                                                        // console.log('Upload Result:', results);
                                                    }
                                                }}
                                                uploadPreset="relv_v2"
                                            >
                                                {({ open }) => {
                                                    return (
                                                        <div onClick={() => open()}>
                                                            <div className="flex items-center gap-2">
                                                                <FormLabel>Upload File</FormLabel>
                                                                <div className="scale-75">
                                                                    <svg
                                                                        width="19"
                                                                        height="20"
                                                                        viewBox="0 0 19 20"
                                                                        fill="none"
                                                                        xmlns="http://www.w3.org/2000/svg"
                                                                    >
                                                                        <path
                                                                            d="M17.8646 9.71982L10.2063 17.3782C9.26809 18.3164 7.99562 18.8434 6.6688 18.8434C5.34198 18.8434 4.0695 18.3164 3.1313 17.3782C2.19309 16.4399 1.66602 15.1675 1.66602 13.8407C1.66602 12.5138 2.19309 11.2414 3.1313 10.3032L10.7896 2.64482C11.4151 2.01935 12.2634 1.66797 13.148 1.66797C14.0325 1.66797 14.8808 2.01935 15.5063 2.64482C16.1318 3.27029 16.4831 4.11861 16.4831 5.00315C16.4831 5.8877 16.1318 6.73602 15.5063 7.36149L7.83963 15.0198C7.68478 15.1747 7.50095 15.2975 7.29862 15.3813C7.0963 15.4651 6.87945 15.5082 6.66046 15.5082C6.44147 15.5082 6.22462 15.4651 6.0223 15.3813C5.81998 15.2975 5.63615 15.1747 5.4813 15.0198C5.32645 14.865 5.20361 14.6811 5.11981 14.4788C5.036 14.2765 4.99287 14.0596 4.99287 13.8407C4.99287 13.6217 5.036 13.4048 5.11981 13.2025C5.20361 13.0002 5.32645 12.8163 5.4813 12.6615L12.5563 5.59482"
                                                                            stroke="black"
                                                                            strokeWidth="1.5"
                                                                            strokeLinecap="round"
                                                                            strokeLinejoin="round"
                                                                        />
                                                                    </svg>
                                                                </div>
                                                                {publicId && (
                                                                    <p>
                                                                        {
                                                                            publicId.info.original_filename
                                                                        }
                                                                        .
                                                                        {
                                                                            publicId.info.format
                                                                        }
                                                                    </p>
                                                                )}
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
                        </>
                    )}
                </div>
                <Button
                    type="submit"
                    disabled={form.formState.isSubmitting}
                    className="w-full bg-[#003780] mt-2"
                >
                    {form.formState.isSubmitting && (
                        <Icons.spinner className="mr-2 h-4 w-4 animate-spin group-hover:text-gray-500" />
                    )}
                    Submit
                </Button>
            </form>
            <div className="text-center text-sm">
                Already have an account?{' '}
                <Link
                     href={loginUrl}
                    className="underline underline-offset-4 text-[#003780] font-semibold cursor-pointer"
                >
                    Log In
                </Link>
            </div>
        </Form>
    );
}
