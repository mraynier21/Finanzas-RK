
import React from 'react';
import { Expense, ExpenseCategory, Income, IncomeCategory } from '../types';

interface TransactionListProps {
    expenses: Expense[];
    incomes: Income[];
}

type Transaction = (Expense & { type: 'expense' }) | (Income & { type: 'income' });

const TransactionIcon: React.FC<{ category: ExpenseCategory | IncomeCategory, type: 'expense' | 'income' }> = ({ category, type }) => {
    const iconWrapperClasses = "w-10 h-10 rounded-lg flex items-center justify-center";
    const iconClasses = "w-5 h-5 text-white";

    if (type === 'expense') {
        switch (category as ExpenseCategory) {
            case ExpenseCategory.Alimentacion: return <div className={`${iconWrapperClasses} bg-green/20`}><span className="text-xl">🍔</span></div>;
            case ExpenseCategory.Transporte: return <div className={`${iconWrapperClasses} bg-blue-500/20`}><span className="text-xl">🚌</span></div>;
            case ExpenseCategory.Vivienda: return <div className={`${iconWrapperClasses} bg-yellow-500/20`}><span className="text-xl">🏠</span></div>;
            case ExpenseCategory.Ocio: return <div className={`${iconWrapperClasses} bg-purple-500/20`}><span className="text-xl">🎬</span></div>;
            case ExpenseCategory.Salud: return <div className={`${iconWrapperClasses} bg-red/20`}><span className="text-xl">❤️</span></div>;
            default: return <div className={`${iconWrapperClasses} bg-gray-500/20`}><span className="text-xl">🛒</span></div>;
        }
    } else {
         switch (category as IncomeCategory) {
            case IncomeCategory.Salario: return <div className={`${iconWrapperClasses} bg-cyan-500/20`}><span className="text-xl">💼</span></div>;
            case IncomeCategory.Ventas: return <div className={`${iconWrapperClasses} bg-teal-500/20`}><span className="text-xl">📈</span></div>;
            case IncomeCategory.Regalos: return <div className={`${iconWrapperClasses} bg-pink-500/20`}><span className="text-xl">🎁</span></div>;
            default: return <div className={`${iconWrapperClasses} bg-indigo-500/20`}><span className="text-xl">💰</span></div>;
        }
    }
};

const TransactionList: React.FC<TransactionListProps> = ({ expenses, incomes }) => {
    const transactions: Transaction[] = [
        ...expenses.map(e => ({...e, type: 'expense' as const })),
        ...incomes.map(i => ({...i, type: 'income' as const }))
    ].sort((a, b) => b.date.getTime() - a.date.getTime());

    return (
        <div className="bg-surface p-4 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold text-text-primary mb-2 px-2">Historial de Transacciones</h2>
            <div className="space-y-1 max-h-[450px] overflow-y-auto pr-2">
                {transactions.length === 0 ? (
                    <p className="text-text-secondary text-center py-16">No hay transacciones en este período.</p>
                ) : (
                    transactions.map(tx => (
                        <div key={tx.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-surface-light transition-colors duration-200">
                            <div className="flex items-center gap-4">
                                <TransactionIcon category={tx.category} type={tx.type} />
                                <div>
                                    <p className="font-semibold text-text-primary">{tx.description}</p>
                                    <p className="text-sm text-text-secondary">{tx.category} • <span className="italic">{tx.paymentMethod}</span></p>
                                </div>
                            </div>
                            <p className={`font-bold text-lg ${tx.type === 'income' ? 'text-green' : 'text-red'}`}>
                                {tx.type === 'income' ? '+' : '-'}S/ {tx.amount.toFixed(2)}
                            </p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default TransactionList;