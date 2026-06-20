'use client';

import React, { useState, useEffect, useCallback } from 'react';
import TableLayout from '@/components/table/TableLayout';
import { ColumnRenderers } from '@/utils/tableRenderers';
import Avatar1 from '../../../assets/icons/icon_avatar1.svg';
import Avatar2 from '../../../assets/icons/icon_avatar2.svg';
import { Drawer } from 'antd';
import { useAuthStore } from '@/store/authStore';
import './AgentPage.css';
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
import { Modal, Grid,Tabs  } from 'antd';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import Image from 'next/image';
import Agent from '@/assets/icons/agent.svg';
import Greetings from '@/components/Dashboard/Profile/Greetings';

const { useBreakpoint } = Grid;

const formSchema = z
    .object({
        email: z.string().email({
            message: 'Invalid email address',
        }),
        username: z
            .string()
            .nonempty({ message: 'Name is required' })
            .refine((val) => val.trim().split(/\s+/).length >= 2, {
                message: 'Full name must contain at least two words',
            }),

        address: z.string().optional(),
        phone: z.string().optional(),
        registerDoc: z.string().optional(),
        emailActive: z.string().optional(),
        accountApproved: z.string().optional(),
        commission: z
            .string()
            .transform((val) => Number(val))
            .refine((val) => !isNaN(val), {
                message: 'Commission must be a number',
            }),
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

const AgentPage = () => {
    const screens = useBreakpoint();
    const modalWidth = screens.xs ? '95%' : screens.sm ? '90%' : '100%';

    const [publicId, setPublicId] = useState<any | null>(null);

    const { user_email, token } = useAuthStore();
    const [loading, setLoading] = useState<boolean | null>(true);
    const [rows, setRows] = useState<any[]>([]);

    const [editDrawerOpen, setEditDrawerOpen] = useState(false);
    const [selectedAgent, setSelectedAgent] = useState<any | null>(null);

    const [confirmModal, setConfirmModal] = useState({
        open: false,
        agent: null as any,
        action: '', // 'activate' | 'deactivate'
    });

    const [quoteModalOpen, setQuoteModalOpen] = useState(false);
    const [quoteData, setQuoteData] = useState<any[]>([]);


    const [activeTab, setActiveTab] = useState<'quotes' | 'policies'>('quotes');
    const [policiesData, setPoliciesData] = useState<any[]>([]);
    const [policiesLoading, setPoliciesLoading] = useState(false);

    const fetchPolicies = useCallback(async (agentId: string) => {
    try {
        setPoliciesLoading(true);
        const res = await RielInterceptor.get(
        `/api/admin/specific-agent-policies/${agentId}`,
        { params: { user: user_email } }
        );
        // Adjust this shape to whatever your API returns
        const payload = res.data;
        // Example: prefer array at root; otherwise, try first item list fallbacks
        const list =
        Array.isArray(payload) ? payload :
        payload?.policies ??
        payload?.[0]?.policies ??
        [];
        setPoliciesData(list);
    } catch (err: any) {
        ToastError(err.response?.data?.message || 'Failed to fetch policies');
    } finally {
        setPoliciesLoading(false);
    }
    }, [user_email]);




    const startEditing = (row: any) => {
        console.log("row from edit ",row)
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
        'Agent Customers',
        'Commission',
        'Status',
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

            ToastSuccess('Agent updated successfully.');
            setEditingRowId(null);
            await fetchAgents();
        } catch (err: any) {
            const errorMessage =
                err.response?.data?.message ||
                err.message ||
                'Could not update agent';
            ToastError(errorMessage);
        }
    };

    const cancelEdit = () => {
        setEditingRowId(null);
        setEditValues({});
    };

    const handleDetails = async (agent: any) => {
        // console.log('agent hihih ', agent);
        try {
            setSelectedAgent(agent);              
            setActiveTab('quotes'); 
            const res = await RielInterceptor.get(
                `/api/admin/specific-agent-proposals/${agent.id}?agentType=Hatchling`,
                {
                    params: { user: user_email },
                },
            );

            const proposals = res.data?.[0]?.proposals || [];

            setQuoteData(proposals);
            setQuoteModalOpen(true);
        } catch (err: any) {
            ToastError(err.response?.data?.message || 'Failed to fetch quotes');
        }
    };

    // Toggle active/inactive
    const toggleActive = async (row: any) => {
        try {
            if (!row?.id) throw new Error('No agent selected');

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
                `/api/admin/all-agent?agentType=Hatchling&user=${localStorage.getItem('user_email')}`,
            );

            const data = res.data;

            console.log('agent data from interceptor ', data);

            const mapped = data
                .slice()
                .reverse()
                .map((agent: any) => ({
                    id: agent._id,
                    accountApproved: agent.accountApproved,
                    username: agent.username,
                    email: agent.email,
                    rate: String(agent.rate),
                    name: {
                        text: agent.username,
                        avatar: Avatar1,
                        otherData: agent.email,
                    },
                    createddate: new Date(agent.createdAt).toLocaleDateString(
                        'en-GB',
                    ),
                    agentcustomers: agent.total_quotes,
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
        const { email, username, phone, address, registerDoc, commission } =
            values;

        let numericPhone;

        try {
            // if (!username.includes(' ')) {
            //     console.error(
            //         'Username validation failed—no space found:',
            //         username,
            //     );
            //     throw new Error(
            //         'Username must contain a space (e.g. "first last").',
            //     );
            // }
            if (phone) {
                const digitsOnly = phone.replace(/\D/g, '');
                numericPhone = Number(digitsOnly);

                if (!digitsOnly || Number.isNaN(numericPhone)) {
                    console.error('Invalid phone number format:', phone);
                    throw new Error('Please enter a valid phone number.');
                }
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
            rate: commission,
            phoneNumber: numericPhone,
            role: 'Hatchling'
        };

        try {
            const response = await RielInterceptor.post(
                '/api/admin/create-agent',
                payload,
                { params: { user: user_email } },
            );

            const result = response.data;

            if (response.status < 200 || response.status >= 300) {
                const serverMsg =
                    typeof result.message === 'string'
                        ? result.message
                        : 'Agent Creation failed. Please try again.';
                throw new Error(serverMsg);
            }

            ToastSuccess('Agent created successfully.');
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
                        pageTitle='Agent List'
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
                                                className='bg-red-00 text-gray-700 border hover:bg-red-400 transition-colors duration-300 ease-in-out'
                                                variant='secondary'
                                                onClick={cancelEdit}>
                                                Cancel
                                            </Button>
                                        </div>
                                    );
                                } else {
                                    return (
                                        <div className='flex flex-r justify-start bg-red-00 items-start gap-2'>
                                            <div
                                                className='cursor-pointer'
                                                onClick={() =>
                                                    handleDetails(row)
                                                }>
                                               <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.33325 11.6667V9.66666M7.66659 11.6667V5.66666M10.9999 11.6667V8.99999" stroke="#2983D3" strokeLinecap="round"/>
<path d="M14.3333 3.66666C14.3333 4.77122 13.4379 5.66666 12.3333 5.66666C11.2287 5.66666 10.3333 4.77122 10.3333 3.66666C10.3333 2.56209 11.2287 1.66666 12.3333 1.66666C13.4379 1.66666 14.3333 2.56209 14.3333 3.66666Z" stroke="#2983D3"/>
<path d="M14.3304 7.33332C14.3304 7.33332 14.3334 7.55966 14.3334 7.99999C14.3334 10.9856 14.3334 12.4783 13.4059 13.4059C12.4784 14.3333 10.9856 14.3333 8.00008 14.3333C5.01452 14.3333 3.52174 14.3333 2.59424 13.4059C1.66675 12.4783 1.66675 10.9856 1.66675 7.99999C1.66675 5.01445 1.66675 3.52167 2.59424 2.59417C3.52174 1.66668 5.01452 1.66668 8.00008 1.66668L8.66675 1.66666" stroke="#2983D3" strokeLinecap="round" strokeLinejoin="round"/>
</svg>

                                            </div>

                                            <div
                                            className='cursor-pointer'
                                                // className='bg-white text-gray-400 border hover:border-gray-300 hover:text-gray-500 transition-colors duration-300 ease-in-out '
                                                onClick={() =>
                                                    startEditing(row)
                                                }>
                                                {' '}
                                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.66675 13.8845V14.6667H9.44901C9.72188 14.6667 9.85835 14.6667 9.98108 14.6159C10.1037 14.565 10.2003 14.4685 10.3932 14.2756L13.6089 11.0596C13.791 10.8776 13.882 10.7866 13.9307 10.6885C14.0232 10.5017 14.0232 10.2824 13.9307 10.0956C13.882 9.99741 13.791 9.90641 13.6089 9.72441C13.4269 9.54241 13.3359 9.45141 13.2377 9.40274C13.0509 9.31021 12.8316 9.31021 12.6448 9.40274C12.5466 9.45141 12.4556 9.54241 12.2736 9.72441L9.05788 12.9404C8.86488 13.1333 8.76841 13.2298 8.71755 13.3525C8.66675 13.4752 8.66675 13.6116 8.66675 13.8845Z" stroke="#2983D3" strokeLinejoin="round"/>
<path d="M12.6667 7.33334C12.6667 7.33334 12.6667 6.28708 12.5652 6.04205C12.4637 5.79702 12.271 5.60434 11.8856 5.21896L8.72793 2.06126C8.39533 1.72868 8.22907 1.56238 8.023 1.46384C7.98013 1.44334 7.93627 1.42516 7.89147 1.40935C7.67607 1.33334 7.44093 1.33334 6.97053 1.33334C4.80721 1.33334 3.72554 1.33334 2.99289 1.92406C2.84487 2.0434 2.71005 2.17822 2.59071 2.32623C2 3.05888 2 4.14056 2 6.3039V9.33334C2 11.8475 2 13.1046 2.78105 13.8856C3.48978 14.5943 4.59047 14.66 6.66667 14.6661M8 1.66668V2.00001C8 3.88563 8 4.82844 8.5858 5.41422C9.1716 6.00001 10.1144 6.00001 12 6.00001H12.3333" stroke="#2983D3" strokeLinecap="round" strokeLinejoin="round"/>
</svg>

                                                {/* <p>Edit</p> */}
                                            </div>
                                           
                                        </div>
                                    );
                                }
                            }
                            if (column === 'Status'){
                           return   <div
                                className={`${
                                    row.accountApproved
                                        ? ' bg-green-100 text-[#157F12] rounded-[3px] px-3 py-1 cursor-pointer'
                                        : ' bg-red-100 text-[#D80027] rounded-[3px] px-3 py-1 cursor-pointer'
                                }`}
                                onClick={() =>
                                    setConfirmModal({
                                        open: true,
                                        agent: row,
                                        action: !row.accountApproved
                                            ? 'activate'
                                            : 'deactivate',
                                    })
                                }>
                                {!row.accountApproved
                                    ? 'Deactive'
                                    : 'Active'}
                            </div>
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
                            if (column === 'Agent Customers')
                                return ColumnRenderers.AgentCustomers(
                                    row.agentcustomers,
                                );

                            return ColumnRenderers.Common(value);
                        }}
                    />
                    ) : (
                        <div className='flex flex-col w-full h-[calc(100vh-150px)] items-center justify-center'>
                            <Image
                                src={Agent!}
                                alt=''
                                width={46}
                                height={46}
                                className='aspect-square'
                            />
                            <p className='no_Quotation_found_4985345 Arboria_font'>
                                No Agent Found
                            </p>
                            
                                <div onClick={() => {
                            setAddAgentFlag(true);
                        }} className='py-2 px-3 cursor-pointer md:px-4 min-w-max block max-md:text-xs rounded-full bg-primary uppercase text-white mt-3'>
                                 Add Agent
                                </div>
                            
                        </div>
                    )}

<Modal
  className="Arboria_font"
  title={null}
  open={quoteModalOpen}
  onCancel={() => setQuoteModalOpen(false)}
  footer={null}
  width={modalWidth}
>
  <Tabs
    activeKey={activeTab}
    onChange={async (k) => {
      // @ts-expect-error (we keep union type ourselves)
      setActiveTab(k);
      if (k === 'policies' && selectedAgent?.id) {
        await fetchPolicies(selectedAgent.id);
      }
    }}
    items={[
      {
        key: 'quotes',
        label: 'Quotes by Agent',
        children: (
          <TableLayout
            quotesByAgent={false}
            dashhome={false}
            pageTitle="Quotes by Agent"
            columns={[
              'Name',
              'Email',
              'Model',
              'Make',
              'Created Date',
              'Status',
            ]}
            rows={quoteData.map((quote) => ({
              name: {
                text:
                  quote?.ProposalDetails?.PolicyCustomerList?.[0]?.ProposerName ||
                  'N/A',
                avatar: Avatar1,
                otherData:
                  quote?.ProposalDetails?.PolicyCustomerList?.[0]?.Email ||
                  'N/A',
              },
              email:
                quote?.ProposalDetails?.PolicyCustomerList?.[0]?.Email ||
                'N/A',
              modelandmake: {
                name:
                  quote?.ProposalDetails?.PolicyLobList?.[0]?.PolicyRiskList?.[0]
                    ?.Make || 'N/A',
                modelCode:
                  quote?.ProposalDetails?.PolicyLobList?.[0]?.PolicyRiskList?.[0]
                    ?.Model || 'N/A',
                engineSize:
                  quote?.ProposalDetails?.PolicyLobList?.[0]?.PolicyRiskList?.[0]
                    ?.EngineCapacity || 'N/A',
              },
              make:
                quote?.ProposalDetails?.PolicyLobList?.[0]?.PolicyRiskList?.[0]
                  ?.Make || 'N/A',
              model:
                quote?.ProposalDetails?.PolicyLobList?.[0]?.PolicyRiskList?.[0]
                  ?.Model || 'N/A',
              createddate:
                quote?.ProposalDetails?.EffectiveDate || 'N/A',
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
              if (column === 'Name') return ColumnRenderers.Name(value);
              else if (column === 'Model') return ColumnRenderers.Model(row.model);
              else if (column === 'Make') return ColumnRenderers.Make(row.make);
              if (column === 'Created Date')
                return ColumnRenderers.CreatedDate(value);
              if (column === 'Status') return ColumnRenderers.Status(value);
              return ColumnRenderers.Common(value);
            }}
          />
        ),
      },
      {
        key: 'policies',
        label: 'Policies by Agent',
        children: policiesLoading ? (
          <div className="py-10 text-center">Loading policies…</div>
        ) : (
          <TableLayout
            quotesByAgent={false}
            dashhome={false}
            pageTitle="Policies by Agent"
            columns={[
              'Policy No',
              'Name',
              'Email',
              'Created Date',
              'Status',
            ]}
            rows={policiesData.map((policy: any) => {
              // Adjust these mappings to your actual payload fields
              const holderName =
                policy?.PolicyDetails?.Customer?.Name ||
                policy?.customerName ||
                'N/A';
              const holderEmail =
                policy?.PolicyDetails?.Customer?.Email ||
                policy?.customerEmail ||
                'N/A';
              const policyNo =
                policy?.PolicyDetails?.PolicyNumber ||
                policy?.policyNumber ||
                'N/A';
              const effective =
                policy?.PolicyDetails?.EffectiveDate ||
                policy?.effectiveDate ||
                policy?.createdAt ||
                'N/A';
              const statusLabel =
                policy?.PolicyStatusText ||
                policy?.statusText ||
                ['Pending', 'Active', 'Expired', 'Cancelled'][
                  policy?.PolicyStatus ?? 0
                ] ||
                'N/A';

              return {
                policymeta: policyNo,          // for 'Policy No'
                name: {                        // for 'Name'
                  text: holderName,
                  avatar: Avatar1,
                  otherData: holderEmail,
                },
                email: holderEmail,            // for 'Email'
                createddate: effective,        // for 'Created Date'
                status: statusLabel,           // for 'Status'
              };
            })}
            renderCell={(column, value) => {
              if (column === 'Policy No') return ColumnRenderers.Common(value);
              if (column === 'Name') return ColumnRenderers.Name(value);
              if (column === 'Created Date') return ColumnRenderers.CreatedDate(value);
              if (column === 'Status') return ColumnRenderers.Status(value);
              return ColumnRenderers.Common(value);
            }}
          />
        ),
      },
    ]}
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
                            agent?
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
                        <p className='add_new_agent_2342'>Edit Agent</p>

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
                            <div className='w-80'>
                                <label className='block mb-1'>Commission</label>
                                <Input
                                    type='number'
                                    value={editValues.rate}
                                    onChange={(e) =>
                                        onChangeEdit('rate', e.target.value)
                                    }
                                />
                            </div>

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

                    <div className='!z-10'>
                        <Drawer
                            className='!z-10'
                            // title="Policy Details"
                            closable={false}
                            placement='right'
                            width={650}
                            onClose={() => setAddAgentFlag(false)}
                            open={add_agent_flag}>
                            <p className='add_new_agent_2342'>Add New Agent</p>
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
                                                        <div className='relative w-80 z-50'>
                                                            <PhoneInput
                                                                country='us'
                                                                value={
                                                                    field.value
                                                                }
                                                                onChange={
                                                                    field.onChange
                                                                }
                                                                inputStyle={{
                                                                    width: '100%',
                                                                    height: '40px',
                                                                    fontSize:
                                                                        '16px',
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

                                        <FormField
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
                                        />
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

export default AgentPage;
