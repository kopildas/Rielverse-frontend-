'use client';

import React, { useCallback, useEffect, useState } from 'react';
import TableLayout from '@/components/table/TableLayout';
import { ColumnRenderers } from '@/utils/tableRenderers';
// import Avatar1 from '../../../assets/icons/icon_avatar1.svg';
import Avatar1 from '../../../assets/icons/icon_avatar1.svg';
import Avatar2 from '../../../assets/icons/icon_avatar2.svg';
import RielInterceptor from '@/lib/interceptor';
import { ToastError } from '@/components/ui/custom/toast';
import AgentTableSkeleton from '@/components/skeletons/AgentTableSkeleton';
import { Drawer } from 'antd';
import '../policies/polices.css'
import Image from 'next/image';
import Link from 'next/link';
import Commission from '@/assets/icons/commission.svg';
import Greetings from '@/components/Dashboard/Profile/Greetings';


const AgentCommitionPage = () => {
  const columns = [
    'Agent Name',
    'Rate (%)',
    'Joining Date',
    'Policies',
    'Quotes',
    'Earnings',
    'Action',
  ];

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
const [selectedAgent, setSelectedAgent] = useState<any>(null);

const handleActionClick = (action: string, row: any) => {
  if (action === 'Details') {
    setSelectedAgent(row);
    setIsDrawerOpen(true);
  }
};


  const rowsaa = [
    {
      agentname: { text: 'John Doe', avatar: Avatar1, otherData: 'mail@gmail.com' },
      rate: '10%',
      joiningdate: '2020-01-01',
      status: 'Active',
      policies: 5,
      quotes: 12,
      earnings: '$2,000',
      action: ['Delete', 'Edit', 'Attach'],
    },
    {
      agentname: {
        text: 'Jane Smith',
        avatar: Avatar2,
        otherData: 'mail@gmail.com',
      },
      rate: '15%',
      joiningdate: '2019-05-10',
      status: 'Inactive',
      policies: 8,
      quotes: 20,
      earnings: '$3,500',
      action: ['Delete', 'Edit', 'Attach'],
    },
  ];

  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const formateDate = (createdAt:string)=> {
// console.log("createdAt ",createdAt)

    const date = new Date(createdAt);
    
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-indexed
    const day = String(date.getDate()).padStart(2, '0');
    
    const formattedDate = `${year}-${month}-${day}`;

    return formattedDate;
  }



  const fetchAgents = useCallback(async () => {
    setLoading(true);
    try {
      const res = await RielInterceptor.get('/api/admin/all-agent-commission?agentType=Hatchling', {
        params: { user: localStorage.getItem('user_email') },
      });

      // console.log("res of all agent com api ",res)
      const data = res.data as Array<any>;

      const mapped = data.map((agent) => ({
        id: agent.userId,
        // this key must match your renderCell logic
        agentname: {
          text: agent.username ? agent.username : "Jhon wick",
          avatar: agent.avatarUrl ? agent.avatarUrl : Avatar1,
          otherData: agent.email ? agent.email : "jhonewick@gmail.com",
        },
        rate: `${agent.rate ? agent.rate : "0"}%`,
        joiningdate: `${agent.createdAt ? formateDate(agent.createdAt) : "2005-04-15"}`,
        // joiningdate: new Date(agent.joinedAt).toLocaleDateString('en-GB'),
        status: agent.isActive ? agent.isActive ? 'Active' : 'Inactive' : "no data",
        policies: agent.policies.length,
        quotes: agent.proposals.length,
        earnings: `${agent.totalAmount ? agent.totalAmount : "0"}$`,

        action: ['Details'],
      }));

      setRows(mapped.reverse());
    } catch (err: any) {
      console.error(err);
      ToastError(err.message || 'Could not fetch agents');
    } finally {
      setLoading(false);
    }
  }, []);

  // 4. Trigger on mount
  useEffect(() => {
    fetchAgents();
  }, [fetchAgents]);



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
      quotesByAgent={false}
      dashhome={false}
        pageTitle='Agent Commission'
        columns={columns}
        rows={rows}
        onFilter={handleFilter}
        onSort={handleSort}
        onExport={handleExport}
        renderCell={(column, value, row) => {
          if (column === 'Action') {
            return ColumnRenderers.Action(value, row, (action: string) =>
              handleActionClick(action, row)
            );
          } else if (column === 'Agent Name') {
            return ColumnRenderers.Name(value);
          } else if (column === 'Joining Date') {
            return ColumnRenderers.JoiningDate(value);
          }
          return ColumnRenderers.Common(value);
        }}
      />
      ) : (
        <div className='flex flex-col w-full h-[calc(100vh-150px)] items-center justify-center'>
            <Image
                src={Commission!}
                alt=''
                width={46}
                height={46}
                className='aspect-square'
            />
            <p className='no_Quotation_found_4985345 Arboria_font'>
                No Agent Commission Found
            </p>
            <Link href={'/car'}>
                <div className='py-2 px-3 cursor-pointer md:px-4 min-w-max block max-md:text-xs rounded-full bg-primary uppercase text-white mt-3'>
                    Get Quotes
                </div>
            </Link>
        </div>
    )}
      
      <Drawer
  placement='right'
  width={765}
  onClose={() => setIsDrawerOpen(false)}
  open={isDrawerOpen}
  closable={false}>
  {selectedAgent ? (
    <div className='space-y-4 px-6 py-4'>
      {/* Top Section */}
      <div className='w-full flex items-start justify-between gap-5 !Arboria_font'>
        <div className='w-full quotenumber_box_3422 quotenumber_box_3422_bg'>
          <p className='quote_number_34345 !Arboria_font'>
            Agent ID : {selectedAgent?.id || 'N/A'}
          </p>
          <p className='issue_Data_34345 pt-2'>
            Joined On : {selectedAgent?.joiningdate || 'N/A'}
          </p>
        </div>
        {/* <div className='w-[40%] policy_status_4555'>
          <p className='quote_number_34345 pb-2'>Status</p>
          <div
            className={`flex items-center justify-center gap-1 rounded-md w-[80px] text-[12px] p-1 font-medium
              ${
                selectedAgent.status === 'Active'
                  ? 'text-green-600 border border-green-300 bg-green-50'
                  : 'text-red-500 border border-red-300 bg-red-50'
              }`}>
            <svg
              className='fill-current text-inherit'
              width='14'
              height='14'
              viewBox='0 0 14 14'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'>
              <path
                fillRule='evenodd'
                clipRule='evenodd'
                d='M2.91667 1.16663H11.0833C11.7277 1.16663 12.25 1.68896 12.25 2.33329V11.1733C12.25 11.9814 11.4484 12.5447 10.6882 12.271L9.77713 11.9431C9.49246 11.8406 9.17911 11.8527 8.9032 11.9769L7.47876 12.6179C7.17429 12.7549 6.82571 12.7549 6.52124 12.6179L5.0968 11.9769C4.82089 11.8527 4.50754 11.8406 4.22287 11.9431L3.31184 12.271C2.55157 12.5447 1.75 11.9814 1.75 11.1733V2.33329C1.75 1.68896 2.27233 1.16663 2.91667 1.16663Z'
                fill='currentColor'
              />
            </svg>
            <p>{selectedAgent?.status}</p>
          </div>
        </div> */}
      </div>

      {/* Agent Info Section */}
      <div className='quotenumber_box_3422'>
        <p className='Policyinfo_35434533'>Agent Information</p>

        <div className='flex w-full gap-4'>
          {/* Column 1 */}
          <div className='w-[29%]'>
            <div className='mt-5'>
              <p className='font-bold policy_details_txt_000999'>Name</p>
              <p className='policy_details_sub_txt_000999 break-words whitespace-normal'>
                {selectedAgent?.agentname?.text || 'N/A'}
              </p>
            </div>
            <div className='mt-5'>
              <p className='font-bold policy_details_txt_000999'>Email</p>
              <p className='policy_details_sub_txt_000999 break-words whitespace-normal'>
                {selectedAgent?.agentname?.otherData || 'N/A'}
              </p>
            </div>
            <div className='mt-5'>
              <p className='font-bold policy_details_txt_000999'>Rate</p>
              <p className='policy_details_sub_txt_000999'>
                {selectedAgent?.rate || '0%'}
              </p>
            </div>
          </div>

          <div className='verticle_devider_3399'></div>

          {/* Column 2 */}
          <div className='w-[29%]'>
            <div className='mt-5'>
              <p className='font-bold policy_details_txt_000999'>Policies</p>
              <p className='policy_details_sub_txt_000999'>
                {selectedAgent?.policies || 0}
              </p>
            </div>
            <div className='mt-5'>
              <p className='font-bold policy_details_txt_000999'>Quotes</p>
              <p className='policy_details_sub_txt_000999'>
                {selectedAgent?.quotes || 0}
              </p>
            </div>
          </div>

          <div className='verticle_devider_3399'></div>

          {/* Column 3 */}
          <div className='w-[29%]'>
            <div className='mt-5'>
              <p className='font-bold policy_details_txt_000999'>
                Total Earnings
              </p>
              <p className='policy_details_sub_txt_000999'>
                {selectedAgent?.earnings || '$0'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <p className='p-6'>No agent selected.</p>
  )}
</Drawer>

</>
)}
    </>
  );
};

export default AgentCommitionPage;
