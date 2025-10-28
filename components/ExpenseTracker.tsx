import React, { useState, useMemo } from 'react';
import { Expense, Income } from '../types';
import TransactionForm from './ExpenseForm';
import TransactionList from './ExpenseList';
import CategoryChart from './CategoryChart';

interface FinanceTrackerProps {
    expenses: Expense[];
    incomes: Income[];
    addExpense: (expense: Omit<Expense, 'id' | 'date'>) => void;
    addIncome: (income: Omit<Income, 'id' | 'date'>) => void;
}

type PeriodType = 'daily' | 'weekly' | 'monthly';

const ChevronLeftIcon: React.FC<{className?: string}> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" /></svg>;
const ChevronRightIcon: React.FC<{className?: string}> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}><path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" /></svg>;
const ArrowUpIcon: React.FC<{className?: string}> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M12 19.5v-15m0 0-6.75 6.75M12 4.5l6.75 6.75" /></svg>;
const ArrowDownIcon: React.FC<{className?: string}> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m0 0 6.75-6.75M12 19.5l-6.75-6.75" /></svg>;
const ScaleIcon: React.FC<{className?: string}> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0 0 12 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52v16.5m-1.5-16.5v16.5m-1.5-16.5v16.5m-1.5-16.5v16.5m-1.5-16.5v16.5m-1.5-16.5v16.5m-9-16.5v16.5m-1.5-16.5v16.5m-1.5-16.5v16.5m-1.5-16.5v16.5m-1.5-16.5v16.5m-1.5-16.5v16.5" /></svg>;

