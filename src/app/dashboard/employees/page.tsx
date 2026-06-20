'use client';

import React, { useState, useEffect, useCallback } from 'react';
import TableLayout from '@/components/table/TableLayout';
import { ColumnRenderers } from '@/utils/tableRenderers';
import Avatar1 from '@/assets/icons/icon_avatar1.svg';
import Avatar2 from '@/assets/icons/icon_avatar2.svg';
import { Drawer } from 'antd';
import { useAuthStore } from '@/store/authStore';
import '../agent/AgentPage.css';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
// import { getPhoneData, PhoneInput } from '@/components/ui/custom/phone-input';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { Input } from '@/components/ui/input';
import { CldUploadWidget } from 'next-cloudinary';
import { Textarea } from '@/components/ui/textarea';
import { Icons } from '@/components/ui/custom/icons';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/config/routes';
import Link from 'next/link';
import { ToastError, ToastSuccess } from '@/components/ui/custom/toast';
import AgentTableSkeleton from '@/components/skeletons/AgentTableSkeleton';
import RielInterceptor from '@/lib/interceptor';
import { Modal, Grid } from 'antd';
import { getPhoneData } from '@/components/ui/custom/phone-input';
import Image from 'next/image';
import Employee from '@/assets/icons/Employee.svg';
import Greetings from '@/components/Dashboard/Profile/Greetings';

const { useBreakpoint } = Grid;

const formSchema = z
    .object({
        email: z.string().email({
            message: 'Invalid email address',
        }),
        username: z.string().nonempty({
            message: 'Name is required',
        }),
        address: z.string().optional(),
        phone: z.string().optional(),
        registerDoc: z.string().optional(),
        emailActive: z.string().optional(),
        accountApproved: z.string().optional(),
        commission: z.string().optional(),
    })
    .superRefine((data, ctx) => {
        if (!data.registerDoc) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: 'Register document is required for Agents',
                path: ['registerDoc'],
            });
        }
        if (data.address === '') {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: 'Address is required for Agent',
                path: ['address'],
            });
        }
    });

