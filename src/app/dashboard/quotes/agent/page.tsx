'use client';

import React, { useEffect, useMemo, useState } from 'react';
import TableLayout from '@/components/table/TableLayout';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { CalendarIcon } from 'lucide-react';
import { DateRange } from 'react-day-picker';
import { addDays, format } from 'date-fns';
import { ColumnRenderers } from '@/utils/tableRenderers';
import Avatar2 from '../../../../assets/icons/icon_avatar2.svg';
import Avatar3 from '../../../../assets/icons/icon_avatar3.svg';
import Avatar1 from '../../../../assets/icons/icon_avatar1.svg';
import Avatar4 from '../../../../assets/icons/icon_avatar4.svg';
import AgentTableSkeleton from '@/components/skeletons/AgentTableSkeleton';
import RielInterceptor from '@/lib/interceptor';
import { ToastError } from '@/components/ui/custom/toast';
import { Drawer } from 'antd';
import '@/app/dashboard/policies/polices.css';
import Quotation from '@/assets/icons/quotation.svg';

import NoPolicy from '../../../../assets/icons/NoPolicy.svg';
import UserLogo_54 from '../../../../assets/icons/UserLogo_54.svg';

{
    /* <NoPolicyIcon className="w-full max-w-xs h-auto" /> */
}

import Image from 'next/image';
import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import NoPolicyBox from '@/components/Dashboard/NoPolicyBox';
import Greetings from '@/components/Dashboard/Profile/Greetings';
import { Tabs } from 'antd';
import { useRouter } from "next/navigation";
import { useCarStore } from '@/store/carStore';

const QuotesPage = () => {
    const router = useRouter();


    const onChange = (key: string) => {
        // console.log(key);

        if (key === '2') {
            setIsUnfinishedClicked(true);
        } else {
            setIsUnfinishedClicked(false);
        }
    };

    const planTypeReverseMapping: Record<string, string> = {
        TPLO: 'Third Party Liability Only',
        COMP: 'Coverage Comprehensive: Third Party Liability + Own Damage + Theft/Total Loss',
        'TPLO+AD+PL':
            'Third Party Liability + Accident to Authorized Driver(AD) + Passenger Liability(PL)',
        'COMP+AD+PL':
            'Coverage Comprehensive: Third Party Liability + Own Damage + Theft/Total Loss + Accident to Authorized Driver(AD) + Passenger Liability(PL)',
    };

    const [allProposalData, setAllProposalData] = useState<any>(null);
    const [loading, setLoading] = useState<boolean | null>(true);
    const [selectedRow, setSelectedRow] = useState<any>(null);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isUnfinishedClicked, setIsUnfinishedClicked] = useState(false);
    const { user_username, userId } = useAuthStore();
    const { setStored_quote_step_id } = useCarStore();

    const columns = React.useMemo<string[]>(() => {
        return isUnfinishedClicked
          ? ['Name', 'Model', 'Make', 'Created Date', 'Status', 'Action']
          : ['Name','Agent', 'Model', 'Make', 'Created Date', 'Action'];
      }, [isUnfinishedClicked]);
      


    useEffect(() => {

        setLoading(true);
        const controller = new AbortController();
        const endpoint = !isUnfinishedClicked
            ? 'api/service/get-all-steps' // when true
            : '/api/admin/get-proposal'; // when false

        (async () => {
            try {
                const { data } = await RielInterceptor.get<{
                    steps: any; result: any[] 
}>(
                    endpoint,
                    {
                        params: { user: localStorage.getItem('user_email'), type: 'hatchling' },
                        signal: controller.signal,
                    },
                );

                // console.log('isUnfinishedClicked ', isUnfinishedClicked);
                // console.log('isUnfinishedClicked data', data);

                if (!isUnfinishedClicked) {
                    setAllProposalData([...data.steps].reverse());
                } else {
                    setAllProposalData([...data.result].reverse());
                }
            } catch (err: any) {
                if (
                    err?.name === 'CanceledError' ||
                    err?.code === 'ERR_CANCELED'
                ) {
                    console.error('Request canceled');
                } else {
                    console.error('Error fetching data');
                }
            } finally {
                setLoading(false);
            }
        })();

        return () => controller.abort();
    }, [isUnfinishedClicked]); // re-run when the toggle changes

    const avatars = [
        Avatar1,
        Avatar2,
        Avatar3,
        Avatar4,
        Avatar1,
        Avatar2,
        Avatar3,
        Avatar4,
        Avatar1,
        Avatar2,
    ];
    const status = [
        'Entry',
        'Entry',
        'Bound',
        'Issued',
        'Rejected',
        'Underwriting',
    ];
    const Policy_status = ['Not Issued', 'Issued', 'Cancelled'];

    let rows = []