const FinanceTracker: React.FC<FinanceTrackerProps> = ({ expenses, incomes, addExpense, addIncome }) => {
    const [periodType, setPeriodType] = useState<PeriodType>('weekly');
    const [currentDate, setCurrentDate] = useState(new Date());

    const periodTypeLabels: Record<PeriodType, string> = {
        daily: 'Día',
        weekly: 'Semana',
        monthly: 'Mensual'
    };

    const { periodStart, periodEnd, periodLabel } = useMemo(() => {
        const getStartOfDay = (date: Date) => { const d = new Date(date); d.setHours(0, 0, 0, 0); return d; };
        const getEndOfDay = (date: Date) => { const d = new Date(date); d.setHours(23, 59, 59, 999); return d; };
        const getStartOfWeek = (date: Date) => { const d = new Date(date); const day = d.getDay(); const diff = d.getDate() - day + (day === 0 ? -6 : 1); d.setDate(diff); return getStartOfDay(d); };
        const getEndOfWeek = (date: Date) => { const startOfWeek = getStartOfWeek(date); const d = new Date(startOfWeek); d.setDate(startOfWeek.getDate() + 6); return getEndOfDay(d); };
        const getStartOfMonth = (date: Date) => getStartOfDay(new Date(date.getFullYear(), date.getMonth(), 1));
        const getEndOfMonth = (date: Date) => getEndOfDay(new Date(date.getFullYear(), date.getMonth() + 1, 0));
        const formatDate = (date: Date, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('es-PE', options).format(date);

        if (periodType === 'daily') {
            const start = getStartOfDay(currentDate);
            const end = getEndOfDay(currentDate);
            const formattedDate = formatDate(start, { day: 'numeric', month: 'long', year: 'numeric' });
            return { periodStart: start, periodEnd: end, periodLabel: formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1) };
        } else if (periodType === 'weekly') {
            const start = getStartOfWeek(currentDate);
            const end = getEndOfWeek(currentDate);
            return { periodStart: start, periodEnd: end, periodLabel: `Semana: ${formatDate(start, { day: 'numeric', month: 'short' })} - ${formatDate(end, { day: 'numeric', month: 'short', year: 'numeric' })}` };
        } else {
            const start = getStartOfMonth(currentDate);
            const end = getEndOfMonth(currentDate);
            const monthYear = formatDate(currentDate, { month: 'long', year: 'numeric' });
            return { periodStart: start, periodEnd: end, periodLabel: monthYear.charAt(0).toUpperCase() + monthYear.slice(1) };
        }
    }, [currentDate, periodType]);

    const filteredExpenses = useMemo(() => expenses.filter(e => e.date >= periodStart && e.date <= periodEnd), [expenses, periodStart, periodEnd]);
    const filteredIncomes = useMemo(() => incomes.filter(i => i.date >= periodStart && i.date <= periodEnd), [incomes, periodStart, periodEnd]);

    const totalExpenses = useMemo(() => filteredExpenses.reduce((sum, e) => sum + e.amount, 0), [filteredExpenses]);
    const totalIncomes = useMemo(() => filteredIncomes.reduce((sum, i) => sum + i.amount, 0), [filteredIncomes]);
    const balance = totalIncomes - totalExpenses;

    const handlePrev = () => {
        const newDate = new Date(currentDate);
        if (periodType === 'daily') newDate.setDate(newDate.getDate() - 1);
        else if (periodType === 'weekly') newDate.setDate(newDate.getDate() - 7);
        else newDate.setMonth(newDate.getMonth() - 1);
        setCurrentDate(newDate);
    };

    const handleNext = () => {
        const newDate = new Date(currentDate);
        if (periodType === 'daily') newDate.setDate(newDate.getDate() + 1);
        else if (periodType === 'weekly') newDate.setDate(newDate.getDate() + 7);
        else newDate.setMonth(newDate.getMonth() + 1);
        setCurrentDate(newDate);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3 space-y-6">
                <div className="bg-surface p-2 rounded-xl shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-1 p-1 bg-background rounded-lg w-full sm:w-auto">
                        {(['daily', 'weekly', 'monthly'] as PeriodType[]).map(p => (
                            <button key={p} onClick={() => setPeriodType(p)} className={`flex-1 px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${periodType === p ? 'bg-primary text-white' : 'text-text-secondary hover:bg-surface-light'}`}>
                                {periodTypeLabels[p]}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-4 w-full sm:w-auto">
                        <button onClick={handlePrev} className="p-2 rounded-full hover:bg-surface-light transition-colors text-text-secondary"><ChevronLeftIcon /></button>
                        <h2 className="text-md sm:text-lg font-semibold text-text-primary text-center w-52 sm:w-auto flex-shrink-0">{periodLabel}</h2>
                        <button onClick={handleNext} className="p-2 rounded-full hover:bg-surface-light transition-colors text-text-secondary"><ChevronRightIcon /></button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-surface p-6 rounded-xl shadow-lg flex items-center gap-4">
                        <div className="p-3 bg-green/10 rounded-full"><ArrowUpIcon className="w-6 h-6 text-green"/></div>
                        <div>
                            <h3 className="text-md font-semibold text-text-secondary mb-1">Ingresos</h3>
                            <p className="text-2xl font-bold text-text-primary">S/ {totalIncomes.toFixed(2)}</p>
                        </div>
                    </div>
                    <div className="bg-surface p-6 rounded-xl shadow-lg flex items-center gap-4">
                        <div className="p-3 bg-red/10 rounded-full"><ArrowDownIcon className="w-6 h-6 text-red"/></div>
                        <div>
                            <h3 className="text-md font-semibold text-text-secondary mb-1">Gastos</h3>
                            <p className="text-2xl font-bold text-text-primary">S/ {totalExpenses.toFixed(2)}</p>
                        </div>
                    </div>
                     <div className="bg-surface p-6 rounded-xl shadow-lg flex items-center gap-4">
                        <div className="p-3 bg-primary/10 rounded-full"><ScaleIcon className="w-6 h-6 text-primary"/></div>
                        <div>
                            <h3 className="text-md font-semibold text-text-secondary mb-1">Balance</h3>
                            <p className={`text-2xl font-bold ${balance >= 0 ? 'text-text-primary' : 'text-red'}`}>S/ {balance.toFixed(2)}</p>
                        </div>
                    </div>
                </div>
                
                <TransactionList expenses={filteredExpenses} incomes={filteredIncomes} />
            </div>
            <div className="lg:col-span-2 space-y-6">
                <TransactionForm addExpense={addExpense} addIncome={addIncome} />
                <div className="bg-surface p-6 rounded-xl shadow-lg">
                     <h2 className="text-xl font-bold text-text-primary mb-4">Gastos por Categoría</h2>
                     <CategoryChart expenses={filteredExpenses} />
                </div>
            </div>
        </div>
    );
};

export default FinanceTracker;