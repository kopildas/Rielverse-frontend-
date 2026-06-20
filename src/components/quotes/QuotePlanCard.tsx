'use client';

import * as React from 'react';
import Image, { StaticImageData } from 'next/image';
import { Modal } from 'antd';
import { TiChevronRight } from 'react-icons/ti';

type Img = StaticImageData | string;

export interface QuotePlanCardProps {
  // Visual assets
  insurerLogo: Img;          // small logo on the card
  heroImage: Img;            // big brand image in the modal header
  closeIcon: Img;
  phoneIcon: Img;
  policyInfoIcon: Img;

  // Data
  sumInsuredIndex: number | string;  // 1..91 (10k base, 1k step)
  planTypeLabel: string;             // already human-readable
  policyStartDate?: string | null;
  duePremium?: number | string | null;
  isQuoteLoading?: boolean;

  // Behavior
  onPayNow: () => void;

  // Optional
  adminFee?: number;                 // default $1
  clauses?: string[];
  policyPdfHref?: string;            // default '/pdf/PolicyWording_Privatevehicle.pdf'
  className?: string;

  // Optional custom formatter
  formatNumber?: (n: number | string) => string;
}

const defaultClauses = [
  'CYBER LOSS ABSOLUTE EXCLUSION CLAUSE',
  'STRIKE RIOT AND CIVIL COMMOTION (SRCC) EXCLUSION',
  'AGGREGATE LIMIT OF THIRD-PARTY LIABILITY (LIMIT: USD 150,000)',
  'WAIVER OF MINNIMAL ENDORSEMENT PREMIUM CLAUSE',
  'SANCTION LIMITATION AND EXCLUSION CLAUSE (LMA 3100)',
  'LPG VEHICLE',
  'INFECTIOUS / COMMUNICABLE DISEASE EXCLUSION CLAUSE',
  'TOTAL LOSS AND CONSTRUCTIVE TOTAL LOSS',
  'FLOOD EXCLUSION',
  'LOSS OF SPARE PARTS AND ACCESSORIES UNLESS THE VEHICLE IS STOLEN',
];

function defaultFormatNumber(num: any) {
  const numStr = Number(num).toFixed(2).split('.');
  let integerPart = numStr[0];
  let lastThree = integerPart.slice(-3);
  let otherNumbers = integerPart.slice(0, -3);

  if (otherNumbers !== '') lastThree = ',' + lastThree;
  const formattedIntegerPart =
    otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;
  const decimalPart = '.' + numStr[1];
  return formattedIntegerPart + decimalPart;
}

