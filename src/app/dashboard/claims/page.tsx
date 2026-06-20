"use client"

import React, { useState, useEffect, useCallback } from 'react';
import TableLayout from '@/components/table/TableLayout';
import Avatar1 from '../../../assets/icons/icon_avatar1.svg';
import Avatar2 from '../../../assets/icons/icon_avatar2.svg';
import { ColumnRenderers } from '@/utils/tableRenderers';
import RielInterceptor from '@/lib/interceptor';
import { ToastError } from '@/components/ui/custom/toast';
import Image from 'next/image';
import Link from 'next/link';
import Claims from '@/assets/icons/claims.svg';
import Greetings from '@/components/Dashboard/Profile/Greetings';


const ClaimsPage = () => {
  const [rows, setRows] = useState<Array<any>>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const columns = [
    'Name',
    // 'Email',
    'Created Date',
    'Phone',
    'ID Number',
    'Action',
  ];

  const fetchClaims = useCallback(async () => {
    setLoading(true);
    try {
      const res = await RielInterceptor.get('/api/service/get-policy-claims', {
        params: { user: localStorage.getItem('user_email') }
      });

      const data = res.data || [];
      // console.log("/api/service/get-policy-claims", data);

      // Map your API shape into TableLayout rows
      const mappedRows = data.map((claim: any, index: number) => ({
        name: {
          text: claim.name || `User ${index+1}`,
          avatar: index % 2 === 0 ? Avatar1 : Avatar2, // demo alternating avatars
          otherData: claim.email || "no-email@example.com",
        },
        email: claim.email || "no-email@example.com",
        createddate: claim.createdDate?.split('T')[0] || "N/A",
        phone: claim.phone || "N/A",
        idnumber: claim.idNumber || `ID00${index+1}`,
        action: ['Details', 'Form'],
      }));

      setRows(mappedRows);
    } catch (err: any) {
      console.error(err);
      ToastError(err.message || "Could not fetch policy claims");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchClaims();
  }, [fetchClaims]);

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
        pageTitle='Claims Form'
        columns={columns}
        rows={rows}
        // loading={loading}
        onFilter={handleFilter}
        onSort={handleSort}
        onExport={handleExport}
        renderCell={(column, value, row) => {
          if (column === 'Action') {
            return ColumnRenderers.Action(value, row, handleActionClick);
          } else if (column === 'Name') {
            return ColumnRenderers.Name(value);
          }
          // else if (column === 'Email') {
          //   return ColumnRenderers.Email(value);
          // }
          else if (column === 'Created Date') {
            return ColumnRenderers.CreatedDate(value);
          }
          return ColumnRenderers.Common(value);
        }}
      />
      ) : (
        <div className='flex flex-col w-full h-[calc(100vh-150px)] items-center justify-center'>
            <Image
                src={Claims!}
                alt=''
                width={46}
                height={46}
                className='aspect-square'
            />
            <p className='no_Quotation_found_4985345 Arboria_font'>
                No Claims Found
            </p>
            <Link href={'/dashboard/claimsform'}>
                <div className='py-2 px-3 cursor-pointer md:px-4 min-w-max block max-md:text-xs rounded-full bg-primary uppercase text-white mt-3'>
                    Make Claims
                </div>
            </Link>
        </div>
    )}
    </>
  );
};

export default ClaimsPage;
