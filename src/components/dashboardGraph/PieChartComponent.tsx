'use client';

import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    Label,
} from 'recharts';
import { CardHeader, CardTitle } from '@/components/ui/card';
import { useMemo } from 'react';

interface OldPolicyCount {
    month: string;
    value: number;
}

interface PolicyCountData {
    currentPolicyCount: number;
    oldPolicyCount: OldPolicyCount[];
    currentTotalEarning: number;
    totalPolicyCount: number;
}

interface PieChartComponentProps {
    policyCountData: PolicyCountData | null;
}

const COLORS = [
    'hsl(var(--primary))',
    'hsl(var(--accent))',
    'hsl(var(--lightSecondary))',
    'hsl(var(--muted))',
    'hsl(var(--secondary))',
    'hsl(var(--lightSecondary))',
];

export function PieChartComponent({ policyCountData }: PieChartComponentProps) {
    // Memoize chartData so it's recalculated only when policyCountData changes
    const chartData = useMemo(() => {
        if (!policyCountData) return [];

        // Last six month abbreviations
        const now = new Date();
        const months = Array.from({ length: 6 }, (_, i) => {
            const d = new Date(now);
            d.setMonth(now.getMonth() - (5 - i));
            return d.toLocaleString('default', { month: 'short' });
        });

        return months.map((m) => {
            const match = policyCountData.oldPolicyCount.find(
                (p) => p.month.slice(0, 3) === m,
            );
            return { name: m, value: match?.value ?? 0 };
        });
    }, [policyCountData]);

    // Compute average
    const averagePerformance = useMemo(() => {
        if (!chartData.length) return 0;
        const sum = chartData.reduce((s, { value }) => s + value, 0);
        return Math.round(sum / chartData.length);
    }, [chartData]);

    // Add change % to each slice
    const dataWithChanges = useMemo(() => {
        return chartData.map((item, idx) => {
            if (idx === 0) return { ...item, change: 0 };
            const prev = chartData[idx - 1].value || 1;
            const change = Math.round(((item.value - prev) / prev) * 100);
            return { ...item, change };
        });
    }, [chartData]);

    const currentCount = policyCountData?.currentPolicyCount ?? 0;
    const totalEarnings =
        policyCountData?.currentTotalEarning.toFixed(2) ?? '0.00';

    return (
        <div className='w-full max-w-full border-lightContent rounded-lg border-[1px] h-[250px] flex p-4'>
            <div className='h-full flex-1 items-start bg-red-00 justify-start'>
                <CardHeader className='pb-2'>
                    <CardTitle>Monthly Performance</CardTitle>
                </CardHeader>
                <div className='h-[160px] w-[300px] bg-green-00 flex items-start justify-start'>
                    <ResponsiveContainer width='100%' height='100%'>
                        <PieChart>
                            <Pie
                                data={dataWithChanges}
                                cx='50%'
                                cy='100%'
                                startAngle={180}
                                endAngle={0}
                                innerRadius={60}
                                outerRadius={120}
                                cornerRadius={6}
                                paddingAngle={-4}
                                dataKey='value'>
                                {dataWithChanges.map((_, idx) => (
                                    <Cell
                                        key={idx}
                                        fill={COLORS[idx % COLORS.length]}
                                    />
                                ))}
                                <Label
                                    content={({ viewBox }) => {
                                        if (!viewBox) return null;
                                        const { cx, cy } = viewBox as {
                                            cx: number;
                                            cy: number;
                                        };
                                        return (
                                            <text
                                                x={cx}
                                                y={cy - 10}
                                                textAnchor='middle'
                                                dominantBaseline='middle'
                                                className='fill-foreground text-2xl font-bold'>
                                                {averagePerformance}%
                                            </text>
                                        );
                                    }}
                                    position='center'
                                />
                            </Pie>
                            <Tooltip
                                formatter={(
                                    value: number,
                                    name: string,
                                    props: any,
                                ) => {
                                    const { payload } = props;
                                    const month = payload?.name;
                                    return [`${value} Policies`, `${month}`];
                                }}
                                contentStyle={{
                                    backgroundColor: 'hsl(var(--background))',
                                    border: '1px solid hsl(var(--border))',
                                    borderRadius: '4px',
                                }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className='w-[150px] text-center flex flex-col justify-center'>
                <div className='font-bold text-2xl'>{currentCount}</div>
                <div className='text-lightSecondary text-xs font-medium'>
                    Policies
                </div>
                <div className='font-bold text-2xl'>${totalEarnings}</div>
                <div className='text-lightSecondary text-xs font-medium'>
                    Total Earnings
                </div>
            </div>
        </div>
    );
}