if(isUnfinishedClicked){
    rows = allProposalData
        ? allProposalData.map(
              (
                  proposal: {
                      [x: string]: any;
                      ProposalDetails: {
                          [x: string]: any;
                          EffectiveDate: string;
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
                          createddate: any;
                      };
                  },
                  index: number,
              ) => {
                  return {
                    // agentUserId: proposal?.userId?.userId,
                      name: {
                          text:
                              proposal?.ProposalDetails?.PolicyCustomerList?.[0]
                                  ?.ProposerName || 'John doe',
                          avatar: avatars[index % 4],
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
                      PolicyType:
                          proposal?.ProposalDetails?.PolicyType || 'N/A',
                      createddate:
                          proposal?.ProposalDetails?.EffectiveDate || 'N/A',
                      ProposalNo: proposal?.ProposalNo || 'N/A',
                      status: status[proposal?.ProposalStatus],
                      // status: status[proposal?.ProposalDetails?.PolicyStatus],
                      action: ['Details', ''],
                  };
              },
          )
        : [];
            }
            else{
                rows = allProposalData
        ? allProposalData.map(
              (
                  proposal: {
                      [x: string]: any;
                      ProposalDetails: {
                          [x: string]: any;
                          EffectiveDate: string;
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
                          createddate: any;
                      };
                  },
                  index: number,
              ) => {
                  return {
                    step: proposal?.step,
                    userId: proposal?._id,
                    agentUserId: proposal?.userId?.userId,

                      name: {
                          text:
                              proposal?.data?.PolicyCustomerList?.[0]
                                  ?.ProposerName || 'John doe',
                          avatar: avatars[index % 4],
                          otherData:
                              proposal?.data?.PolicyCustomerList?.[0]
                                  ?.Email || 'default@example.com',
                      },
                      email:
                          proposal?.data?.PolicyCustomerList?.[0]
                              ?.Email || 'default@example.com',
                      modelandmake: {
                          name:
                              proposal?.data?.PolicyLobList?.[0]
                                  ?.PolicyRiskList?.[0]?.Make || 'N/A',
                          modelCode:
                              proposal?.data?.PolicyLobList?.[0]
                                  ?.PolicyRiskList?.[0]?.Model || 'N/A',
                          engineSize:
                              proposal?.data?.PolicyLobList?.[0]
                                  ?.PolicyRiskList?.[0]?.EngineCapacity ||
                              'N/A',
                      },
                      make:
                          proposal?.data?.PolicyLobList?.[0]
                              ?.PolicyRiskList?.[0]?.Make || 'N/A',
                      model:
                          proposal?.data?.PolicyLobList?.[0]
                              ?.PolicyRiskList?.[0]?.Model || 'N/A',
                      PolicyType:
                          proposal?.data?.PolicyType || 'N/A',
                      createddate:
                          proposal?.data?.EffectiveDate || 'N/A',
                      ProposalNo: proposal?.ProposalNo || 'N/A',
                      status: status[proposal?.ProposalStatus],
                      // status: status[proposal?.ProposalDetails?.PolicyStatus],
                      action: ['Continue', ''],
                  };
              },
          )
        : [];
            }

    const PolicyTypeMapping: Record<string, string> = {
        '1': 'Single Policy ( Not for Income Protection)',
        '2': 'Master Policy',
        '3': 'Cerificate Policy',
        '4': 'Group Policy withou Certificates ( not for Income Protection )',
    };

    const handleActionClick = (action: string, row: any) => {
        if (action === 'Details' || action === 'Continue' ) {

            // console.log('setStored_quote_step_id', row);
            if(isUnfinishedClicked){
                const fullProposal = allProposalData.find(
                    (proposal: any) => proposal.ProposalNo === row.ProposalNo,
                );
                setSelectedRow(fullProposal);
                setIsDrawerOpen(true);
            }else{
                setStored_quote_step_id(row.userId);

      // mirror to cookie so middleware can read it
    //   console.log("row.userId ",row.userId)
      document.cookie = `quote_step_id=${row.userId}; path=/;`;
    //   document.cookie = [
    //     `quote_step_id=${encodeURIComponent(row.userId)}`,
    //     "Path=/",
    //     "SameSite=Lax",
    //     `Max-Age=${60 * 60 * 24 * 365}`, // 1 year
    //   ].join("; ");

      // navigate to /car; include a hint for middleware
      router.push("/car?from=dashboard-quotes");
            }
        } else {
            // console.log('Action:', action);
        }
    };
    const [currentTab, setCurrentTab] = useState(0);

    const onTabChange = (key:number) => {
        setCurrentTab(Number(key) - 1); // Adjusting key to match 0-based index
    };
    const labels = ['Unfinished', 'Complete'];
    const handleFilter = () => alert('Filter action triggered');
    const handleSort = () => alert('Sort action triggered');
    const handleExport = () => alert('Export action triggered');
    // const noPolicySVG = "https://res.cloudinary.com/dwyoozor9/image/upload/v1753035886/b50d5610-dac6-4468-83fc-2d6ead2ecd17.png"

    return (
        <>
         <Greetings />
                    <div className='pt-5 pb-1'>
                        <Tabs
                            onChange={onChange}
                            type='card'
                            items={Array.from({ length: 2 }).map((_, i) => {
                                const id = String(i + 1);
                                const label = ['Unfinished', 'Complete'];
                                return {
                                    label: label[i],
                                    key: id,
                                    // children: `Content of Tab Pane ${id}`,
                                };
                            })}
                        />
                    </div>
            {loading ? (
                <AgentTableSkeleton />
            ) : (
                <>
                   
                    {rows.length ? (
                        <TableLayout
                            quotesByAgent={false}
                            dashhome={false}
                            pageTitle={
                                !isUnfinishedClicked ? 'Unfinished Quotes List' : 'Complete Quotes List'
                              }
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
                                        (action: string) =>
                                            handleActionClick(action, row),
                                    );
                                } else if (column === 'Name') {
                                    return ColumnRenderers.Name(value);
                                }
                                // else if (column === 'Email') {
                                //     return ColumnRenderers.Email(value);
                                // }
                                else if (column === 'Model') {
                                    return ColumnRenderers.Model(row.model);
                                }
                                else if (column === 'Agent') {
                                    return ColumnRenderers.Agent(row.agentUserId);
                                }
                                 else if (column === 'Make') {
                                    return ColumnRenderers.Make(row.make);
                                } else if (column === 'Created Date') {
                                    return ColumnRenderers.CreatedDate(value);
                                } else if (column === 'Status') {
                                    return ColumnRenderers.Status(value);
                                }
                                return ColumnRenderers.Common(value);
                            }}
                        />
                    ) : (
                        <NoPolicyBox
                            //   imageSrc={NoPolicyImage}
                            //   imageAlt="No Policy Illustration"
                            title='No Quotation Found'
                            description='Looking to get covered? Check out our products below.'
                            linkHref='/car'
                            linkLabel='Get Quotes'
                            className='no_policy_box_593485'
                        />
                    )}
                    <Drawer
                        closable={false}
                        placement='right'
                        width={765}
                        onClose={() => setIsDrawerOpen(false)}
                        open={isDrawerOpen}>
                        {selectedRow ? (
                            <div className='space-y-4'>
                                <div className='w-full flex !Arboria_font items-start justify-between gap-5'>
                                    <div className='w-[60%] quotenumber_box_3422 quotenumber_box_3422_bg'>
                                        <p className='quote_number_34345 '>
                                            {/* {Policy_status[selectedRow.ProposalDetails?.PolicyStatus] === 'Issued' ? `Policy Id :
                                            ${selectedRow.ProposalDetails?.PolicyId || 'N/A'}` : `Quote Number :
                                            ${selectedRow.ProposalNo || 'N/A'}`} */}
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
      ${status[selectedRow.ProposalStatus] === 'Active' ? 'text-success successBorder 2  bg-successBg' : ''}
       ${status[selectedRow.ProposalStatus] === 'Issued' ? 'text-success successBorder 2  bg-successBg' : ''}
      ${status[selectedRow.ProposalStatus] === 'Pending' || status[selectedRow.ProposalStatus] === 'Underwriting' ? 'text-lightSecondary slate-300 2  bg-slate-100 ' : ''}
      ${status[selectedRow.ProposalStatus] === 'InActive' || status[selectedRow.ProposalStatus] === 'Rejected' ? 'text-red-500 red-200 2  bg-red-100' : ''}
      ${status[selectedRow.ProposalStatus] === 'Not Issued' ? 'text-red-500 red-200 2  bg-red-100' : ''}
        ${status[selectedRow.ProposalStatus] === 'Quoted' || status[selectedRow.ProposalStatus] === 'Entry' || status[selectedRow.ProposalStatus] === 'Bound' ? 'text-yellow-500 yellow-500 2  bg-yellow-100' : ''}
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
                                            <p>
                                                {
                                                    status[
                                                        selectedRow
                                                            .ProposalStatus
                                                    ]
                                                }
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className='quotenumber_box_3422'>
                                    <p className='Policyinfo_35434533'>
                                        Quote info
                                    </p>

                                    <div className='flex w-full gap-4'>
                                        {/* Left Column */}
                                        <div className='w-[29%]'>
                                            <div className='mt-5'>
                                                <p className='font-bold policy_details_txt_000999'>
                                                    Name
                                                </p>
                                                <p className='policy_details_sub_txt_000999'>
                                                    {selectedRow
                                                        ?.ProposalDetails
                                                        ?.PolicyCustomerList?.[0]
                                                        ?.ProposerName || 'N/A'}
                                                </p>
                                            </div>
                                            <div className='mt-5'>
                                                <p className='font-bold policy_details_txt_000999'>
                                                    Email
                                                </p>
                                                <p className='policy_details_sub_txt_000999'>
                                                    {selectedRow
                                                        ?.ProposalDetails
                                                        ?.PolicyCustomerList?.[0]
                                                        ?.Email || 'N/A'}
                                                </p>
                                            </div>
                                            <div className='mt-5'>
                                                <p className='font-bold policy_details_txt_000999'>
                                                    Make
                                                </p>
                                                <p className='policy_details_sub_txt_000999'>
                                                    {selectedRow
                                                        ?.ProposalDetails
                                                        ?.PolicyLobList?.[0]
                                                        ?.PolicyRiskList?.[0]
                                                        ?.Make || 'N/A'}{' '}
                                                    {selectedRow
                                                        ?.ProposalDetails
                                                        ?.PolicyLobList?.[0]
                                                        ?.PolicyRiskList?.[0]
                                                        ?.Model || 'N/A'}
                                                </p>
                                            </div>
                                            <div className='mt-5'>
                                                <p className='font-bold policy_details_txt_000999'>
                                                    Model Code
                                                </p>
                                                <p className='policy_details_sub_txt_000999'>
                                                    {selectedRow
                                                        ?.ProposalDetails
                                                        ?.PolicyLobList?.[0]
                                                        ?.PolicyRiskList?.[0]
                                                        ?.Model || 'N/A'}
                                                </p>
                                            </div>
                                            <div className='mt-5'>
                                                <p className='font-bold policy_details_txt_000999'>
                                                    Phone
                                                </p>
                                                <p className='policy_details_sub_txt_000999'>
                                                    {selectedRow
                                                        ?.ProposalDetails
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
                                                    {PolicyTypeMapping[
                                                        selectedRow
                                                            ?.ProposalDetails
                                                            ?.PolicyType
                                                    ] ||
                                                        selectedRow
                                                            ?.ProposalDetails
                                                            ?.PolicyType ||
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
                                                        selectedRow
                                                            ?.ProposalDetails
                                                            ?.PlanType
                                                    ] ||
                                                        selectedRow
                                                            ?.ProposalDetails
                                                            ?.PlanType ||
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
                                                            selectedRow
                                                                ?.ProposalDetails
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
                                                    {selectedRow
                                                        ?.ProposalDetails
                                                        ?.PolicyLobList?.[0]
                                                        ?.PolicyRiskList?.[0]
                                                        ?.EngineCapacity ||
                                                        'N/A'}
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
                                                    {selectedRow
                                                        ?.ProposalDetails
                                                        ?.PolicyCustomerList?.[0]
                                                        ?.Occupation || 'N/A'}
                                                </p>
                                            </div>
                                            <div className='mt-5'>
                                                <p className='font-bold policy_details_txt_000999'>
                                                    Make & Model
                                                </p>
                                                <p className='policy_details_sub_txt_000999'>
                                                    {selectedRow
                                                        ?.ProposalDetails
                                                        ?.PolicyLobList?.[0]
                                                        ?.PolicyRiskList?.[0]
                                                        ?.Make || 'N/A'}{' '}
                                                    {selectedRow
                                                        ?.ProposalDetails
                                                        ?.PolicyLobList?.[0]
                                                        ?.PolicyRiskList?.[0]
                                                        ?.Model || 'N/A'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <p>No Quote selected.</p>
                        )}
                    </Drawer>
                </>
            )}
        </>
    );
};

export default QuotesPage;
