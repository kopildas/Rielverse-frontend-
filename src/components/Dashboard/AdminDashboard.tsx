import React, { useEffect, useState } from 'react';

import TableLayout from '@/components/table/TableLayout';
import Avatar1 from '../../assets/icons/icon_avatar1.svg';
import Avatar2 from '../../assets/icons/icon_avatar2.svg';
import Avatar3 from '../../assets/icons/icon_avatar3.svg';
import Avatar4 from '../../assets/icons/icon_avatar4.svg';
import '@/app/dashboard/policies/polices.css';

import { ColumnRenderers } from '@/utils/tableRenderers';
import { PieChartComponent } from '@/components/dashboardGraph/PieChartComponent';
import { MultiSegmentProgressDemo } from '@/components/dashboardGraph/multi-segment-progress-demo';
import { PolicyCards } from '@/components/dashboardGraph/DashboardCards';
import RielInterceptor from '@/lib/interceptor';
import { Drawer } from 'antd';
import Greetings from './Profile/Greetings';

const AdminDashboard = () => {
    const columns = [
        'Name',
        // 'Email',
        'Model',
        'Make',
        'Expiry Date',
        'Status',
        'Action',
    ];
    const [allProposalData, setAllProposalData] = useState<any>(null);
    const [currentMonthProposals, setCurrentMonthProposals] =
        useState<any>(null);
    const [selectedRow, setSelectedRow] = useState<any>(null);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const [paymentsData, setPaymentsData] = useState<any>(null);
    const [policyCountData, setPolicyCountData] = useState<any>(null);

    useEffect(() => {
        const controller = new AbortController();

        const fetchTotalData = async () => {
            try {
                const response = await RielInterceptor.get(
                    '/api/admin/get-proposal',
                    {
                        params: { user: localStorage.getItem('user_email') },
                        signal: controller.signal,
                    },
                );
                const data = response.data;
                // console.log('data from inter asjdhks ', data);
                setCurrentMonthProposals(data.currentMonthProposals);
                setAllProposalData([...data.result].reverse());
            } catch (err: any) {
                if (err.name === 'CanceledError') {
                    // console.log('Request canceled by cleanup');
                } else {
                    console.error('Fetch error', err);
                }
            }
        };

        fetchTotalData();

        return () => {
            controller.abort();
        }; // ← cancel on unmount
    }, []);

    // fetch payments + policy‑count in parallel via RielInterceptor
    useEffect(() => {
        const controller = new AbortController();

        const fetchDashboardMetrics = async () => {
            try {
                const [paymentsRes, policyCountRes] = await Promise.all([
                    RielInterceptor.get('/api/admin/all-payments', {
                        params: { user: localStorage.getItem('user_email') },
                    }),
                    RielInterceptor.get('/api/admin/policy-count', {
                        params: { user: localStorage.getItem('user_email') },
                    }),
                ]);
                setPaymentsData(paymentsRes.data);
                setPolicyCountData(policyCountRes.data);
                // console.log('policyCountRes ', paymentsRes.data);
            } catch (err) {
                console.error('Error fetching dashboard metrics', err);
            }
        };
        fetchDashboardMetrics();
        return () => {
            controller.abort();
        };
    }, []);

    // if (allProposalData) {
    //     console.log(
    //         'allProposalData frm dash length sd ' +
    //             allProposalData[0].ProposalDetails.PolicyCustomerList[0]
    //                 .ProposerName,
    //     );
    // }

    const avatars = [Avatar1, Avatar2, Avatar3, Avatar4];
    const status = [
        'Entry',
        'Entry',
        'Bound',
        'Issued',
        'Rejected',
        'Underwriting',
    ];
    const Policy_status = ['Not Issued', 'Issued', 'Cancelled'];

    // console.log('allProposalData yoh ', allProposalData);
    const rows = allProposalData
        ? allProposalData.slice(0, 4).map(
              (
                  proposal: {
                      [x: string]: any;
                      ProposalDetails: {
                          [x: string]: any;
                          PolicyCustomerList: {
                              ProposerName: string;
                              Email: any;
                          }[];
                          PolicyLobList: {
                              PolicyRiskList: {
                                  Make: string;
                                  Model: string;
                                  EngineCapacity: any;
                              }[];
                          }[];
                          ExpiryDate: any;
                      };
                  },
                  index: number,
              ) => {
                  return {
                      name: {
                          text:
                              proposal?.ProposalDetails?.PolicyCustomerList?.[0]
                                  ?.ProposerName || 'John doe',
                          avatar: avatars[index],
                          otherData:
                              proposal?.ProposalDetails?.PolicyCustomerList?.[0]
                                  ?.Email || 'default@example.com',
                      },
                      email:
                          proposal?.ProposalDetails?.PolicyCustomerList?.[0]
                              ?.Email || 'default@example.com',
                      modelandmake: {
                          name:
                              proposal?.ProposalDetails?.PolicyLobList?.[0]
                                  ?.PolicyRiskList?.[0]?.Make || 'N/A',
                          modelCode:
                              proposal?.ProposalDetails?.PolicyLobList?.[0]
                                  ?.PolicyRiskList?.[0]?.Model || 'N/A',
                          engineSize:
                              proposal?.ProposalDetails?.PolicyLobList?.[0]
                                  ?.PolicyRiskList?.[0]?.EngineCapacity ||
                              'N/A',
                      },
                      make:
                          proposal?.ProposalDetails?.PolicyLobList?.[0]
                              ?.PolicyRiskList?.[0]?.Make || 'N/A',
                      model:
                          proposal?.ProposalDetails?.PolicyLobList?.[0]
                              ?.PolicyRiskList?.[0]?.Model || 'N/A',
                      expirydate:
                          proposal?.ProposalDetails?.ExpiryDate || 'N/A',
                      PolicyType:
                          proposal?.ProposalDetails?.PolicyType || 'N/A',
                      ProposalNo: proposal?.ProposalNo || 'N/A',
                      status: status[proposal?.ProposalStatus],
                      createddate:
                          proposal?.ProposalDetails?.EffectiveDate || 'N/A',
                      action: ['Details', 'Edit'],
                  };
              },
          )
        : [
              {
                  name: {
                      text: 'John doe',
                      avatar: Avatar1,
                      otherData: '@username',
                  },
                  email: 'john@example.com',
                  modelandmake: {
                      name: 'Toyota Corolla',
                      modelCode: '323I',
                      engineSize: '2.5',
                      series: 'E90',
                      additionalInfo: '(A)',
                  },
                  expirydate: '2025-01-01',
                  status: 'Active',
                  action: ['Details', 'Edit'],
              },
              {
                  name: {
                      text: 'Jane Smith',
                      avatar: Avatar2,
                      otherData: '@username',
                  },
                  email: 'jane@example.com',
                  modelandmake: {
                      name: 'Honda Civic',
                      modelCode: '123H',
                      engineSize: '1.8',
                      series: 'EX',
                      additionalInfo: '(M)',
                  },
                  expirydate: '2024-12-01',
                  status: 'Pending',
                  action: ['Details', 'Edit'],
              },
              {
                  name: {
                      text: 'Alice Johnson',
                      avatar: Avatar3,
                      otherData: '@username',
                  },
                  email: 'alice@example.com',
                  modelandmake: {
                      name: 'Ford Fiesta',
                      modelCode: '450F',
                      engineSize: '1.6',
                      series: 'ST',
                      additionalInfo: '(D)',
                  },
                  expirydate: '2023-11-15',
                  status: 'InActive',
                  action: ['Details', 'Edit'],
              },
              {
                  name: {
                      text: 'Bob Brown',
                      avatar: Avatar4,
                      otherData: '@username',
                  },
                  email: 'bob@example.com',
                  modelandmake: {
                      name: 'Chevrolet Malibu',
                      modelCode: '750C',
                      engineSize: '2.0',
                      series: 'LT',
                      additionalInfo: '(Z)',
                  },
                  expirydate: '2026-05-22',
                  status: 'Active',
                  action: ['Details', 'Edit'],
              },
          ];

    const handleActionClick = (action: string, row: any) => {
        if (action === 'Details') {
            const fullProposal = allProposalData.find(
                (proposal: any) => proposal.ProposalNo === row.ProposalNo,
            );
            setSelectedRow(fullProposal);
            setIsDrawerOpen(true);
        } else {
            // console.log('Action:', action);
        }
    };

    const handleFilter = () => alert('Filter action triggered');
    const handleSort = () => alert('Sort action triggered');
    const handleExport = () => alert('Export action triggered');

    const planTypeReverseMapping: Record<string, string> = {
      TPLO: 'Third Party Liability Only',
      COMP: 'Coverage Comprehensive: Third Party Liability + Own Damage + Theft/Total Loss',
      'TPLO+AD+PL':
          'Third Party Liability + Accident to Authorized Driver(AD) + Passenger Liability(PL)',
      'COMP+AD+PL':
          'Coverage Comprehensive: Third Party Liability + Own Damage + Theft/Total Loss + Accident to Authorized Driver(AD) + Passenger Liability(PL)',
  };
    const PolicyTypeMapping: Record<string, string> = {
      "1": 'Single Policy ( Not for Income Protection)',
      "2": 'Master Policy',
      '3':
          'Cerificate Policy',
      '4':
          'Group Policy withou Certificates ( not for Income Protection )',
  };

    return (
        <>
         <Greetings/>
            <div>
                <PolicyCards
                    totalQuotes={allProposalData ? allProposalData.length : 0}
                    payments={paymentsData}
                    policyCountData={policyCountData}
                />

                <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 mb-4'>
                    <MultiSegmentProgressDemo
                        currentMonthPro={currentMonthProposals}
                    />
                    <PieChartComponent policyCountData={policyCountData} />
                </div>
            </div>

            <TableLayout
                quotesByAgent={false}
                dashhome={true}
                pageTitle='Quotes List'
                columns={columns}
                rows={rows}
                onFilter={handleFilter}
                onSort={handleSort}
                onExport={handleExport}
                renderCell={(column, value, row) => {
                    if (column === 'Action') {
                        return ColumnRenderers.Action(
                            value,
                            row,
                            (action: string) => handleActionClick(action, row),
                        );
                    } else if (column === 'Name') {
                        return ColumnRenderers.Name(value);
                    }
                    // else if (column === 'Email') {
                    //     return ColumnRenderers.Email(value);
                    // }
                    else if (column === 'Model') {
                        return ColumnRenderers.Model(row.model);
                    } else if (column === 'Make') {
                        return ColumnRenderers.Make(row.make);
                    } else if (column === 'Expiry Date') {
                        return ColumnRenderers.ExpiryDate(value);
                    } else if (column === 'Status') {
                        return ColumnRenderers.Status(value);
                    }
                    return value;
                }}
            />

            <Drawer
                closable={false}
                placement='right'
                width={765}
                onClose={() => setIsDrawerOpen(false)}
                open={isDrawerOpen}>
                {selectedRow ? (
                    <div className='space-y-4'>
                        <div className='w-full flex items-start justify-between gap-5'>
                            <div className='w-[60%] quotenumber_box_3422 quotenumber_box_3422_bg'>
                                <p className='quote_number_34345'>
                                    Quote Number :{' '}
                                    {selectedRow.ProposalNo || 'N/A'}
                                </p>
                                <p className='issue_Data_34345 pt-2'>
                                    Issue Date :{' '}
                                    {selectedRow.ProposalDetails
                                        .EffectiveDate || 'N/A'}
                                </p>
                            </div>
                            <div className='w-[40%] policy_status_4555'>
                                <p className='quote_number_34345 pb-2'>
                                    Quote Status
                                </p>
                                <div
                                    className={`flex items-center justify-center gap-1  rounded-md w-[80px] text-[12px] p-1 font-bold
      ${status[selectedRow.ProposalDetails?.PolicyStatus] === 'Active' ? 'text-success successBorder 2  bg-successBg' : ''}
       ${status[selectedRow.ProposalDetails?.PolicyStatus] === 'Issued' ? 'text-success successBorder 2  bg-successBg' : ''}
      ${status[selectedRow.ProposalDetails?.PolicyStatus] === 'Pending' || status[selectedRow.ProposalDetails?.PolicyStatus] === 'Underwriting' ? 'text-lightSecondary slate-300 2  bg-slate-100 ' : ''}
      ${status[selectedRow.ProposalDetails?.PolicyStatus] === 'InActive' || status[selectedRow.ProposalDetails?.PolicyStatus] === 'Rejected' ? 'text-red-500 red-200 2  bg-red-100' : ''}
      ${status[selectedRow.ProposalDetails?.PolicyStatus] === 'Not Issued' ? 'text-red-500 red-200 2  bg-red-100' : ''}
        ${status[selectedRow.ProposalDetails?.PolicyStatus] === 'Quoted' || status[selectedRow.ProposalDetails?.PolicyStatus] === 'Entry' || status[selectedRow.ProposalDetails?.PolicyStatus] === 'Bound' ? 'text-yellow-500 yellow-500 2  bg-yellow-100' : ''}
    `}>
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
                                            d='M2.91667 1.16663H11.0833C11.7277 1.16663 12.25 1.68896 12.25 2.33329V11.1733C12.25 11.9814 11.4484 12.5447 10.6882 12.271L9.77713 11.9431C9.49246 11.8406 9.17911 11.8527 8.9032 11.9769L7.47876 12.6179C7.17429 12.7549 6.82571 12.7549 6.52124 12.6179L5.0968 11.9769C4.82089 11.8527 4.50754 11.8406 4.22287 11.9431L3.31184 12.271C2.55157 12.5447 1.75 11.9814 1.75 11.1733V2.33329C1.75 1.68896 2.27233 1.16663 2.91667 1.16663ZM4.66667 3.64579C4.42504 3.64579 4.22917 3.84167 4.22917 4.08329C4.22917 4.32492 4.42504 4.52079 4.66667 4.52079H7C7.24162 4.52079 7.4375 4.32492 7.4375 4.08329C7.4375 3.84167 7.24162 3.64579 7 3.64579H4.66667ZM4.66667 5.97913C4.42504 5.97913 4.22917 6.175 4.22917 6.41663C4.22917 6.65825 4.42504 6.85413 4.66667 6.85413H9.33333C9.57496 6.85413 9.77083 6.65825 9.77083 6.41663C9.77083 6.175 9.57496 5.97913 9.33333 5.97913H4.66667ZM4.66667 8.31246C4.42504 8.31246 4.22917 8.50833 4.22917 8.74996C4.22917 8.99158 4.42504 9.18746 4.66667 9.18746H9.33333C9.57496 9.18746 9.77083 8.99158 9.77083 8.74996C9.77083 8.50833 9.57496 8.31246 9.33333 8.31246H4.66667Z'
                                            fill='currentColor'
                                        />
                                    </svg>
                                    <p>{status[selectedRow.ProposalStatus]}</p>
                                </div>
                            </div>
                        </div>

                        <div className='quotenumber_box_3422'>
                            <p className='Policyinfo_35434533'>Quote info</p>

                            <div className='flex w-full gap-4'>
                                {/* Left Column */}
                                <div className='w-[29%]'>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Name
                                        </p>
                                        <p className='policy_details_sub_txt_000999'>
                                            {selectedRow?.ProposalDetails
                                                ?.PolicyCustomerList?.[0]
                                                ?.ProposerName || 'N/A'}
                                        </p>
                                    </div>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Email
                                        </p>
                                        <p className='policy_details_sub_txt_000999'>
                                            {selectedRow?.ProposalDetails
                                                ?.PolicyCustomerList?.[0]
                                                ?.Email || 'N/A'}
                                        </p>
                                    </div>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Make
                                        </p>
                                        <p className='policy_details_sub_txt_000999'>
                                            {selectedRow?.ProposalDetails
                                                ?.PolicyLobList?.[0]
                                                ?.PolicyRiskList?.[0]?.Make ||
                                                'N/A'}
                                        </p>
                                    </div>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Model Code
                                        </p>
                                        <p className='policy_details_sub_txt_000999'>
                                            {selectedRow?.ProposalDetails
                                                ?.PolicyLobList?.[0]
                                                ?.PolicyRiskList?.[0]?.Model ||
                                                'N/A'}
                                        </p>
                                    </div>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Phone
                                        </p>
                                        <p className='policy_details_sub_txt_000999'>
                                            {selectedRow?.ProposalDetails
                                                ?.PolicyCustomerList?.[0]
                                                ?.Phone || 'N/A'}
                                        </p>
                                    </div>
                                </div>

                                <div className='verticle_devider_3399'></div>

                                {/* Middle Column */}
                                <div className='w-[29%] bg--300'>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Transaction Type
                                        </p>
                                        <p className='policy_details_sub_txt_000999'>
                                        {/* {selectedRow?.ProposalDetails?.PolicyType || 'N/A'} */}
                                                {PolicyTypeMapping[
                                                selectedRow?.ProposalDetails?.PolicyType
                                            ] ||
                                                selectedRow?.ProposalDetails?.PolicyType ||
                                                'N/A'}
                                        </p>
                                    </div>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Brokerage Name
                                        </p>
                                        <p className='policy_details_sub_txt_000999'>
                                            Rielverse
                                            {/* {selectedRow?.ProposalDetails?.DataEntryUserRealName || 'N/A'} */}
                                        </p>
                                    </div>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Plan Type
                                        </p>
                                        <p className='policy_details_sub_txt_000999'>
                                       
                                            {planTypeReverseMapping[
                                                selectedRow?.ProposalDetails?.PlanType
                                            ] ||
                                                selectedRow?.ProposalDetails?.PlanType ||
                                                'N/A'}
                                        </p>
                                    </div>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Sum Insured
                                        </p>
                                        <p className='policy_details_sub_txt_000999'>
                                            $
                                            {(
                                                10000 +
                                                1000 *
                                                    selectedRow?.ProposalDetails
                                                        ?.PolicyLobList?.[0]
                                                        ?.PolicyRiskList?.[0]
                                                        ?.SumInsuredOption
                                            ).toLocaleString() || 'N/A'}
                                        </p>
                                    </div>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Engine Size
                                        </p>
                                        <p className='policy_details_sub_txt_000999'>
                                            {selectedRow?.ProposalDetails
                                                ?.PolicyLobList?.[0]
                                                ?.PolicyRiskList?.[0]
                                                ?.EngineCapacity || 'N/A'}
                                        </p>
                                    </div>
                                </div>

                                <div className='verticle_devider_3399'></div>

                                {/* Right Column */}
                                <div className='w-[29%] bg--200'>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Occupation
                                        </p>
                                        <p className='policy_details_sub_txt_000999'>
                                            {selectedRow?.ProposalDetails
                                                ?.PolicyCustomerList?.[0]
                                                ?.Occupation || 'N/A'}
                                        </p>
                                    </div>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Make & Model
                                        </p>
                                        <p className='policy_details_sub_txt_000999'>
                                            {selectedRow?.ProposalDetails
                                                ?.PolicyLobList?.[0]
                                                ?.PolicyRiskList?.[0]?.Make ||
                                                'N/A'}{' '}
                                            {selectedRow?.ProposalDetails
                                                ?.PolicyLobList?.[0]
                                                ?.PolicyRiskList?.[0]?.Model ||
                                                'N/A'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <p>No policy selected.</p>
                )}
            </Drawer>
        </>
    );
};

export default AdminDashboard;
