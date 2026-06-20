import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '../ui/table';
import { Command, CommandInput } from '../ui/command';
import Image from 'next/image';
import arrow from '../../assets/icons/icon_arrow_sort.svg';
import filterIcon from '../../assets/icons/icon_filter_add.svg';
import sortIcon from '../../assets/icons/icon_arrow_updown.svg';
import exportIcon from '../../assets/icons/icon_export_table.svg';
import { useAuthStore } from '@/store/authStore';
import { usePathname } from 'next/navigation';

// Utility to parse date strings (YYYY-MM-DD) into timestamp
const parseDate = (dateStr: string) => {
    const [year, month, day] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day).getTime();
};

interface TableLayoutProps {
    columns: string[];
    rows: Record<string, any>[];
    pageSize?: number;
    renderCell?: (
        column: string,
        value: any,
        row: Record<string, any>,
        colIndex: number,
    ) => React.ReactNode;
    pageTitle: string;
    onSort?: () => void;
    onFilter?: () => void;
    onExport?: () => void;
    dashhome: boolean;
    quotesByAgent: boolean;
}

const TableLayout: React.FC<TableLayoutProps> = ({
    columns,
    rows,
    renderCell,
    pageTitle,
    onSort,
    onExport,
    pageSize = 10,
    dashhome = false,
    quotesByAgent = false,
}) => {
    const columnKeys = columns.map((col) =>
        col.toLowerCase().replace(/[^a-z0-9]/g, ''),
    );
    const { user_role, setAddAgentFlag } = useAuthStore();
    const pathname = usePathname();

    // console.log("pathname ",pathname)

    // Search state
    const [searchQuery, setSearchQuery] = useState('');
    // Status filter state: '', 'Active', 'InActive', 'Pending'
    const [statusFilter, setStatusFilter] = useState<string>('');
    // Date sort state: 'latest' or 'earliest'
    const [dateSort, setDateSort] = useState<'latest' | 'earliest'>('latest');

    const [showSortOptions, setShowSortOptions] = useState(false);
    const [alphaSort, setAlphaSort] = useState<'asc' | 'desc'>('asc');
    const [alphaSortem, setAlphaSortem] = useState<'asc' | 'desc'>('asc');
    const [alphaSortField, setAlphaSortField] = useState<
        'name' | 'email' | null
    >(null);

    const [sortColumn, setSortColumn] = useState<string | null>(null);
    const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

    const toggleSort = (field: 'name' | 'email') => {
        if (field === 'name') {
            setAlphaSort((prev) => (prev === 'asc' ? 'desc' : 'asc'));
        } else {
            setAlphaSortem((prev) => (prev === 'asc' ? 'desc' : 'asc'));
        }
        setAlphaSortField(field);
    };

    // Toggle displaying filter options
    const [showFilterOptions, setShowFilterOptions] = useState(false);

    // Combined filtered and sorted rows
    const filteredRows = useMemo(() => {
        let tempRows = [...rows];

        // 1. Apply search filter on name.text or email
        if (searchQuery.trim()) {
            const query = searchQuery.trim().toLowerCase();
            tempRows = tempRows.filter((row) => {
                const nameValue = row.name?.text?.toLowerCase() || '';
                const emailValue = row.email?.toLowerCase() || '';
                return nameValue.includes(query) || emailValue.includes(query);
            });
        }

        // 2. Apply status filter if set
        if (statusFilter) {
            tempRows = tempRows.filter(
                (row) =>
                    row.status?.toLowerCase() === statusFilter.toLowerCase(),
            );
        }

        // console.log('row foojdf all ', rows);

        // 3. Sort by expirydate (or createdDate if provided)
        tempRows.sort((a, b) => {
            // console.log("acreatedDate you a ",a.createddate);
            const dateA = parseDate(
                a.expirydate || a.createddate || '1970-01-01',
            );
            const dateB = parseDate(
                b.expirydate || b.createddate || '1970-01-01',
            );
            // console.log("dateA you a ",dateA);
            // console.log("dateB you a ",dateB);
            if (dateSort === 'latest') {
                return dateB - dateA;
            }
            return dateA - dateB;
        });

        if (alphaSortField) {
            tempRows.sort((a, b) => {
                const valA = (
                    a[alphaSortField]?.text ||
                    a[alphaSortField] ||
                    ''
                ).toLowerCase();
                const valB = (
                    b[alphaSortField]?.text ||
                    b[alphaSortField] ||
                    ''
                ).toLowerCase();

                if (alphaSortField === 'name') {
                    if (valA < valB) return alphaSort === 'asc' ? -1 : 1;
                    if (valA > valB) return alphaSort === 'asc' ? 1 : -1;
                } else {
                    if (valA < valB) return alphaSortem === 'asc' ? -1 : 1;
                    if (valA > valB) return alphaSortem === 'asc' ? 1 : -1;
                }
                return 0;
            });
        }

        if (sortColumn) {
            tempRows.sort((a, b) => {
                const getVal = (item: any, key: string) => {
                    if (!item[key]) return '';
                    const value = item[key];
                    if (typeof value === 'string') return value.toLowerCase();
                    if (typeof value === 'object') {
                        if (value.text) return value.text.toLowerCase();
                        if (value.name) return value.name.toLowerCase();
                        return JSON.stringify(value).toLowerCase();
                    }
                    return value.toString().toLowerCase();
                };

                const valA = getVal(a, sortColumn);
                const valB = getVal(b, sortColumn);

                if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
                if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
                return 0;
            });
        }

        return tempRows;
    }, [
        rows,
        searchQuery,
        statusFilter,
        dateSort,
        alphaSortField,
        alphaSort,
        alphaSortem,
        sortColumn,
        sortDirection,
    ]);

    const handleHeaderSort = (colKey: string) => {
        if (sortColumn === colKey) {
            setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
        } else {
            setSortColumn(colKey);
            setSortDirection('asc');
        }
    };

    // for closing the dropdown
    const filterRef = useRef<HTMLDivElement>(null);
    const sortRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                filterRef.current &&
                !filterRef.current.contains(event.target as Node)
            ) {
                setShowFilterOptions(false);
            }
            if (
                sortRef.current &&
                !sortRef.current.contains(event.target as Node)
            ) {
                setShowSortOptions(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // for exporting data as csv
    const handleExport = () => {
        const exportColumns = columns.filter(
            (col) => col.toLowerCase() !== 'action',
        );
        const csvHeaders = exportColumns.join(',');

        const csvRows = rows.map((row) =>
            exportColumns
                .map((col) => {
                    const key = col.toLowerCase().replace(/[^a-z0-9]/g, '');
                    let cell = row[key];
                    if (cell?.text) cell = cell.text; // for name field
                    if (typeof cell === 'object') {
                        if (cell.name) return `"${cell.name}"`;
                        return '"[object]"';
                    }
                    return `"${(cell ?? '').toString().replace(/"/g, '""')}"`;
                })
                .join(','),
        );

        const csvContent = [csvHeaders, ...csvRows].join('\n');
        const blob = new Blob([csvContent], {
            type: 'text/csv;charset=utf-8;',
        });
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `${pageTitle.replace(/\s+/g, '_')}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // Pagination state
    const totalPages = Math.ceil(filteredRows.length / pageSize);
    const [currentPage, setCurrentPage] = useState(1);

    const startIdx = (currentPage - 1) * pageSize;
    const endIdx = startIdx + pageSize;
    const visibleRows = filteredRows.slice(startIdx, endIdx);

    const agentAdd = () => setAddAgentFlag(true);

    return (
        <div className='overflow-x-auto Arboria_font border-2 border-lightGray p-6 rounded-2xl'>
            {/* Controls */}
            <div className='flex items-center justify-between mb-4'>
                <h1 className='text-xl font-semibold text-dark-black'>
                    {pageTitle}
                </h1>
                <div className='flex bg-red- items-center space-x-4 justify-center'>
                    {quotesByAgent  && (
                            <button
                                onClick={agentAdd}
                                className='flex gap-2 items-center justify-center px-5 p- rounded-lg border-lightContent border-[1px] h-[36px] bg-[#2983D3] hover:bg-[#2984d3c3] transition-colors'>
                                {/* + icon */}
                                <svg
                                    width='16'
                                    height='16'
                                    viewBox='0 0 16 16'
                                    fill='none'
                                    xmlns='http://www.w3.org/2000/svg'>
                                    <path
                                        d='M11.6665 1.6665C12.3958 1.79886 12.9325 2.03296 13.3568 2.44704C14.3332 3.39975 14.3332 4.93311 14.3332 7.99984C14.3332 11.0666 14.3332 12.5999 13.3568 13.5526C12.9325 13.9667 12.3958 14.2008 11.6665 14.3332'
                                        stroke='white'
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                    />
                                    <path
                                        d='M4.20674 1.83412C3.51202 1.96298 3.00074 2.19088 2.59652 2.594C2.19232 2.99711 1.96378 3.50701 1.83458 4.19984M9.33317 1.6698C8.9425 1.6665 8.4743 1.6665 8.0171 1.6665C7.5599 1.6665 7.0499 1.6665 6.65924 1.6698M1.66982 6.73317C1.6665 7.12277 1.6665 7.5439 1.6665 7.99984C1.6665 8.45577 1.6665 8.8769 1.66982 9.26657M1.83458 11.7998C1.96378 12.4926 2.19231 13.0026 2.59652 13.4057C3.00074 13.8088 3.51202 14.0367 4.20674 14.1656M9.33317 14.3298C8.9425 14.3332 8.4743 14.3332 8.0171 14.3332C7.55997 14.3332 7.0499 14.3332 6.65924 14.3298'
                                        stroke='white'
                                        strokeWidth='1.5'
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                    />
                                    <path
                                        d='M8 1.6665V2.6665M8 13.3332V14.3332M10 7.99984H6M2.97917 7.99984H2M8 5.99984V9.99984'
                                        stroke='white'
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                    />
                                </svg>
                                <span className='text-white font-medium text-sm'>
                                    {pathname === '/dashboard/employees' ? "Add Empolyee" : pathname === '/dashboard/agent' ? "Add Agent" : "Add Customer"}
                                </span>
                            </button>
                        )}

                    {/* Search */}
                    <Command className='rounded-lg border-lightContent justify-center border-[1px] h-[36px] md:min-w-[50px] w-60'>
                        <CommandInput
                            placeholder='Search for something...'
                            value={searchQuery}
                            onValueChange={(val: string) => setSearchQuery(val)}
                        />
                    </Command>

                    {/* Filter Button with Dropdown */}
                    <div ref={filterRef} className='relative'>
                        <button
                            onClick={() =>
                                setShowFilterOptions((prev) => !prev)
                            }
                            className='flex items-center space-x-1 p-2 rounded-lg border-lightContent border-[1px] h-[36px] hover:bg-gray-100'>
                            <Image src={filterIcon} alt='Filter' width={16} />
                            <span className='text-lightSecondary font-medium text-sm'>
                                Filter
                            </span>
                        </button>

                        {showFilterOptions && (
                            <div className='absolute mt-1 bg-white right-0 w-48 z-40 border border-lightContent rounded-lg shadow-lg p-3 space-y-2'>
                                {/* Status Filter */}
                                <select
                                    value={statusFilter}
                                    onChange={(e) => {
                                        setStatusFilter(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                    className='w-full h-[36px] rounded-lg border-lightContent border-[1px] px-2 text-sm'>
                                    <option value=''>All Status</option>
                                    <option value='Active'>Active</option>
                                    <option value='InActive'>InActive</option>
                                    <option value='Pending'>Pending</option>
                                </select>

                                {/* Date Sort */}
                                <select
                                    value={dateSort}
                                    onChange={(e) =>
                                        setDateSort(
                                            e.target.value as
                                                | 'latest'
                                                | 'earliest',
                                        )
                                    }
                                    className='w-full h-[36px] rounded-lg border-lightContent border-[1px] px-2 text-sm'>
                                    <option value='latest'>
                                        {columns[3] === 'Created Date'
                                            ? 'Created'
                                            : 'Expiry'}{' '}
                                        date: Latest First
                                    </option>
                                    <option value='earliest'>
                                        {columns[3] === 'Created Date'
                                            ? 'Created'
                                            : 'Expiry'}{' '}
                                        date: Earliest First
                                    </option>
                                </select>
                            </div>
                        )}
                    </div>

                    {/* Sort Button with Dropdown */}
                    <div ref={sortRef} className='relative'>
                        <button
                            onClick={() => setShowSortOptions((prev) => !prev)}
                            className='flex items-center space-x-1 p-2 rounded-lg border-lightContent border-[1px] h-[36px] hover:bg-gray-100'>
                            <Image src={sortIcon} alt='Sort' width={16} />
                            <span className='text-lightSecondary font-medium text-sm'>
                                Sort
                            </span>
                        </button>

                        {showSortOptions && (
                            <div className='absolute mt-1 bg-white right-0 w-48 z-40 border border-lightContent rounded-lg shadow-lg p-3 space-y-2'>
                                <button
                                    onClick={() => toggleSort('name')}
                                    className='w-full text-left p-2 border rounded h-[36px] text-sm hover:bg-gray-100'>
                                    Sort Name ({alphaSort})
                                </button>
                                <button
                                    onClick={() => toggleSort('email')}
                                    className='w-full text-left p-2 border rounded h-[36px] text-sm hover:bg-gray-100'>
                                    Sort Email ({alphaSortem})
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Export Button */}
                    <button
                        onClick={handleExport}
                        className='flex items-center space-x-1 p-2 rounded-lg border-lightContent border-[1px] h-[36px] hover:bg-gray-100'>
                        <Image src={exportIcon} alt='Export' width={15} />
                        <span className='text-lightSecondary font-medium text-sm'>
                            Export
                        </span>
                    </button>
                </div>
            </div>

            {/* Table */}
            <Table className='table-auto w-full'>
                <TableHeader>
                    <TableRow>
                        {columns.map((column, idx) => {
                            const key = column
                                .toLowerCase()
                                .replace(/[^a-z0-9]/g, '');
                            return (
                                <TableHead
                                    key={idx}
                                    onClick={() => handleHeaderSort(key)}
                                    className='cursor-pointer text-lightSecondary items-center space-x-2'>
                                    <div className='flex items-center'>
                                        <span>{column}</span>
                                        <Image
                                            src={arrow}
                                            alt='Sort'
                                            className={`ml-1 transform ${sortColumn === key ? (sortDirection === 'asc' ? 'rotate-180' : '') : 'opacity-20'}`}
                                        />
                                    </div>
                                </TableHead>
                            );
                        })}
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {visibleRows.map((row, rowIndex) => (
                        <TableRow key={rowIndex}>
                            {columns.map((column, colIndex) => {
                                const key = columnKeys[colIndex];
                                const value = row[key];
                                return (
                                    <TableCell
                        key={colIndex}
                        className="bg-red-00 bordr !max-w-[220px] overflow-auto b" // Set a fixed width
                    >
                        <div className="max-w-full overflow-x-auto whitespace-nowrap"
                        style={{
                            display: 'block', // Make it behave like a block element
                            whiteSpace: 'nowrap',
                            overflowX: 'auto',
                            WebkitOverflowScrolling: 'touch',
                            scrollbarWidth: 'none', // For Firefox
                        }}>
                            {renderCell
                                ? renderCell(column, value, row, colIndex)
                                : value ?? '-'}
                        </div>
                    </TableCell>
                                );
                            })}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            {/* Pagination controls */}
            {!dashhome && (
                <div className='flex justify-center items-center space-x-2 mt-4'>
                    <button
                        onClick={() => setCurrentPage(1)}
                        disabled={currentPage === 1}
                        className='px-2 py-1 border rounded'>
                        First
                    </button>
                    <button
                        onClick={() =>
                            setCurrentPage((prev) => Math.max(prev - 1, 1))
                        }
                        disabled={currentPage === 1}
                        className='px-2 py-1 border rounded'>
                        Prev
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => (
                        <button
                            key={i + 1}
                            onClick={() => setCurrentPage(i + 1)}
                            className={`px-3 py-1 border rounded ${
                                currentPage === i + 1
                                    ? 'bg-blue-500 text-white'
                                    : ''
                            }`}>
                            {i + 1}
                        </button>
                    ))}

                    <button
                        onClick={() =>
                            setCurrentPage((prev) =>
                                Math.min(prev + 1, totalPages),
                            )
                        }
                        disabled={currentPage === totalPages}
                        className='px-2 py-1 border rounded'>
                        Next
                    </button>
                    <button
                        onClick={() => setCurrentPage(totalPages)}
                        disabled={currentPage === totalPages}
                        className='px-2 py-1 border rounded'>
                        Last
                    </button>
                </div>
            )}
        </div>
    );
};

export default TableLayout;
