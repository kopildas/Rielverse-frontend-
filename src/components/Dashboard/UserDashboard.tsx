import React, { useEffect, useState } from 'react';
import './UserDas.css';
import PolicyBox from './Profile/PolicyBox';
import { useAuthStore } from '@/store/authStore';
import RielInterceptor from '@/lib/interceptor';
import { ToastError } from '../ui/custom/toast';
import { Drawer } from 'antd';
import NoPolicyBox from './NoPolicyBox';
import Greetings from './Profile/Greetings';

const UserDashboard = () => {
    const { user_username } = useAuthStore();
    const [allPoliciesData, setAllPoliciesData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isDownload, setIsDownload] = useState(false);
    const [selectedPolicy, setSelectedPolicy] = useState<any>(null);
    const [pdfFile, setPdfFile] = useState<
        | {
              name: string;
              size: number;
              createdAt: string;
              blob: any;
          }
        | any
    >('');
    const [pdfUrl, setPdfUrl] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        const fetchPoliciesData = async () => {
            try {
                const response = await RielInterceptor.get<any[]>(
                    '/api/admin/get-all-policies',
                    {
                        params: { user: localStorage.getItem('user_email') },
                        signal: controller.signal,
                    },
                );
                const policiesData = response.data;

                // console.log('Fetched Policies Data:', policiesData);
                setAllPoliciesData(policiesData.reverse());
            } catch (err: any) {
                if (err.name === 'CanceledError') {
                    // console.log('Policies request canceled');
                    // ToastError('Policies request canceled');
                } else {
                    console.error('Error fetching policies data:', err);
                    ToastError(err);
                }
            } finally {
                setLoading(false);
            }
        };

        fetchPoliciesData();

        // Cleanup: cancel on unmount
        return () => {
            controller.abort();
        };
    }, []);

    useEffect(() => {
        const controller = new AbortController();

        const fetchPDFMeta = async () => {
            if (!selectedPolicy?.PolicyDetails?.ProposalNo) return;

            try {
                const userEmail = localStorage.getItem('user_email');
                const policyNo = selectedPolicy.PolicyNo;

                const response = await RielInterceptor.get(
                    '/api/service/print-pdf',
                    {
                        params: {
                            user: userEmail,
                            policyNo: policyNo,
                        },
                        responseType: 'blob',
                        signal: controller.signal,
                    },
                );
                // console.log('pdf ', response);
                // console.log(
                //     'Blob selectedPolicy.PolicyDetails.ProposalNo:',
                //     selectedPolicy.PolicyDetails.ProposalNo,
                // );
                const blob = response.data;
                const fileName = `Policy_${policyNo}.pdf`;
                const fileSize = blob.size;
                const createdAt = new Date().toLocaleString();

                setPdfFile({ name: fileName, size: fileSize, createdAt, blob });
                setPdfUrl(URL.createObjectURL(blob));
                if (isDownload) {
                    const link = document.createElement('a');
                    link.href = URL.createObjectURL(blob);
                    link.download = fileName || 'Policy.pdf';
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    setIsDownload(false);
                }
            } catch (error) {
                console.error('Failed to fetch PDF:', error);
                setPdfFile('');
            }
        };

        fetchPDFMeta();
        // console.log("fetchPDFMeta(); ")
        return () => controller.abort();
    }, [isDrawerOpen, isDownload, selectedPolicy]);

    useEffect(() => {
        return () => {
            if (pdfUrl) {
                URL.revokeObjectURL(pdfUrl);
            }
        };
    }, [pdfUrl]);

    function formatQuotationDate(dateString: string | number | Date) {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });
    }

    const onViewPolicy = (policy: any) => {
        setSelectedPolicy(policy);
        setIsDrawerOpen(true);
    };
    const onDownloadPolicy = (policy: any) => {
        // console.log("onDownloadPolicy ",policy)
        setSelectedPolicy(policy);
        setIsDownload(true);
    };

    const status = ['Not Issued', 'Not Issued', 'Issued', 'Cencelled'];
    const planTypeReverseMapping: Record<string, string> = {
        TPLO: 'Third Party Liability Only',
        COMP: 'Coverage Comprehensive: Third Party Liability + Own Damage + Theft/Total Loss',
        'TPLO+AD+PL':
            'Third Party Liability + Accident to Authorized Driver(AD) + Passenger Liability(PL)',
        'COMP+AD+PL':
            'Coverage Comprehensive: Third Party Liability + Own Damage + Theft/Total Loss + Accident to Authorized Driver(AD) + Passenger Liability(PL)',
    };
    const PolicyTypeMapping: Record<string, string> = {
        '1': 'Single Policy ( Not for Income Protection)',
        '2': 'Master Policy',
        '3': 'Cerificate Policy',
        '4': 'Group Policy withou Certificates ( not for Income Protection )',
    };

    return (
        <div className='w-full flex flex-col gap-5 items-start justify-start bg-red-00'>
            {/* <div className='name_box w-full flex items-center px-5'>
                <p>Hello, {user_username}</p>
            </div> */}
            <Greetings/>

            <div className='px-5 flex flex-wrap justify- gap-5'>
                {allPoliciesData.length ? (
                    allPoliciesData.map((policy, index) => (
                        <PolicyBox
                            key={policy._id || index}
                            data={policy}
                            pdfUrl={pdfUrl}
                            pdfFile={pdfFile.name}
                            onDownloadPolicy={() => onDownloadPolicy(policy)}
                            onViewPolicy={() => onViewPolicy(policy)}
                        />
                    ))
                ) : (
                    <>
                        <NoPolicyBox
                            title='No Policy has been created yet.'
                            description='Looking to get covered? Check out our products below.'
                            linkHref='/car'
                            linkLabel='Get Quotes'
                            className='no_policy_box_593485'
                        />
                    </>
                )}
            </div>
            {/* Drawer for Policy Details */}
            <Drawer
                // title="Policy Details"
                closable={false}
                placement='right'
                width={765}
                onClose={() => setIsDrawerOpen(false)}
                open={isDrawerOpen}>
                {selectedPolicy ? (
                    <div className='space-y-4'>
                        <div className='w-full flex !Arboria_font items-start justify-between gap-5'>
                            <div className='w-[60%]  quotenumber_box_3422 quotenumber_box_3422_bg'>
                                <p className='quote_number_34345 !Arboria_font'>
                                    {status[selectedPolicy?.PolicyStatus] ===
                                    'Issued'
                                        ? `Policy Id :
                                            ${selectedPolicy?.PolicyNo || 'N/A'}`
                                        : `Quote Number :
                                            ${selectedPolicy.ProposalNo || 'N/A'}`}
                                </p>
                                <p className='issue_Data_34345 pt-2'>
                                    Issue Date :{' '}
                                    {formatQuotationDate(
                                        selectedPolicy.PolicyDetails
                                            ?.QuotationDate,
                                    )}
                                </p>
                            </div>
                            <div className='w-[40%] policy_status_4555'>
                                <p className='quote_number_34345 pb-2'>
                                    Policy Status
                                </p>
                                <div
                                    className={`flex items-center justify-center gap-1  rounded-md w-[80px] text-[12px] p-1 font-medium
        ${status[selectedPolicy?.PolicyStatus] === 'Active' ? 'text-success border-successBorder border-2  bg-successBg' : ''}
         ${status[selectedPolicy?.PolicyStatus] === 'Issued' ? 'text-success border-successBorder border-2  bg-successBg' : ''}
        ${status[selectedPolicy?.PolicyStatus] === 'Pending' || status[selectedPolicy?.PolicyStatus] === 'Underwriting' ? 'text-lightSecondary border-slate-300 border-2  bg-slate-100 ' : ''}
        ${status[selectedPolicy?.PolicyStatus] === 'InActive' || status[selectedPolicy?.PolicyStatus] === 'Rejected' ? 'text-red-500 border-red-200 border-2  bg-red-100' : ''}
        ${status[selectedPolicy?.PolicyStatus] === 'Not Issued' ? 'text-red-500 border-red-200 border-2  bg-red-100' : ''}
          ${status[selectedPolicy?.PolicyStatus] === 'Quoted' || status[selectedPolicy?.PolicyStatus] === 'Entry' || status[selectedPolicy?.PolicyStatus] === 'Bound' ? 'text-yellow-500 border-yellow-500 border-2  bg-yellow-100' : ''}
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
                                    <p className=''>
                                        {status[selectedPolicy?.PolicyStatus]}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className='quotenumber_box_3422'>
                            <p className='Policyinfo_35434533'>Policy info</p>

                            <div className='flex w-full gap-4'>
                                <div className='w-[29%] bg--200'>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Operating Company
                                        </p>
                                        <p className='policy_details_sub_txt_000999  break-words whitespace-normal'>
                                            Forte
                                        </p>
                                    </div>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Insured Name
                                        </p>
                                        <p className='policy_details_sub_txt_000999  break-words whitespace-normal'>
                                            {selectedPolicy.PolicyDetails
                                                ?.IssueUserRealName || 'N/A'}
                                        </p>
                                    </div>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Created By
                                        </p>
                                        <p className='policy_details_sub_txt_000999'>
                                            {selectedPolicy?.CreatedBy
                                                ?.username || 'N/A'}
                                        </p>
                                    </div>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Email ID
                                        </p>
                                        <p className='policy_details_sub_txt_000999  break-words whitespace-normal'>
                                            {
                                                // safely lowercase or fall back to 'N/A'
                                                selectedPolicy.PolicyDetails
                                                    ?.PolicyCustomerList?.[0]
                                                    ?.Email
                                                    ? selectedPolicy.PolicyDetails.PolicyCustomerList[0].Email.toLowerCase()
                                                    : 'N/A'
                                            }
                                        </p>
                                    </div>

                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Phone No
                                        </p>
                                        <p className='policy_details_sub_txt_000999'>
                                            {selectedPolicy.PolicyDetails
                                                ?.PolicyCustomerList?.[0]
                                                ?.Phone || 'N/A'}
                                        </p>
                                    </div>
                                </div>

                                <div className='verticle_devider_3399'></div>

                                <div className='w-[29%] bg--300'>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Transaction Type
                                        </p>
                                        <p className='policy_details_sub_txt_000999  break-words whitespace-normal'>
                                            {PolicyTypeMapping[
                                                selectedPolicy.PolicyDetails
                                                    ?.PolicyType
                                            ] ||
                                                selectedPolicy.PolicyDetails
                                                    ?.PolicyType ||
                                                'N/A'}
                                        </p>
                                    </div>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999  break-words whitespace-normal'>
                                            Brokerage Name
                                        </p>
                                        <p className='policy_details_sub_txt_000999  break-words whitespace-normal'>
                                            Rielverse
                                        </p>
                                    </div>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Plan Type
                                        </p>
                                        <p className='policy_details_sub_txt_000999'>
                                            {planTypeReverseMapping[
                                                selectedPolicy.PolicyDetails
                                                    ?.PlanType
                                            ] ||
                                                selectedPolicy.PolicyDetails
                                                    ?.PlanType ||
                                                'N/A'}
                                        </p>
                                    </div>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Sum Insured
                                        </p>
                                        <p className='policy_details_sub_txt_000999'>
                                            {selectedPolicy.PolicyDetails
                                                ?.PolicyLobList?.[0]
                                                ?.PolicyRiskList?.[0]
                                                ?.SumInsured || 'N/A'}
                                        </p>
                                    </div>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Engine Size
                                        </p>
                                        <p className='policy_details_sub_txt_000999'>
                                            {selectedPolicy.PolicyDetails
                                                ?.PolicyLobList?.[0]
                                                ?.PolicyRiskList?.[0]
                                                ?.EngineCapacity || 'N/A'}
                                        </p>
                                    </div>
                                </div>

                                <div className='verticle_devider_3399'></div>

                                <div className='w-[29%] bg--200'>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Occupation
                                        </p>
                                        <p className='policy_details_sub_txt_000999'>
                                            {selectedPolicy.PolicyDetails
                                                ?.PolicyCustomerList?.[0]
                                                ?.Occupation || 'N/A'}
                                        </p>
                                    </div>
                                    <div className='mt-5'>
                                        <p className='font-bold policy_details_txt_000999'>
                                            Make & Model
                                        </p>
                                        <p className='policy_details_sub_txt_000999'>
                                            {selectedPolicy.PolicyDetails
                                                ?.PolicyLobList?.[0]
                                                ?.PolicyRiskList?.[0]?.Make ||
                                                'N/A'}{' '}
                                            {selectedPolicy.PolicyDetails
                                                ?.PolicyLobList?.[0]
                                                ?.PolicyRiskList?.[0]?.Model ||
                                                'N/A'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='quotenumber_box_3422'>
                            <p className='Policyinfo_35434533'>Documents</p>
                            <div className='document_box w-full bg-[#13519C26] rounded-[5px] mt-3 px-5 flex items-start justify-start'>
                                <p className='document_txt w-1/2'>
                                    Document Name
                                </p>
                                <p className='document_txt w-1/2'>Timestamp</p>
                                <p className='document_txt w-1/2'>File Size</p>
                                <p className='document_txt w-1/6'></p>
                            </div>
                            <div className='document_box w-full pt-1 px-5 flex items-end justify-start'>
                                <p className='document_txt !text-[#000000]  w-[30%] md:w-1/2 bg-00 break-words whitespace-normal '>
                                    {pdfFile?.name || 'No document'}
                                </p>

                                <p className='document_txt !text-[#000000] w-[30%] md:w-1/2 bg-00 items-start'>
                                    {pdfFile?.createdAt || 'N/A'}
                                </p>
                                <p className='document_txt !text-[#000000] w-[30%] md:w-1/2 bg-gr00'>
                                    {pdfFile?.size
                                        ? `${(pdfFile.size / 1024).toFixed(2)} KB`
                                        : 'N/A'}
                                </p>

                                {pdfUrl && (
                                    <a
                                        href={pdfUrl}
                                        download={pdfFile?.name}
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
                        {/* <div className='quotenumber_box_3422'>
              <p className="font-bold">Proposer Name:</p>
              <p>{selectedPolicy.PolicyDetails?.PolicyCustomerList?.[0]?.ProposerName || 'N/A'}</p>
            </div>
            <div>
              <p className="font-bold">Email:</p>
              <p>{selectedPolicy.PolicyDetails?.PolicyCustomerList?.[0]?.Email || 'N/A'}</p>
            </div>
            <div>
              <p className="font-bold">Plan Type:</p>
              <p>{selectedPolicy.PolicyDetails?.PlanType || 'N/A'}</p>
            </div>
            <div>
              <p className="font-bold">Transaction Type:</p>
              <p>{selectedPolicy.TransactionType || 'N/A'}</p>
            </div>
            <div>
              <p className="font-bold">Occupation:</p>
              <p>{selectedPolicy.PolicyDetails?.PolicyCustomerList?.[0]?.Occupation || 'N/A'}</p>
            </div> */}
                        {/* Add as many fields as you like */}
                    </div>
                ) : (
                    <p>No policy selected.</p>
                )}
            </Drawer>
        </div>
    );
};

export default UserDashboard;
