'use client';

import React, { useCallback, useEffect, useState } from 'react';
import TableLayout from '@/components/table/TableLayout';
import { ColumnRenderers } from '@/utils/tableRenderers';
import Avatar1 from '../../../assets/icons/icon_avatar1.svg';
import Avatar2 from '../../../assets/icons/icon_avatar2.svg';
import RielInterceptor from '@/lib/interceptor';
import { ToastError } from '@/components/ui/custom/toast';
import AgentTableSkeleton from '@/components/skeletons/AgentTableSkeleton';
import { Button, Drawer } from 'antd';
import '../policies/polices.css'
import Greetings from '@/components/Dashboard/Profile/Greetings';

const CommissionPage = () => {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false); // Drawer open state
  const [selectedAgent, setSelectedAgent] = useState<any>(null); // Selected agent details

  const columns = [
    'Customer Name',
    'Premium',
    'Rate (%)',
    'Issue Date',
    'Status',
    'Earnings',
    'Action',
  ];

  const status = ["Not Issued","Not Issued", "Issued", "Cancelled"];

  const fetchAgents = useCallback(async () => {
    setLoading(true);
    try {
      const res = await RielInterceptor.get('/api/agent/all-commission', {
        params: { user: localStorage.getItem('user_email') },
      });
      const data = res.data[0].policies as Array<any>;

      // console.log("/api/agent/all-commission ", res);

      // 3. Map your API shape into TableLayout rows
      const mapped = data.map((agent) => ({
        id: agent._id,
        customername: {
          text: agent.PolicyDetails.PolicyCustomerList[0].ProposerName || "John Wick",
          avatar: agent.avatarUrl || Avatar1,
          otherData: agent.PolicyDetails.PolicyCustomerList[0].Email || "jhonewick@gmail.com",
        },
        rate: `${agent.rate || "2"}%`,
        premium: `${agent.PolicyDetails.DuePremium}$`,
        status: agent.PolicyStatus ? status[agent.PolicyStatus] : "no data",
        policies: agent.length,
        issuedate: agent.PolicyDetails.IssueDate.split('T')[0],
        earnings: `${
          !isNaN(Number(agent.PolicyDetails.DuePremium)) && !isNaN(Number(agent.rate))
            ? ((Number(agent.PolicyDetails.DuePremium) * Number(agent.rate)) / 100).toFixed(2)
            : '0.00'
        }`,
        action: ['Details'], // Details button
      }));

      setRows(mapped);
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

  const openDrawer = (agent: any) => {
    setSelectedAgent(agent);  // Set selected agent data
    setIsDrawerOpen(true);  // Open the drawer
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);  // Close the drawer
  };

  return (
    <>
      {loading ? (
        <AgentTableSkeleton />
      ) : (
        <>
        <Greetings/>
        <TableLayout
          quotesByAgent={false}
          dashhome={false}
          pageTitle='Commission'
          columns={columns}
          rows={rows}
          onFilter={handleFilter}
          onSort={handleSort}
          onExport={handleExport}
          renderCell={(column, value, row) => {
            if (column === 'Action') {
              return (
                <Button
                  onClick={() => openDrawer(row)} // Open the drawer with selected agent details
                  className='bg-white Arboria_font text-blue-600 border hover:bg-blue-400 hover:text-white transition-colors duration-300 ease-in-out'>Details</Button>
              );
            } else if (column === 'Customer Name') {
              return ColumnRenderers.Name(value);
            } else if (column === 'Status') {
              return ColumnRenderers.Status(value);
            }
            return ColumnRenderers.Common(value);
          }}
        />
          </>
      )}

      {/* Drawer for displaying commission details */}
      <Drawer
        placement='right'
        width={765}
        onClose={closeDrawer}
        open={isDrawerOpen}
        closable={false}>
        {selectedAgent ? (
          <div className='space-y-4 px-6 py-4'>
            {/* Top Section */}
            <div className='w-full flex items-start !Arboria_font justify-between gap-5'>
              <div className='w-full quotenumber_box_3422 quotenumber_box_3422_bg'>
                <p className='quote_number_34345 !Arboria_font'>Agent ID: {selectedAgent?.id || 'N/A'}</p>
                <p className='issue_Data_34345 pt-2'>Issued On: {selectedAgent?.issuedate || 'N/A'}</p>
              </div>
            </div>

            {/* Agent Info Section */}
            <div className='quotenumber_box_3422 '>
        <p className='Policyinfo_35434533'>Agent Information</p>
              <div className='flex gap-4'>
                {/* Column 1 */}
                <div className='w-[29%] mt-5'>
                  <p className='font-bold'>Name</p>
                  <p>{selectedAgent?.customername?.text || 'N/A'}</p>

                  <p className='font-bold mt-4'>Email</p>
                  <p>{selectedAgent?.customername?.otherData || 'N/A'}</p>

                  <p className='font-bold mt-4'>Rate</p>
                  <p>{selectedAgent?.rate || '0%'}</p>
                </div>

                {/* Column 2 */}
                <div className='verticle_devider_3399'></div>
                <div className='w-[29%] mt-5'>
                  <p className='font-bold'>Policies</p>
                  <p>{selectedAgent?.policies || 0}</p>

                  <p className='font-bold mt-4'>Quotes</p>
                  <p>{selectedAgent?.quotes || 0}</p>
                </div>

                {/* Column 3 */}
                <div className='verticle_devider_3399'></div>
                <div className='w-[29%] mt-5'>
                  <p className='font-bold'>Total Earnings</p>
                  <p>{selectedAgent?.earnings || '$0'}</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <p>No agent selected.</p>
        )}
      </Drawer>
    </>
  );
};

export default CommissionPage;
