// components/AgentTableSkeleton.tsx
'use client';

import React from 'react';
import { Skeleton, Space } from 'antd';

const AgentTableSkeleton: React.FC = () => {
    // Assume 6 columns and 5 placeholder rows
    const rows = Array.from({ length: 5 });
    return (
        <div className='overflow-x-auto  p-6 rounded-2xl'>
            <div className='flex items-center justify-between mb-4'>
                <Skeleton.Avatar active size='large' shape='square' />
                <Skeleton.Button active size='small' />
            </div>

            <div className='w-full'>
                {/* Table header skeleton */}
                <div className='grid grid-cols-6 gap-4 mb-2'>
                    {Array.from({ length: 16 }).map((_, i) => (
                        <Skeleton.Input
                            key={i}
                            style={{ width: '100%', height: 20 }}
                            active
                        />
                    ))}
                </div>

                {/* Table body skeleton */}
                {rows.map((_, rowIndex) => (
                    <div key={rowIndex} className='grid grid-cols-6 gap-4 mb-2'>
                        {Array.from({ length: 16 }).map((__, colIndex) => (
                            <Skeleton.Input
                                key={colIndex}
                                style={{ width: '100%', height: 16 }}
                                active
                            />
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AgentTableSkeleton;
