import React, { useMemo } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { Expense, ExpenseCategory } from '../types';

interface CategoryChartProps {
    expenses: Expense[];
}

const COLORS = {
    [ExpenseCategory.Alimentacion]: '#22C55E',
    [ExpenseCategory.Transporte]: '#3B82F6',
    [ExpenseCategory.Vivienda]: '#F59E0B',
    [ExpenseCategory.Ocio]: '#8B5CF6',
    [ExpenseCategory.Salud]: '#EF4444',
    [ExpenseCategory.Otros]: '#6B7280',
};

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const data = payload[0];
        return (
            <div className="bg-surface-light p-3 rounded-lg border border-gray-600 shadow-lg">
                <div className="flex items-center gap-2">
                     <div className="w-3 h-3 rounded-full" style={{ backgroundColor: data.payload.fill }}></div>
                     <p className="font-bold text-text-primary">{data.name}</p>
                </div>
                <p className="text-sm text-text-secondary mt-1">
                    Monto: <span className="font-semibold text-text-primary">S/ {data.value.toFixed(2)} ({data.payload.percentage.toFixed(1)}%)</span>
                </p>
            </div>
        );
    }
    return null;
};

const renderLegend = (props: any) => {
    const { payload } = props;
    return (
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-4 text-xs">
            {payload.map((entry: any, index: number) => (
                <li key={`item-${index}`} className="flex items-center gap-2 text-text-secondary">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
                    <span>{entry.value}</span>
                </li>
            ))}
        </ul>
    );
};


const CategoryChart: React.FC<CategoryChartProps> = ({ expenses }) => {
    const totalExpenses = useMemo(() => expenses.reduce((sum, expense) => sum + expense.amount, 0), [expenses]);

    const data = useMemo(() => {
        if (totalExpenses === 0) return [];

        const categoryTotals: { [key in ExpenseCategory]?: number } = {};
        for (const expense of expenses) {
            categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount;
        }
        
        return Object.entries(categoryTotals)
            .map(([name, amount]) => ({ 
                name, 
                value: amount || 0,
                percentage: (amount! / totalExpenses) * 100
            }))
            .sort((a, b) => b.value - a.value);

    }, [expenses, totalExpenses]);

    if (data.length === 0) {
        return <p className="text-text-secondary text-center h-[300px] flex items-center justify-center">No hay gastos para mostrar.</p>
    }

    return (
        <div style={{ width: '100%', height: 350 }}>
            <ResponsiveContainer>
                <PieChart>
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(55, 65, 81, 0.5)' }}/>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius="60%"
                        outerRadius="80%"
                        paddingAngle={5}
                        dataKey="value"
                        nameKey="name"
                        cornerRadius={8}
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[entry.name as ExpenseCategory]} className="focus:outline-none outline-none"/>
                        ))}
                    </Pie>
                    <Legend content={renderLegend} />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default CategoryChart;