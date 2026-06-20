import React from 'react';
import Image from 'next/image';
// import Badge from '../assets/icons/icon_blue_ribbon.svg';
import Email from '../assets/icons/icon_communication.svg';
import ActiveIcon from '../assets/icons/icon_check_active.svg';
import EditIcon from '../assets/icons/icon_document.svg';
import ReceiptIcon from '../assets/icons/icon_receipt.svg';
import DateIcon from '../assets/icons/icon_interface.svg';
import DeleteIcon from '../assets/icons/icon_delete.svg';
import AttachIcon from '../assets/icons/icon_atach_document.svg';
import FormDownloadIcon from '../assets/icons/icon_atach_document.svg';
import '../app/dashboard/policies/polices.css'

function getInitials(text?: string): string {
  if (!text) return '';
  return text
    .trim()
    .slice(0, 2)
    .toUpperCase();
}
function stringToColor(str: string, alpha = .6): string {
  const randomSeed = Math.floor(Math.random() * 0xFFFFFFFF);
  // 2️ Start your hash from that random seed
  let hash = randomSeed;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash*5.2);
  }
  const hue = Math.abs(hash) % 460;
  return `hsla(${hue}, 60%, 70%, ${alpha})`;
}




export const ColumnRenderers = {
  Name: (value: { text: string; avatar: string; otherData: string }) => (
    <div className="flex items-center gap-2 justify-">
      <div
        className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center"
        style={{
          backgroundColor: stringToColor(value.text || "US", 0.657),
        }}
      >
        <div className="text-[8px] md:text-xs font-normal md:font-medium text-slate-700">
          {getInitials(value.text || "US")}
        </div>
      </div>
  
      <div className="w-auto bg-fuchsia-00">
        <div className="flex">
          <div className="text-darkBlack text-[12px] font-medium mr-1">
            {value.text}
          </div>
        </div>
        <div className="text-lightSecondary text-[10px] font-normal">
          {value.otherData}
        </div>
      </div>
    </div>
  ),
  
  AgentAssigned: (value:  string[] ) => (
    <div className="relative flex items-center gap-2">
      {value?.map((avatar, index) => (
        <Image
          key={index}
          src={avatar}
          alt={`avatar-${index}`}
          width={36}
          height={36}
          className="rounded-full"
          style={{
            position: 'absolute',
            left: `${index * 24}px`, 
          }}
        />
      ))}
    </div>
  ),
  // Email: (value: string) => (
  //   <div className='flex items-center gap-2'>
  //     <Image src={Email} alt='Email' />
  //     <span className='text-lightSecondary text-[12px] font-normal'>{value}</span>
  //   </div>
  // ),
  ModelAndMake: (value: {
    name: string;
    modelCode: string;
    engineSize: string;
    series: string;
    additionalInfo: string;
  }) => (
    <div>
      <div className='font-medium text-darkBlack mb-1'>{value.name}</div>
      <div className='text-[12px] text-lightSecondary  gap-1 flex'>
        <div>{value.modelCode}</div>
        <div>{value.engineSize}</div>
        <div>{value.series}</div>
        <div>{value.additionalInfo}</div>
      </div>
    </div>
  ),
  Model: (value: string) => (
    <div>
      {/* <div className='font-medium text-darkBlack mb-1'>{value.name}</div> */}
      <div className='text-[12px] text-lightSecondary  gap-1 flex'>
        <div>{value}</div>
        {/* <div>{value.engineSize}</div>
        <div>{value.series}</div>
        <div>{value.additionalInfo}</div> */}
      </div>
    </div>
  ),
  Premium: (value: string) => (
    <div>
      {/* <div className='font-medium text-darkBlack mb-1'>{value.name}</div> */}
      <div className='text-[12px] text-lightSecondary  gap-1 flex'>
        <div>{value}</div>
        {/* <div>{value.engineSize}</div>
        <div>{value.series}</div>
        <div>{value.additionalInfo}</div> */}
      </div>
    </div>
  ),

  Agent: (value: string) => (
    <div>
      {/* <div className='font-medium text-darkBlack mb-1'>{value.name}</div> */}
      <div className='text-[12px] text-lightSecondary  gap-1 flex'>
        <div>{value}</div>
        {/* <div>{value.engineSize}</div>
        <div>{value.series}</div>
        <div>{value.additionalInfo}</div> */}
      </div>
    </div>
  ),
  Make: (value: string) => (
    <div>
      <div className='font-medium text-[12px] text-darkBlack mb-1'>{value}</div>
      {/* <div className='text-[12px] text-lightSecondary  gap-1 flex'>
        <div>{value.modelCode}</div>
        <div>{value.engineSize}</div>
        <div>{value.series}</div>
        <div>{value.additionalInfo}</div>
      </div> */}
    </div>
  ),
  ExpiryDate: (value: String) => (
    <div className='flex items-center gap-2'>
      <Image className='text-gray-500' alt='date' src={DateIcon} />
      <span className='text-lightSecondary text-[12px] '>{value}</span>
    </div>
  ),
  ExpiryIn: (value: String) => (
    <div className='flex items-center gap-2'>
      <Image className='text-gray-500' alt='date' src={DateIcon} />
      <span className='text-lightSecondary text-[12px] '>{value}</span>
    </div>
  ),
  JoiningDate: (value: String) => (
    <div className='flex items-center gap-2'>
      <Image className='text-gray-500' alt='date' src={DateIcon} />
      <span className='text-lightSecondary text-[12px] '>{value}</span>
    </div>
  ),
  IssuedDate: (value: String) => (
    <div className='flex items-center gap-2'>
      <Image className='text-gray-500' alt='date' src={DateIcon} />
      <span className='text-lightSecondary text-[12px] '>{value}</span>
    </div>
  ),
  CreatedDate: (value: String) => (
    <div className='flex items-center gap-2'>
      <Image className='text-gray-500' alt='date' src={DateIcon} />
      <span className='text-lightSecondary text-[12px] '>{value}</span>
    </div>
  ),
  Status: (value: String) => {
    return (
      <div
      className={`flex items-center justify-center gap-1  rounded-md w-[80px] text-[12px] p-1 font-semibold
      ${value === 'Active' ? 'text-success -successBorder -2  bg-successBg' : ''}
       ${value === 'Issued' ? 'text-success -successBorder -2  bg-successBg' : ''}
      ${value === 'Pending' || value === 'Underwriting' ? 'text-lightSecondary -slate-300 -2  bg-slate-100 ' : ''}
      ${value === 'InActive' || value === 'Rejected' ? 'text-red-500 -red-200 -2  bg-red-100' : ''}
      ${value === 'Not Issued' ? 'text-red-500 -red-200 -2  bg-red-100' : ''}
        ${value === 'Quoted' || value === 'Entry' || value === 'Bound' ? 'text-yellow-500 -yellow-500 -2  bg-yellow-100' : ''}
    `}>
        {value === 'Active' ? (
          <Image src={ActiveIcon} alt='Active' width={16} height={16} />
        ) : value === 'Pending' ? (
          <span className='w-1.5 h-1.5 bg-lightSecondary rounded-full'></span>
        ) : (
          <span className=' rounded-full'></span>
        )}
        <span className=''>{value}</span>
      </div>
    );
  },
  Action: (
    value: string[],
    row: any,
    handleActionClick: (action: string, row: any) => void,
  ) => (
    <div className='flex gap-2'>
      {value?.map((action) => {
        if (action === 'Active') {
          return (
            <button
              key={action}
              className='flex items-center gap-2 px-2 py-1 border border-success text-success hover:bg-successBg rounded-md font-semibold'
              onClick={() => handleActionClick(action, row)}>
              Active
            </button>
          );
        }
        if (action === 'InActive') {
          return (
            <button
              key={action}
              className='flex items-center gap-2 px-2 py-1 border border-gray-200 text-lightSecondary hover:border-primary rounded-md font-semibold'
              onClick={() => handleActionClick(action, row)}>
              <Image src={EditIcon} alt='Active' width={16} height={16} />
              InActive
            </button>
          );
        }
        if (action === 'Edit') {
          return (
            <button
              key={action}
              className='flex items-center gap-2 px-2 py-1 border border-gray-200 text-lightSecondary hover:border-primary rounded-md font-semibold'
              onClick={() => handleActionClick(action, row)}>
              <Image src={EditIcon} alt='Active' width={16} height={16} />
              Edit
            </button>
          );
        }
        if (action === 'Details') {
          return (
            <button
              key={action}
              className='flex items-center gap-2 px-2 py-1 border border-gray-200 text-primary hover:border-primary rounded-md font-semibold'
              onClick={() => handleActionClick(action, row)}>
              Details
            </button>
          );
        }
        if (action === 'Continue') {
          return (
            <button
              key={action}
              className='flex items-center gap-2 px-2 py-1 border border-gray-200 text-primary hover:border-primary rounded-md font-semibold'
              onClick={() => handleActionClick(action, row)}>
              Continue
              
            </button>
          );
        }
        if (action === 'Delete') {
          return (
            <button
              key={action}
              className='flex items-center gap-2 px-3 py-1 border border-gray-200 text-lightSecondary hover:border-primary rounded-md font-semibold'
              onClick={() => handleActionClick(action, row)}>
              <Image src={DeleteIcon} alt='Delete' width={16} height={16} />
              Delete
            </button>
          );
        }
        if (action === 'Receipt') {
          return (
            <button
              key={action}
              className='flex items-center gap-2 px-3 py-1 border border-gray-200 text-lightSecondary hover:border-primary rounded-md font-semibold'
              onClick={() => handleActionClick(action, row)}>
              <Image src={ReceiptIcon} alt='Active' width={16} height={16} />
              Receipt
            </button>
          );
        } 
        if (action === 'Attach') {
          return (
            <button
              key={action}
              className='flex items-center gap-2 px-3 py-1 border border-gray-200 text-lightSecondary hover:border-primary rounded-md font-semibold'
              onClick={() => handleActionClick(action, row)}>
              <Image src={AttachIcon} alt='Active' width={16} height={16} />
              Attach
            </button>
          );
        }
        if (action === 'Form') {
          return (
            <button
              key={action}
              className='flex items-center gap-2 px-3 py-1 border border-gray-200 text-lightSecondary hover:border-primary rounded-md font-semibold'
              onClick={() => handleActionClick(action, row)}>
              <Image src={FormDownloadIcon} alt='Active' width={16} height={16} />
              Form
            </button>
          );
        }

        return null;
      })}
    </div>
  ),
  AgentCustomers: (value: string) => (
    <div className='flex items-center gap-2'>
      <span className='text-lightSecondary text-[12px] font-normal'>{value}</span>
    </div>
  ),
  Commission: (value: string) => (
    <div className='flex items-center gap-2'>
      <span className='text-lightSecondary text-[12px] font-semibold'>
        %{value}
      </span>
    </div>
  ),
  Common: (value: string) => (
    <div className='flex items-center gap-2'>
      <span className='text-lightSecondary text-[12px] font-semibold'>{value}</span>
    </div>
  ),
};