const EmployeesPage = () => {
    const screens = useBreakpoint();
    const modalWidth = screens.xs ? '95%' : screens.sm ? '90%' : '100%';

    const [publicId, setPublicId] = useState<any | null>(null);

    const { user_email, token } = useAuthStore();
    const [loading, setLoading] = useState<boolean | null>(true);
    const [rows, setRows] = useState<any[]>([]);

    const [editDrawerOpen, setEditDrawerOpen] = useState(false);
    const [selectedAgent, setSelectedAgent] = useState<any | null>(null);

    const [selectedAgentDetails, setSelectedAgentDetails] = useState<
        any | null
    >(null); // Store selected agent's details
    const [isDrawerOpen, setIsDrawerOpen] = useState(false); // To manage Drawer visibility

    const [confirmModal, setConfirmModal] = useState({
        open: false,
        agent: null as any,
        action: '', // 'activate' | 'deactivate'
    });

    const [pdfFile, setPdfFile] = useState<{
        name: string;
        size: number;
        createdAt: string;
        blob: any;
    } | null>(null);
    const [pdfUrl, setPdfUrl] = useState<string | null>(null);

    const [quoteModalOpen, setQuoteModalOpen] = useState(false);
    const [quoteData, setQuoteData] = useState<any[]>([]);

    const startEditing = (row: any) => {
        setEditingRowId(row.id);
        setEditValues({
            username: row.username,
            email: row.email,
            rate: row.rate,
        });
        setSelectedAgent(row); // Set selected agent for drawer
        setEditDrawerOpen(true); // Open drawer
    };

    const columns = [
        'Name',
        // 'Email',
        'Created Date',
        'Employee Customers',
        'Action',
    ];

    const [editingRowId, setEditingRowId] = useState<string | null>(null);
    const [editValues, setEditValues] = useState<{
        username?: string;
        email?: string;
        rate?: string;
    }>({});

    // 1) Start editing: capture the row’s current values
    // const startEditing = (row: any) => {
    //     setEditingRowId(row.id);
    //     setEditValues({
    //         username: row.username,
    //         email: row.email,
    //         rate: row.rate,
    //     });
    // };

    // 2) Handle field changes
    const onChangeEdit = (field: keyof typeof editValues, value: string) => {
        setEditValues((prev) => ({ ...prev, [field]: value }));
    };

    // 3) Save: call update API then refresh
    const saveEdit = async () => {
        if (!editingRowId) return;
        try {
            const response = await RielInterceptor.put(
                `/api/admin/update-agent-info`,
                {
                    id: editingRowId,
                    username: editValues.username,
                    email: editValues.email,
                    rate: Number(editValues.rate),
                },
                {
                    params: { user: user_email },
                },
            );

            ToastSuccess('Employee updated successfully.');
            setEditingRowId(null);
            await fetchAgents();
        } catch (err: any) {
            const errorMessage =
                err.response?.data?.message ||
                err.message ||
                'Could not update employee';
            ToastError(errorMessage);
        }
    };

    const cancelEdit = () => {
        setEditingRowId(null);
        setEditValues({});
    };

    const handleDetails = (agent: any) => {
        setSelectedAgentDetails(agent); // Set the agent details
        setIsDrawerOpen(true); // Open the Drawer
    };

    // console.log('selectedAgentDetails ', selectedAgentDetails);

    // Toggle active/inactive
    const toggleActive = async (row: any) => {
        try {
            if (!row?.id) throw new Error('No employee selected');

            const response = await RielInterceptor.put(
                '/api/admin/update-agent-info',
                {
                    id: row.id,
                    accountApproved: !row.accountApproved,
                },
                {
                    params: { user: user_email },
                },
            );

            ToastSuccess('Status updated successfully');
            await fetchAgents(); // Refresh table data
        } catch (err: any) {
            const errorMessage =
                err.response?.data?.message ||
                err.message ||
                'Failed to update status';
            ToastError(errorMessage);
        }
    };

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            address: '',
            username: '',
            email: '',
            // password: '',
            phone: '',
            emailActive: 'false',
            accountApproved: 'false',
            registerDoc: '',
        },
    });

    const fetchAgents = useCallback(async () => {
        try {
            // const res = await fetch(
            //     `${process.env.NEXT_PUBLIC_TEST_SERVER}/api/admin/all-agent?user=${localStorage.getItem('user_email')}`,
            //     {
            //         method: 'GET',
            //         headers: {
            //             'Content-Type': 'application/json',
            //             Authorization: `Bearer ${localStorage.getItem('token')}`,
            //         },
            //     },
            // );
            const res = await RielInterceptor.get(
                `/api/admin/get-all-employees?user=${localStorage.getItem('user_email')}`,
            );

            const data = res.data;

            // console.log(
            //     'api/admin/get-all-employees?use data from interceptor ',
            //     data,
            // );

            const mapped = data
                .slice()
                .reverse()
                .map((agent: any) => ({
                    id: agent._id,
                    accountApproved: agent.accountApproved,
                    username: agent.username,
                    email: agent.email,
                    registerDoc: agent.registerDoc,
                    phoneNumber: agent.phoneNumber,
                    userId: agent.userId,
                    rate: String(agent.rate),
                    name: {
                        text: agent.username,
                        avatar: Avatar1,
                        otherData: agent.email,
                    },
                    createddate: new Date(agent.createdAt).toLocaleDateString(
                        'en-GB',
                    ),
                    agentcustomers: agent.total_quotes || 0,
                    commission: String(agent.rate),
                    // action array is no longer needed, we’ll render buttons manually
                }));
            setRows(mapped);
            setLoading(false);
        } catch (err) {
            console.error(err);
            ToastError((err as Error).message || 'Could not fetch agents');
            // setLoading(false);
        }
    }, [user_email, token]);

    useEffect(() => {
        fetchAgents();
    }, [fetchAgents]);

    async function onSubmit(values: z.infer<typeof formSchema>) {
        const { email, username, phone, address, registerDoc } = values;

        const digitsOnly: any = phone ? phone.replace(/\D/g, '') : '';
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
            email,
            username,
            address,
            registerDoc,
            phoneNumber: numericPhone,
        };

        try {
            const response = await RielInterceptor.post(
                '/api/admin/create-emp',
                payload,
                { params: { user: user_email } },
            );

            const result = response.data;

            if (response.status < 200 || response.status >= 300) {
                const serverMsg =
                    typeof result.message === 'string'
                        ? result.message
                        : 'Employee Creation failed. Please try again.';
                throw new Error(serverMsg);
            }

            ToastSuccess('Employee created successfully.');
            setAddAgentFlag(false);
            await fetchAgents();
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
    }

    const { add_agent_flag, setAddAgentFlag } = useAuthStore();

    const handleFilter = () => alert('Filter action triggered');
    const handleSort = () => alert('Sort action triggered');
    const handleExport = () => alert('Export action triggered');
    return (
        <>
            {loading ? (
                <AgentTableSkeleton />
            ) : (
                <>
                 <Greetings/>
                                {rows.length ? (
                    <TableLayout
                        quotesByAgent={true}
                        dashhome={false}
                        pageTitle='Employees List'
                        columns={columns}
                        rows={rows}
                        onFilter={handleFilter}
                        onSort={handleSort}
                        onExport={handleExport}
                        renderCell={(column, value, row) => {
                            const isEditing = row.id === editingRowId;

                            // — Editable cells —
                            // if (isEditing && column === 'Name') {
                            //     return (
                            //         <Input
                            //             value={editValues.username}
                            //             onChange={(e) =>
                            //                 onChangeEdit(
                            //                     'username',
                            //                     e.target.value,
                            //                 )
                            //             }
                            //         />
                            //     );
                            // }
                            // if (isEditing && column === 'Email') {
                            //     return (
                            //         <Input
                            //             value={editValues.email}
                            //             onChange={(e) =>
                            //                 onChangeEdit(
                            //                     'email',
                            //                     e.target.value,
                            //                 )
                            //             }
                            //         />
                            //     );
                            // }
                            // if (isEditing && column === 'Commission') {
                            //     return (
                            //         <Input
                            //             type='number'
                            //             value={editValues.rate}
                            //             onChange={(e) =>
                            //                 onChangeEdit('rate', e.target.value)
                            //             }
                            //         />
                            //     );
                            // }

                            // — Action column: Detail / Edit / Active —
                            if (column === 'Action') {
                                if (isEditing) {
                                    return (
                                        <div className='flex gap-2'>
                                            <Button
                                                className='bg-white hover:bg-blue-400 hover:text-white transition-colors duration-300 ease-in-out text-blue-600 border'
                                                onClick={saveEdit}>
                                                OK
                                            </Button>
                                            <Button
                                                className='bg-red-200 text-gray-700 border hover:bg-red-400 transition-colors duration-300 ease-in-out'
                                                variant='secondary'
                                                onClick={cancelEdit}>
                                                Cancel
                                            </Button>
                                        </div>
                                    );
                                } else {
                                    return (
                                        <div className='flex gap-2 Arboria_font'>
                                            <Button
                                                className='bg-white text-blue-600 border hover:bg-blue-400 hover:text-white transition-colors duration-300 ease-in-out'
                                                onClick={() =>
                                                    handleDetails(row)
                                                }>
                                                Details
                                            </Button>

                                            <Button
                                                className='bg-white text-gray-400 border hover:border-gray-300 hover:text-gray-500 transition-colors duration-300 ease-in-out '
                                                onClick={() =>
                                                    startEditing(row)
                                                }>
                                                {' '}
                                                <svg
                                                    width='16'
                                                    height='16'
                                                    viewBox='0 0 16 16'
                                                    fill='none'
                                                    xmlns='http://www.w3.org/2000/svg'>
                                                    <path
                                                        d='M3.99984 7.33346V4.13346C3.99984 3.38673 3.99984 3.01308 4.14516 2.72786C4.27299 2.47698 4.47682 2.27316 4.7277 2.14532C5.01292 2 5.38656 2 6.1333 2H9.11631C9.19802 2 9.26951 2 9.33317 2.00058M13.3325 6C13.3332 6.06374 13.3332 6.13531 13.3332 6.21712V11.869C13.3332 12.6143 13.3332 12.987 13.188 13.2719C13.0602 13.5228 12.8558 13.727 12.6049 13.8548C12.32 14 11.9472 14 11.2019 14L8.6665 14M13.3325 6C13.3307 5.80967 13.3237 5.68917 13.2961 5.57422C13.2634 5.43817 13.2093 5.30809 13.1362 5.1888C13.0538 5.05424 12.9391 4.93926 12.7085 4.70865L10.6248 2.625C10.3944 2.39454 10.2789 2.27904 10.1444 2.19661C10.0251 2.12351 9.89511 2.0695 9.75907 2.03684C9.64406 2.00923 9.52359 2.00231 9.33317 2.00058M13.3325 6H13.3333M13.3325 6H11.4644C10.7192 6 10.346 6 10.061 5.85482C9.81015 5.72699 9.60633 5.52261 9.47849 5.27173C9.33317 4.98651 9.33317 4.6134 9.33317 3.86667V2.00058M5.99984 9.33333L7.33317 10.6667M2.6665 14V12.3333L7.6665 7.33333L9.33317 9L4.33317 14H2.6665Z'
                                                        stroke='#99B2C6'
                                                        strokeLinecap='round'
                                                        strokeLinejoin='round'
                                                    />
                                                </svg>
                                                <p>Edit</p>
                                            </Button>
                                            <Button
                                                className={`${
                                                    !row.accountApproved
                                                        ? 'border border-green-300 bg-green-50 text-green-500'
                                                        : 'border border-red-300 bg-red-50 text-red-500'
                                                }`}
                                                onClick={() =>
                                                    setConfirmModal({
                                                        open: true,
                                                        agent: row,
                                                        action: row.accountApproved
                                                            ? 'deactivate'
                                                            : 'activate',
                                                    })
                                                }>
                                                {row.accountApproved
                                                    ? 'Deactivate'
                                                    : 'Activate'}
                                            </Button>
                                        </div>
                                    );
                                }
                            }

                            // — All other cells —
                            if (column === 'Name')
                                return ColumnRenderers.Name(row.name);
                            // if (column === 'Email')
                            //     return ColumnRenderers.Email(row.email);
                            if (column === 'Commission')
                                return ColumnRenderers.Commission(
                                    row.commission,
                                );
                            if (column === 'Created Date')
                                return ColumnRenderers.CreatedDate(
                                    row.createddate,
                                );
                            if (column === 'Employee Customers')
                                return ColumnRenderers.AgentCustomers(
                                    row.agentcustomers,
                                );

                            return ColumnRenderers.Common(value);
                        }}
                    />
                    ) : (
                        <div className='flex flex-col w-full h-[calc(100vh-150px)] items-center justify-center'>
                            <Image
                                src={Employee!}
                                alt=''
                                width={46}
                                height={46}
                                className='aspect-square'
                            />
                            <p className='no_Quotation_found_4985345 Arboria_font'>
                                No Employee Found
                            </p>
                            
                                <div onClick={() => {
                            setAddAgentFlag(true);
                        }} className='py-2 px-3 cursor-pointer md:px-4 min-w-max block max-md:text-xs rounded-full bg-primary uppercase text-white mt-3'>
                                 Add Employee
                                </div>
                            
                        </div>
                    )}
                    <Modal
                        className='Arboria_font'
                        // title='Employee Quotes'
                        open={quoteModalOpen}
                        onCancel={() => setQuoteModalOpen(false)}
                        footer={null}
                        width={modalWidth}>
                        <TableLayout
                            quotesByAgent={false}
                            dashhome={false}
                            pageTitle='Employee Quotes'
                            columns={[
                                'Name',
                                'Email',
                                'Model',
                                'Make',
                                'Created Date',
                                'Status',
                            ]}
                            rows={quoteData.map((quote, index) => ({
                                name: {
                                    text:
                                        quote?.ProposalDetails
                                            ?.PolicyCustomerList?.[0]
                                            ?.ProposerName || 'N/A',
                                    avatar: Avatar1, // or random avatar
                                    otherData: quote?.ProposalDetails
                                    ?.PolicyCustomerList?.[0]?.Email ||
                                'N/A',
                                },
                                email:
                                    quote?.ProposalDetails
                                        ?.PolicyCustomerList?.[0]?.Email ||
                                    'N/A',
                                modelandmake: {
                                    name:
                                        quote?.ProposalDetails
                                            ?.PolicyLobList?.[0]
                                            ?.PolicyRiskList?.[0]?.Make ||
                                        'N/A',
                                    modelCode:
                                        quote?.ProposalDetails
                                            ?.PolicyLobList?.[0]
                                            ?.PolicyRiskList?.[0]?.Model ||
                                        'N/A',
                                    engineSize:
                                        quote?.ProposalDetails
                                            ?.PolicyLobList?.[0]
                                            ?.PolicyRiskList?.[0]
                                            ?.EngineCapacity || 'N/A',
                                },
                                make:
                                    quote?.ProposalDetails?.PolicyLobList?.[0]
                                        ?.PolicyRiskList?.[0]?.Make || 'N/A',
                                model:
                                    quote?.ProposalDetails?.PolicyLobList?.[0]
                                        ?.PolicyRiskList?.[0]?.Model || 'N/A',
                                createddate:
                                    quote?.ProposalDetails?.EffectiveDate ||
                                    'N/A',
                                status: [
                                    'Entry',
                                    'Entry',
                                    'Bound',
                                    'Issued',
                                    'Rejected',
                                    'Underwriting',
                                ][quote?.ProposalStatus || 0],
                            }))}
                            renderCell={(column, value, row) => {
                                if (column === 'Name')
                                    return ColumnRenderers.Name(value);
                                // if (column === 'Email')
                                //     return ColumnRenderers.Email(value);
                                else if (column === 'Model') {
                                    return ColumnRenderers.Model(row.model);
                                } else if (column === 'Make') {
                                    return ColumnRenderers.Make(row.make);
                                }
                                if (column === 'Created Date')
                                    return ColumnRenderers.CreatedDate(value);
                                if (column === 'Status')
                                    return ColumnRenderers.Status(value);
                                return ColumnRenderers.Common(value);
                            }}
                        />
                    </Modal>

                    <Modal
                        className='Arboria_font'
                        open={confirmModal.open}
                        onCancel={() =>
                            setConfirmModal({
                                open: false,
                                agent: null,
                                action: '',
                            })
                        }
                        onOk={async () => {
                            await toggleActive(confirmModal.agent);
                            setConfirmModal({
                                open: false,
                                agent: null,
                                action: '',
                            });
                        }}
                        okText='Yes'
                        cancelText='Cancel'>
                        <p className='font-semibold text-lg mb-2'>
                            Are you sure you want to {confirmModal.action} this
                            employee?
                        </p>
                        <p>
                            This action will immediately apply changes to their
                            access status.
                        </p>
                    </Modal>

                    {/* edit drwAER */}
                    <Drawer
                        className='!z-10 Arboria_font'
                        placement='right'
                        width={650}
                        onClose={() => {
                            cancelEdit();
                            setEditDrawerOpen(false);
                        }}
                        open={editDrawerOpen}
                        closable={false}>
                        <p className='add_new_agent_2342'>Edit Employee</p>

                        {/* Render fields similar to create form or simplified for just name, email, rate */}
                        <div className='space-y-6 mt-8'>
                            <div className='w-80'>
                                <label className='block mb-1'>Name</label>
                                <Input
                                    value={editValues.username}
                                    onChange={(e) =>
                                        onChangeEdit('username', e.target.value)
                                    }
                                />
                            </div>
                            <div className='w-80'>
                                <label className='block mb-1'>Email</label>
                                <Input
                                    value={editValues.email}
                                    onChange={(e) =>
                                        onChangeEdit('email', e.target.value)
                                    }
                                />
                            </div>
                            {/* <div className='w-80'>
                                <label className='block mb-1'>Commission</label>
                                <Input
                                    type='number'
                                    value={editValues.rate}
                                    onChange={(e) =>
                                        onChangeEdit('rate', e.target.value)
                                    }
                                />
                            </div> */}

                            <div className='flex gap-3'>
                                <Button
                                    className='w-32 bg-blue-500 text-white'
                                    onClick={async () => {
                                        await saveEdit();
                                        setEditDrawerOpen(false);
                                    }}>
                                    Save
                                </Button>
                                <Button
                                    className='w-32 bg-gray-200 text-gray-700'
                                    onClick={() => {
                                        cancelEdit();
                                        setEditDrawerOpen(false);
                                    }}>
                                    Cancel
                                </Button>
                            </div>
                        </div>
                    </Drawer>

                    {/* Details drawer */}
                    <Drawer
                        title='Employee Details'
                        closable={false}
                        placement='right'
                        width={765}
                        onClose={() => setIsDrawerOpen(false)}
                        open={isDrawerOpen}>
                        {selectedAgentDetails ? (
                            <div className='space-y-4'>
                                <div className='w-full flex !Arboria_font items-start justify-between gap-5'>
                                    <div className='w-[100%]  quotenumber_box_3422 quotenumber_box_3422_bg'>
                                        <p className='quote_number_34345 !Arboria_font'>
                                            {`Employee ID: ${selectedAgentDetails.userId || 'N/A'}`}
                                        </p>
                                        <p className='issue_Data_34345 pt-2'>
                                            Created At:{' '}
                                            {selectedAgentDetails.createddate ||
                                                'N/A'}
                                        </p>
                                    </div>
                                </div>

                                <div className='quotenumber_box_3422'>
                                    <p className='Policyinfo_35434533'>
                                        Agent Info
                                    </p>

                                    <div className='flex w-full gap-4'>
                                        <div className='w-[29%] bg--200'>
                                            <div className='mt-5'>
                                                <p className='font-bold policy_details_txt_000999'>
                                                    Username
                                                </p>
                                                <p className='policy_details_sub_txt_000999 break-words whitespace-normal'>
                                                    {selectedAgentDetails.username ||
                                                        'N/A'}
                                                </p>
                                            </div>
                                            <div className='mt-5'>
                                                <p className='font-bold policy_details_txt_000999'>
                                                    Email
                                                </p>
                                                <p className='policy_details_sub_txt_000999 break-words whitespace-normal'>
                                                    {selectedAgentDetails.email ||
                                                        'N/A'}
                                                </p>
                                            </div>
                                            <div className='mt-5'>
                                                <p className='font-bold policy_details_txt_000999'>
                                                    Phone Number
                                                </p>
                                                <p className='policy_details_sub_txt_000999 break-words whitespace-normal'>
                                                    {selectedAgentDetails.phoneNumber ||
                                                        'N/A'}
                                                </p>
                                            </div>
                                            <div className='mt-5'>
                                                <p className='font-bold policy_details_txt_000999'>
                                                    Address
                                                </p>
                                                <p className='policy_details_sub_txt_000999 break-words whitespace-normal'>
                                                    {selectedAgentDetails.address ||
                                                        'N/A'}
                                                </p>
                                            </div>
                                        </div>

                                        <div className='verticle_devider_3399'></div>

                                        <div className='w-[29%] bg--300'>
                                            <div className='mt-5'>
                                                <p className='font-bold policy_details_txt_000999'>
                                                    Registration Document
                                                </p>
                                                <a
                                                    href={
                                                        selectedAgentDetails.registerDoc
                                                    }
                                                    target='_blank'
                                                    rel='noopener noreferrer'>
                                                    <p className='policy_details_sub_txt_000999 break-words whitespace-normal text-blue-600'>
                                                        View Document
                                                    </p>
                                                </a>
                                            </div>
                                            <div className='mt-5'>
                                                <p className='font-bold policy_details_txt_000999'>
                                                    Account Approved
                                                </p>
                                                <p className='policy_details_sub_txt_000999 break-words whitespace-normal'>
                                                    {selectedAgentDetails.accountApproved
                                                        ? 'Yes'
                                                        : 'No'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Document Section */}
                                <div className='quotenumber_box_3422'>
                                    <p className='Policyinfo_35434533'>
                                        Documents
                                    </p>
                                    <div className='document_box w-full bg-[#13519C26] rounded-[5px] mt-3 px-5 flex items-start justify-start'>
                                        <p className='document_txt w-1/2'>
                                            Document Name
                                        </p>
                                        <p className='document_txt w-1/2'>
                                            Timestamp
                                        </p>
                                        <p className='document_txt w-1/2'>
                                            File Size
                                        </p>
                                        <p className='document_txt w-1/6'></p>
                                    </div>
                                    <div className='document_box w-full pt-1 px-5 flex items-end justify-start'>
                                        <p className='document_txt !text-[#000000]  w-[30%] md:w-1/2 bg-00 break-words whitespace-normal '>
                                            {selectedAgentDetails.registerDoc
                                                ? selectedAgentDetails.registerDoc
                                                      .split('/')
                                                      .pop()
                                                : 'No document'}
                                        </p>

                                        <p className='document_txt !text-[#000000] w-[30%] md:w-1/2 bg-00 items-start'>
                                            {new Date().toLocaleDateString() ||
                                                'N/A'}
                                        </p>
                                        <p className='document_txt !text-[#000000] w-[30%] md:w-1/2 bg-gr00'>
                                            {selectedAgentDetails.registerDoc
                                                ? 'N/A'
                                                : 'N/A'}
                                        </p>

                                        {selectedAgentDetails.registerDoc && (
                                            <a
                                                href={
                                                    selectedAgentDetails.registerDoc
                                                }
                                                download
                                                className='text-blue-600 w-1/6 flex items-center justify-center bg00 underline'>
                                                <svg
                                                    width='22'
                                                    height='22'
                                                    viewBox='0 0 22 22'
                                                    fill='none'
                                                    xmlns='http://www.w3.org/2000/svg'>
                                                    <path
                                                        d='M3.66675 6.41659C4.20743 6.97286 5.6465 9.16659 6.41675 9.16659C7.187 9.16659 8.62606 6.97286 9.16675 6.41659M6.41675 8.24992V1.83325'
                                                        stroke='#003780'
                                                        strokeWidth='1.5'
                                                        strokeLinecap='round'
                                                        strokeLinejoin='round'
                                                    />
                                                    <path
                                                        d='M3.66675 11.9166V13.3321C3.66675 16.3067 3.66675 17.794 4.47898 18.8014C4.64307 19.0049 4.82845 19.1902 5.03197 19.3543C6.03937 20.1666 7.52667 20.1666 10.5012 20.1666C11.148 20.1666 11.4713 20.1666 11.7675 20.0621C11.8291 20.0404 11.8894 20.0153 11.9484 19.9872C12.2317 19.8516 12.4603 19.623 12.9177 19.1657L17.2594 14.8239C17.7894 14.294 18.0543 14.029 18.1939 13.6921C18.3334 13.3552 18.3334 12.9805 18.3334 12.2311V9.16659C18.3334 5.70962 18.3334 3.98114 17.2594 2.90719C16.1856 1.83325 14.457 1.83325 11.0001 1.83325M11.9167 19.7083V19.2499C11.9167 16.6572 11.9167 15.3609 12.7222 14.5554C13.5277 13.7499 14.824 13.7499 17.4167 13.7499H17.8751'
                                                        stroke='#003780'
                                                        strokeWidth='1.5'
                                                        strokeLinecap='round'
                                                        strokeLinejoin='round'
                                                    />
                                                </svg>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <p>No agent selected.</p>
                        )}
                    </Drawer>

                    {/* add new employee */}
                    <div className='!z-10'>
                        <Drawer
                            className='!z-10'
                            // title="Policy Details"
                            closable={false}
                            placement='right'
                            width={650}
                            onClose={() => setAddAgentFlag(false)}
                            open={add_agent_flag}>
                            <p className='add_new_agent_2342'>
                                Add New Employee
                            </p>
                            <Form {...form}>
                                <form
                                    onSubmit={form.handleSubmit(onSubmit)}
                                    className='space-y-6'>
                                    <div className='flex flex-col gap-7 mt-8'>
                                        <FormField
                                            control={form.control}
                                            name='username'
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>
                                                        Profile Name
                                                    </FormLabel>
                                                    <FormControl>
                                                        <div className='relative w-80'>
                                                            <svg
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
                                                            </svg>

                                                            <svg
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
                                                            </svg>

                                                            <Input
                                                                {...field}
                                                                placeholder='Name'
                                                                className='input-with-icon pl-10 pb-2  border-2 border-[#D9E1E7] focus:border-[#9ac8ecb6] transition duration-300 ease-in-out'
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
                                                    <FormLabel>Email</FormLabel>
                                                    <FormControl>
                                                        <div className='relative w-80 flex items-center justify-center'>
                                                            <svg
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
                                                            </svg>

                                                            <Input
                                                                placeholder='example@gmail.com'
                                                                {...field}
                                                                className='input-with-icon pl-10  border-2 border-[#D9E1E7] focus:border-[#9ac8ecb6] transition duration-300 ease-in-out pb-2'
                                                            />
                                                        </div>
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            control={form.control}
                                            name='phone'
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>
                                                        Phone Number
                                                    </FormLabel>
                                                    <FormControl>
                                                        <div className=' w-80'>
                                                            <PhoneInput
                                                                {...field}
                                                                country={'us'} // Set a default country, e.g., US
                                                                onChange={(
                                                                    phone,
                                                                ) => {
                                                                    // Capture the phone number whenever it changes
                                                                    form.setValue(
                                                                        'phone',
                                                                        phone,
                                                                    ); // Update form value
                                                                }}
                                                                inputProps={{
                                                                    name: 'phone',
                                                                    required:
                                                                        true,
                                                                    autoFocus:
                                                                        true,
                                                                }}
                                                            />
                                                        </div>
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            control={form.control}
                                            name='address'
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>
                                                        Address
                                                    </FormLabel>
                                                    <FormControl>
                                                        {/* <textarea name="" id="" cols="30" rows="10"></textarea> */}
                                                        <Textarea
                                                            placeholder=''
                                                            {...field}
                                                            className='input-with-icon w-80 border-2 border-[#D9E1E7] focus:border-[#9ac8ecb6] transition duration-300 ease-in-out pb-2'
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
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
                                                                        results
                                                                            .info
                                                                            .secure_url,
                                                                    );
                                                                    // console.log(
                                                                    //     'Upload Result:',
                                                                    //     results,
                                                                    // );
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
                                                                            ID
                                                                            Proff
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
                                                                            ) : (
                                                                                <FormLabel>
                                                                                    Upload
                                                                                </FormLabel>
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

                                        {/* <FormField
                                            control={form.control}
                                            name='commission'
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>
                                                        Commission Percentage
                                                    </FormLabel>
                                                    <FormControl>
                                                        <div className='relative w-80'>
                                                            <svg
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
                                                            </svg>

                                                            <svg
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
                                                            </svg>

                                                            <Input
                                                                {...field}
                                                                placeholder='%'
                                                                className='input-with-icon pl-10 pb-2  border-2 border-[#D9E1E7] focus:border-[#9ac8ecb6] transition duration-300 ease-in-out'
                                                            />
                                                        </div>
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        /> */}
                                    </div>
                                    <Button
                                        type='submit'
                                        disabled={form.formState.isSubmitting}
                                        className='w-40 create_color_34534'>
                                        {form.formState.isSubmitting && (
                                            <Icons.spinner className='mr-2 h-4 w-4 animate-spin group-hover:text-gray-500' />
                                        )}
                                        Create
                                    </Button>
                                </form>
                            </Form>
                        </Drawer>
                    </div>
                </>
            )}
        </>
    );
};

export default EmployeesPage;
