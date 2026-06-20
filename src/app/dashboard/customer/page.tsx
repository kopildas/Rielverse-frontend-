'use client';

import React, { useCallback, useEffect, useState } from 'react';
import TableLayout from '@/components/table/TableLayout';
import Avatar1 from '../../../assets/icons/icon_avatar1.svg';
import Avatar2 from '../../../assets/icons/icon_avatar2.svg';
import AvatarUser from '../../../assets/icons/icon_user_avatar.svg';
import Avatar3 from '../../../assets/icons/icon_avatar2.svg';
import { useForm } from 'react-hook-form';
import { ColumnRenderers } from '@/utils/tableRenderers';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuthStore } from '@/store/authStore';
import RielInterceptor from '@/lib/interceptor';
import { ToastError, ToastSuccess } from '@/components/ui/custom/toast';
import { Button, Drawer, Input } from 'antd';
import Image from 'next/image';
import Customer from '@/assets/icons/customer.svg';
import Greetings from '@/components/Dashboard/Profile/Greetings';

const formSchema = z
    .object({
        email: z.string().email({
            message: 'Invalid email address',
        }),
        username: z.string().nonempty({
            message: 'Name is required',
        }),
        address: z.string().optional(),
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

    

const CustomerPage = () => {
  const columns = [
    'Name',
    // 'Email',
    'Created Date',
    // 'Assigned',
    // 'Status',
    'Premium',
    'Action',
  ];
  const rowss = [
    {
      name: { text: 'John Doe', avatar: Avatar1, otherData: '@username' },
      email: 'alice@example.com',
      createddate: '2025-01-10',
      assigned: [AvatarUser, AvatarUser],
      status: 'Quoted',
      value: '$1,200',
      action: ['Details', 'Edit'],
    },
    {
      name: { text: 'Jane Smith', avatar: Avatar2, otherData: '@username' },
      email: 'bob@example.com',
      createddate: '2024-11-20',
      assigned: [AvatarUser, AvatarUser,AvatarUser],
      status: 'Quoted',
      value: '$900',
      action: ['Details', 'Edit'],
    },
    {
      name: { text: 'Bob Brown', avatar: Avatar3, otherData: "@username" },
      email: 'bob@example.com',
      createddate: '2023-11-15',
      assigned: [AvatarUser],
      status: 'Quoted',
      value: '$900',
      action: ['Details', 'Edit'],
    },
  ];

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

  const [editSaving, seteditSaving] = useState<boolean | null>(false);

  const { user_email, token } = useAuthStore();
  const [loading, setLoading] = useState<boolean | null>(true);
  const [rows, setRows] = useState<any[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<any | null>(null);

  const [editDrawerOpen, setEditDrawerOpen] = useState(false);
const [editValues, setEditValues] = useState({
  username: '',
  email: '',
  phoneNumber: '',
});

const onChangeEdit = (field: string, value: string) => {
  setEditValues((prev) => ({
    ...prev,
    [field]: value,
  }));
};


const startEditing = (row: any) => {
  setEditValues({
    username: row.username,
    email: row.email,
    phoneNumber: row.phoneNumber,
  });
  setEditDrawerOpen(true);
};

const saveEdit = async () => {
  try {
    const res = await RielInterceptor.put(
      `/api/admin/edit-user`,
      {
        username: editValues.username,
        email: editValues.email,
        phoneNumber: editValues.phoneNumber,
      },
      {
        params: { user: user_email },
    },
    );
    // Handle successful API response, you can refresh the customer list here
    seteditSaving(!editSaving)
    // console.log('User updated successfully:', res.data);
    ToastSuccess('User updated successfully!');
  } catch (err) {
    ToastError('Failed to update user.');
    console.error('Error updating user:', err);
  }
};



  const fetchAgents = useCallback(async () => {
    try {
        const res = await RielInterceptor.get(
            `/api/admin/all-customers?user=${localStorage.getItem('user_email')}`,
        );

        const data = res.data;

        // console.log('customer data from interceptor ', data);

        const mapped = data
            .slice()
            .reverse()
            .map((agent: any) => ({
                id: agent.userId,
                accountApproved: agent.accountApproved,
                username: agent.username,
                email: agent.email,
                rate: String(agent.rate),
                phoneNumber: agent.phoneNumber,
                name: {
                    text: agent.username,
                    avatar: Avatar1,
                    otherData: agent.email,
                },
                createddate: new Date(agent.createdAt).toLocaleDateString(
                    'en-GB',
                ),
                agentcustomers: agent.total_quotes,
                value: agent.totalAmount,
                commission: String(agent.rate),
                // action array is no longer needed, we’ll render buttons manually
            }));
        setRows(mapped.reverse());
        setLoading(false);
    } catch (err) {
        console.error(err);
        ToastError((err as Error).message || 'Could not fetch agents');
        // setLoading(false);
    }
}, [user_email, token]);

useEffect(() => {
    fetchAgents();
}, [fetchAgents,editSaving]);


const handleDetails = (customer: any) => {
  // console.log("customer details ",customer)
  setSelectedCustomer(customer);
  setIsDrawerOpen(true);
};

const cancelEdit = () => {
  // Reset the edit values
  setEditValues({
    username: '',
    email: '',
    phoneNumber: '',
  });

  // Close the edit drawer
  setEditDrawerOpen(false);
};





  const handleActionClick = (action: string) => {
    // console.log(action);
  };
  const handleFilter = () => alert('Filter action triggered');
  const handleSort = () => alert('Sort action triggered');
  const handleExport = () => alert('Export action triggered');
  return (
    <>
     <Greetings/>
    {rows.length ? (
      <TableLayout
      quotesByAgent={false}
      dashhome={false}
        pageTitle='Customer List'
        columns={columns}
        rows={rows}
        onFilter={handleFilter}
        onSort={handleSort}
        onExport={handleExport}
        renderCell={(column, value, row) => {
          if (column === 'Action') {
            return (
              <div className='flex gap-2'>
                  <Button
                      className='bg-white text-blue-600 Arboria_font border hover:bg-blue-400 hover:text-white transition-colors duration-300 ease-in-out'
                      onClick={() =>
                          handleDetails(row)
                      }>
                      Details
                  </Button>

                  <Button
                      className='bg-white text-gray-400 border Arboria_font hover:border-gray-300 hover:text-gray-500 transition-colors duration-300 ease-in-out '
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
                  
              </div>
          );
          } else if (column === 'Name') {
            return ColumnRenderers.Name(value);
          }
          // else if (column === 'Email') {
          //   return ColumnRenderers.Email(value);
          // }
          else if (column === 'Created Date') {
            return ColumnRenderers.CreatedDate(value);
          } else if (column === 'Status') {
            return ColumnRenderers.Status(value);
          }else if (column === 'Assigned') {
            return ColumnRenderers.AgentAssigned(value);
          
          }else if (column === 'Premium') {
            return ColumnRenderers.Premium(row.value);
          }
          return ColumnRenderers.Common(value);
        }}
      />
      ) : (
        <div className='flex flex-col w-full h-[calc(100vh-150px)] items-center justify-center'>
            <Image
                src={Customer!}
                alt=''
                width={46}
                height={46}
                className='aspect-square'
            />
            <p className='no_Quotation_found_4985345 Arboria_font'>
                No Customer Found
            </p>
            
                {/* <div onClick={() => {
            // setAddAgentFlag(true);
        }} className='py-2 px-3 cursor-pointer md:px-4 min-w-max block max-md:text-xs rounded-full bg-primary uppercase text-white mt-3'>
                 Add Agent
                </div> */}
            
        </div>
    )}

<Drawer
        placement="right"
        width={765}
        onClose={() => setIsDrawerOpen(false)}
        open={isDrawerOpen}
        closable={false}
      >
        {selectedCustomer ? (
          <div className="space-y-4 px-6 py-4">
            {/* Top Section */}
            <div className="w-full flex items-start justify-between gap-5 !Arboria_font">
              <div className="w-full quotenumber_box_3422 quotenumber_box_3422_bg">
                <p className="quote_number_34345 !Arboria_font">
                  Customer ID: {selectedCustomer?.id || 'N/A'}
                </p>
                <p className="issue_Data_34345 pt-2">
                  Joined On: {selectedCustomer?.createddate || 'N/A'}
                </p>
              </div>
            </div>

            {/* Customer Info Section */}
            <div className="quotenumber_box_3422">
              <p className="Policyinfo_35434533">Customer Information</p>

              <div className="flex w-full gap-4">
                {/* Column 1 */}
                <div className="w-[29%]">
                  <div className="mt-5">
                    <p className="font-bold policy_details_txt_000999">Name</p>
                    <p className="policy_details_sub_txt_000999 break-words whitespace-normal">
                      {selectedCustomer?.username || 'N/A'}
                    </p>
                  </div>
                  <div className="mt-5">
                    <p className="font-bold policy_details_txt_000999">Email</p>
                    <p className="policy_details_sub_txt_000999 break-words whitespace-normal">
                      {selectedCustomer?.email || 'N/A'}
                    </p>
                  </div>
                  <div className="mt-5">
                    <p className="font-bold policy_details_txt_000999">Phone</p>
                    <p className="policy_details_sub_txt_000999">
                      {selectedCustomer?.phoneNumber || 'N/A'}
                    </p>
                  </div>
                </div>

                <div className="verticle_devider_3399"></div>

                {/* Column 2 */}
                <div className="w-[29%]">
                  <div className="mt-5">
                    <p className="font-bold policy_details_txt_000999">Account Approved</p>
                    <p className="policy_details_sub_txt_000999">
                      {selectedCustomer?.accountApproved ? 'Yes' : 'No'}
                    </p>
                  </div>
                </div>

                <div className="verticle_devider_3399"></div>

                {/* Column 3 */}
                <div className="w-[29%]">
                  <div className="mt-5">
                    <p className="font-bold policy_details_txt_000999">Total Ammount</p>
                    <p className="policy_details_sub_txt_000999">
                      {selectedCustomer?.value || '0'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <p className="p-6">No customer selected.</p>
        )}
      </Drawer>

      <Drawer
  className="!z-10 Arboria_font"
  placement="right"
  width={650}
  onClose={() => {
    cancelEdit();
    setEditDrawerOpen(false);
  }}
  open={editDrawerOpen}
  closable={false}
>
  <p className="add_new_agent_2342">Edit Customer</p>

  {/* Render fields for editing */}
  <div className="space-y-6 mt-8">
    <div className="w-80">
      <label className="block mb-1">Name</label>
      <Input
        value={editValues.username}
        onChange={(e) => onChangeEdit('username', e.target.value)}
      />
    </div>
    <div className="w-80">
      <label className="block mb-1">Email</label>
      <Input
        value={editValues.email}
        onChange={(e) => onChangeEdit('email', e.target.value)}
      />
    </div>
    <div className="w-80">
      <label className="block mb-1">Phone</label>
      <Input
        value={editValues.phoneNumber}
        onChange={(e) => onChangeEdit('phoneNumber', e.target.value)}
      />
    </div>

    {/* Action buttons */}
    <div className="flex gap-3">
      <Button
        className="w-32 bg-blue-500 text-white"
        onClick={async () => {
          await saveEdit();
          setEditDrawerOpen(false);
        }}
      >
        Save
      </Button>
      <Button
        className="w-32 bg-gray-200 text-gray-700"
        onClick={() => {
          cancelEdit();
          setEditDrawerOpen(false);
        }}
      >
        Cancel
      </Button>
    </div>
  </div>
</Drawer>


    </>
  );
};

export default CustomerPage;
