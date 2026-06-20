import { z } from 'zod';

export const quoteCarFormFields = [
    {
        label: 'Full Name',
        model: 'fullName',
        type: 'text' as const,
        options: [] as string[],
        className: '',
    },
    // {
    //     label: 'Email Address',
    //     model: 'email',
    //     type: 'email' as const,
    //     options: [] as string[],
    //     className: '',
    // },
    {
        label: 'Mobile No',
        model: 'mobile',
        type: 'tel' as const,
        options: [] as string[],
        className: '',
    },
]


export const quoteConfirmationFormFields = [
    // {
    //     label: 'Full Name',
    //     model: 'fullName',
    //     type: 'text' as const,
    //     options: [] as string[],
    //     className: '',
    // },
    {
        label: 'Email Address',
        model: 'email',
        type: 'email' as const,
        options: [] as string[],
        className: '',
    },
    // {
    //     label: 'Mobile No',
    //     model: 'mobile',
    //     type: 'tel' as const,
    //     options: [] as string[],
    //     className: '',
    // },
    // {
    //     label: 'Manufacture Date',
    //     model: 'manufactureDate',
    //     type: 'date' as const,
    //     options: [] as string[],
    //     className: '',
    // },
    {
        label: 'Address',
        model: 'address',
        type: 'text' as const,
        options: [] as string[],
        className: 'md:col-span-2',
    },
    // {
    //     label: 'Policy start date ?',
    //     model: 'policyStartDate',
    //     type: 'date' as const,
    //     options: [] as string[],
    //     className: '',
    // },
    {
        label: 'Years of driving',
        model: 'yearsDriving',
        type: 'select' as const,
        options: Array.from({ length: 30 }).map((_, index) =>
            (index + 1).toString(),
        ),
        className: '',
    },
    {
        label: 'Registration No.',
        model: 'registrationNo',
        type: 'text' as const,
        options: [] as string[],
        className: '',
    },
    {
        label: 'Chassis No.',
        model: 'chassisNo',
        type: 'text' as const,
        options: [] as string[],
        className: '',
    },
    // {
    //     label: 'Engine No.',
    //     model: 'engineNo',
    //     type: 'text' as const,
    //     options: [] as string[],
    //     className: '',
    // },
    {
        label: 'Occupation',
        model: 'occupation',
        type: 'text' as const,
        options: [] as string[],
        className: '',
    },
];

export const defaultValues = {
    // fullName: '',
    email: '',
    // mobile: '',
    // manufactureDate: '',
    address: '',
    // policyStartDate: '',
    yearsDriving: '',
    registrationNo: '',
    chassisNo: '',
    // engineNo: '',
    occupation: '',
};
export const defaultCarPageFormValues = {
    fullName: '',
    // email: '',
    mobile: '',
 
};

const isRequired = (arg: string) => {
    return z
        .string()
        .nonempty({
            message: `${arg} is required`,
        })
        .min(1, {
            message: `${arg} is required`,
        });
};

export const QuoteConfirmationSchema = z.object({
    // fullName: isRequired('Fullname'),
    email: isRequired('Email'),
    // mobile: isRequired('Mobile number'),
    // manufactureDate: z.date({ message: 'Manufacture date is required' }),
    address: isRequired('Address'),
    // policyStartDate: z.date({ message: 'Policy start date is required' }),
    yearsDriving: isRequired('Years of driving'),
    registrationNo: isRequired('Registration number'),
    chassisNo: isRequired('Chassis number'),
    // engineNo: isRequired('Engine number'),
    occupation: isRequired('Occupation'),
});
export const QuoteCarPageSchema = z.object({
    fullName: isRequired('Fullname'),
    mobile: z
      .string()
      .min(1, { message: 'Mobile number is required' })
      .regex(/^\d+$/, { message: 'Digits only' })
      .min(10, { message: 'At least 10 digits' })   // adjust to your rule
      .max(15, { message: 'At most 15 digits' }),   // adjust to your rule
  });
  