const QuotePlanCard: React.FC<QuotePlanCardProps> = ({
  insurerLogo,
  heroImage,
  closeIcon,
  phoneIcon,
  policyInfoIcon,
  sumInsuredIndex,
  planTypeLabel,
  policyStartDate,
  duePremium,
  isQuoteLoading,
  onPayNow,
  adminFee = 1,
  clauses = defaultClauses,
  policyPdfHref = '/pdf/PolicyWording_Privatevehicle.pdf',
  className,
  formatNumber = defaultFormatNumber,
}) => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [tab, setTab] = React.useState<'basic' | 'policy'>('basic');

  const indianFormatter = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2, 
  });
  const sumInsuredDollar =indianFormatter.format(
    10000 + (Number(sumInsuredIndex || 1) - 1) * 1000);

  const premiumNumber =
    typeof duePremium === 'number'
      ? duePremium
      : duePremium
      ? Number(duePremium)
      : 0;

  

  const payable = premiumNumber ? premiumNumber + adminFee : 290;

  return (
    <div
      className={[
        'h-auto md:h-fit bg-white md:p-4 rounded-[15px] md:rounded-[10px] shadow-[0_4px_4px_0_#A0A0A040] flex flex-col justify-between pb-2 md:pb-5',
        className || '',
      ].join(' ')}
    >
      <div className="flex w-full bg-red-00 justify-between">
      {/* Left: Insurer + summary */}
      <div className="flex flex-col md:flex-row gap-4 px-1 md:py-2">
        <div className="bg-[linear-gradient(180deg,_rgba(26,_69,_214,_0)_0%,_#1E96FC_100%)] md:bg-[linear-gradient(90deg,_rgba(30,_150,_252,_0)_0%,_#1E96FC_100%)] ] flex h-20  rounded-[13px] p-[1px]">
          <div className="p- w-fll flex bg-red-00 items-center justify-start bg-white z-10 rounded-[12.5px] max-md:rounded-t-none md:rounded-l-none">
            <Image
              src={insurerLogo}
              alt="Insurer"
              className="md:w-[160px] "
            />
          </div>
        </div>

        <div className=" flex-col gap-2 px-[4px] bg-red-00 quote_box_width_98345934 hidden xl:flex">
          <div>
            <p className="text-gray-800 text-[10px] font-semibold">SUM INSURED</p>
            <p className="text-[11px] text-primary font-medium">
              ${sumInsuredDollar}
            </p>
          </div>

          <div>
            <p className="text-gray-800 text-[10px] font-semibold">PLAN TYPE:</p>
            <p className="text-[11px] text-primary font-medium">{planTypeLabel}</p>
          </div>
        </div>
      </div>

      {/* Right: price/actions */}
      <div className="flex flex-col items-start gap-2 max-md:p-2">
        <div className="flex flex-row text-nowrap gap-2">
          <p className="text-[10px] text-gray-700">Policy Start Date :</p>
          <p className="text-[10px] text-gray-800">{policyStartDate || '-'}</p>
        </div>

        <button
          onClick={onPayNow}
          className="flex items-center justify-between w-[125px] h-[30px] px-4 py-2 bg-primary text-white text-[13px] rounded-md hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        >
          <span>{!isQuoteLoading ? `${indianFormatter.format(payable)} USD` : 'Loading...'}</span>
          <span>
            <svg
              width="6"
              height="10"
              viewBox="0 0 6 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.21878 1C1.21878 1 5.21875 3.94593 5.21875 5C5.21875 6.05413 1.21875 9 1.21875 9"
                stroke="white"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>

        <div
          onClick={() => setIsModalOpen(true)}
          className="text-blue-800 cursor-pointer font-semibold text-[11px] hover:underline"
        >
          View Benefits & Breakdown
        </div>

        {/* Modal */}
        <Modal
          open={isModalOpen}
          onCancel={() => setIsModalOpen(false)}
          className="!w-[720px]"
          cancelButtonProps={{ style: { display: 'none' } }}
          okButtonProps={{ style: { display: 'none' } }}
          closable={false}
        >
          <div className="font-arboria">
            <div className="flex justify-end">
              <Image
                src={closeIcon}
                alt="close"
                className="cursor-pointer w-[22px]"
                onClick={() => setIsModalOpen(false)}
              />
            </div>

            <div className="flex justify-between items-center md:flex-nowrap flex-wrap">
              <div className="w-[200px] h-[77px] rounded-r-xl bg-gradient-to-l from-[#13519C] to-transparent p-[1.5px]">
                <div className="flex items-center w-full h-full rounded-r-xl bg-white overflow-hidden">
                  <Image alt="brand" src={heroImage} className="w-11/12" />
                </div>
              </div>

              <div className="text-[12px] flex flex-col items-center justify-center">
                <div className="text-[#000] font-medium">Policy Start Date</div>
                <span className="text-[#13519C] inline-block font-medium">
                  {policyStartDate || '-'}
                </span>
              </div>

              <div className="flex flex-col">
                <span className="text-[11px] text-[#13519C] font-medium">
                  Pay Now
                </span>
                <button
                  className="w-[125px] h-10 rounded-xl bg-[#2983D3] text-white text-[16px] flex flex-col items-center justify-center my-1"
                  onClick={onPayNow}
                >
                  {`${indianFormatter.format(Number(payable))}$`}
                </button>
                <span className="text-[10px] text-[#3D3D3D]">
                  Premium Inclusive of Taxes
                </span>
              </div>
            </div>

            <div>
              <div className="bg-[#F5F5F6] py-3 px-6 mt-6 w-full rounded-lg">
                <div className="flex gap-7">
                  <button
                    onClick={() => setTab('basic')}
                    className={
                      tab === 'basic'
                        ? 'text-[#13519C] bg-[#2983D3]/15 flex justify-center items-center gap-1 text-[11px] w-[130px] h-[34px] rounded-lg font-medium'
                        : 'flex justify-center items-center gap-1 text-[#707070] bg-[#E6E6E6] text-[11px] w-[130px] h-[34px] rounded-lg font-normal'
                    }
                  >
                    Basic Details
                  </button>

                  <button
                    onClick={() => setTab('policy')}
                    className={
                      tab === 'policy'
                        ? 'text-[#13519C] bg-[#2983D3]/15 flex justify-center items-center gap-1 text-[11px] w-[130px] h-[34px] rounded-lg font-medium'
                        : 'flex justify-center items-center gap-1 text-[#707070] bg-[#E6E6E6] text-[11px] w-[130px] h-[34px] rounded-lg font-normal'
                    }
                  >
                    Policy details <Image src={policyInfoIcon} alt="info" />
                  </button>
                </div>

                {tab === 'basic' && (
                  <div className="bg-white shadow-lg rounded-lg p-6 w-full mt-4">
                    <h2 className="text-lg font-semibold mb-4">Basic Covers</h2>

                    <div className="flex justify-between gap-2 items-start mb-2">
                      <p className="capitalize text-gray-500 w-[70%] text-sm break-words whitespace-normal">
                        {planTypeLabel}
                      </p>
                      <p className="capitalize font-semibold text-sm">
                        {premiumNumber ?formatNumber(premiumNumber) : 0}$
                      </p>
                    </div>

                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-500">
                        Admin fee amount
                      </span>
                      <span className="text-sm font-semibold">${adminFee.toFixed(2)}</span>
                    </div>

                    <hr className="my-2" />

                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold">Total premium</span>
                      <span className="text-sm font-semibold">
                        {premiumNumber ? indianFormatter.format(premiumNumber + adminFee) : 0}$
                      </span>
                    </div>

                    <div className="text-sm text-gray-500 text-right">
                      {premiumNumber ? indianFormatter.format(premiumNumber + adminFee) : 0}$
                    </div>
                  </div>
                )}
              </div>

              {tab === 'policy' && (
                <>
                  <div className="w-full mt-6">
                    <div className="mb-3 card border p-3 rounded">
                      <div className="card-body">
                        <div className="card-title text-xl font-medium">
                          Covers on Third Party
                        </div>

                        <div className="list-group list-group-flush text-[14px]">
                          <div className="w-full border-b-[#00000021] border-b-2 py-2 flex gap-2 items-center">
                            <TiChevronRight className="w-5" />
                            Death / Bodily injury: USD 10,000.00 for
                            death/total disablement/bodily injury
                          </div>
                          <div className="w-full border-b-[#00000021] border-b-2 py-2 flex gap-2 items-center">
                            <TiChevronRight className="w-5" />
                            Property damage: USD 10,000.00 for property damage
                          </div>
                          <div className="w-full border-b-[#00000021] border-b-2 py-2 flex gap-2 items-center">
                            <TiChevronRight className="w-5" />
                            Cost of defense: USD 2,000.00 for cost of defense
                          </div>
                          <div className="w-full border-b-[#00000021] py-2 flex gap-2 items-center">
                            <TiChevronRight className="w-[25px]" />
                            Annual Aggregate Limit: USD 100,000.00 total
                            aggregate limit for any one accident or series of
                            accident during the policy period
                          </div>
                        </div>
                      </div>

                      <div className="card-body">
                        <div className="card-title mt-4 text-xl font-medium">
                          Deductible
                        </div>
                        <small className="text-gray-400 text-sm mt-2 block">
                          Deductible is the amount you must contribute to each
                          and every claim.
                        </small>
                        <div className="list-group list-group-flush text-black mt-1">
                          <div className="list-group-item">
                            <span>$50.00</span> each and every claim applicable
                            to third party property damage only.
                          </div>
                        </div>
                      </div>

                      <div
                        onClick={() => window.open(policyPdfHref, '_blank', 'noreferrer')}
                        className="card-body my-5 cursor-pointer"
                      >
                        <span className="font-medium text-blue-600 underline dark:text-blue-500 hover:no-underline text-lg">
                          Exclusions
                        </span>
                      </div>

                      <div className="card-body">
                        <div className="card-title text-xl font-medium">
                          Learn more CLAUSES/WARRANTIES/ENDORSEMENTS
                        </div>
                        <div className="mb-3 list-group list-group-flush">
                          <div className="list-group-item border-b-[#00000021] border-b-2 p-2">
                            Agreed Value Extension Clause
                          </div>
                          {clauses.map((clause, idx) => (
                            <div
                              key={idx}
                              className="list-group-item border-b-[#00000021] border-b-2 p-2 capitalize"
                            >
                              {clause.toLowerCase()}
                            </div>
                          ))}
                          <div className="list-group-item border-b-[#00000021] border-b-2 p-2">
                            Subject otherwise to the Exclusion, Terms and
                            Conditions of the policy wording.
                          </div>
                          <div className="list-group-item border-b-[#00000021] p-2">
                            Deductible all claims
                          </div>
                        </div>
                      </div>

                      <div className="card-body">
                        <div className="card-title text-base font-medium">
                          Read detail in the attachments below
                        </div>
                        <div className="mb-3 list-group list-group-flush">
                          <div className="list-group-item border-b-[#00000021] p-2 flex justify-between">
                            <span>Policy Wording in English</span>
                            <span
                              onClick={() =>
                                window.open(policyPdfHref, '_blank', 'noreferrer')
                              }
                              className="text-blue-600 cursor-pointer underline dark:text-blue-500 hover:text-blue-700 hover:underline text-base"
                            >
                              Policy Wording
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center flex-col">
                    <span className="text-[16px] text-[#000] font-normal">
                      Need Assistance ?
                    </span>
                    <span className="mt-2 flex items-center gap-2 text-[12px] text-[#13519C] font-normal">
                      <Image src={phoneIcon} alt="telephone" />
                      Request a Call Back
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </Modal>
      </div>
      </div>
      <div className=" flex-col gap-2 px-[10px] bg-red-00 w-full flex xl:hidden">
          <div>
            <p className="text-gray-800 text-[10px] font-semibold">SUM INSURED</p>
            <p className="text-[11px] text-primary font-medium">
              ${sumInsuredDollar}
            </p>
          </div>

          <div>
            <p className="text-gray-800 text-[10px] font-semibold">PLAN TYPE:</p>
            <p className="text-[11px] text-primary font-medium">{planTypeLabel}</p>
          </div>
        </div>
    </div>
  );
};

export default QuotePlanCard;
