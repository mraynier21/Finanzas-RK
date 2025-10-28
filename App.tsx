
import React, { useState } from 'react';
import FinanceTracker from './components/ExpenseTracker';
import Header from './components/Header';
import { Expense, ExpenseCategory, Income, IncomeCategory, PaymentMethod } from './types';

const App: React.FC = () => {
    // Start with empty arrays for a new user experience
    const [expenses, setExpenses] = useState<Expense[]>([]);

    const [incomes, setIncomes] = useState<Income[]>([]);

    const addExpense = (expense: Omit<Expense, 'id' | 'date'>) => {
        const newExpense: Expense = {
            ...expense,
            id: `exp-${new Date().getTime()}`,
            date: new Date(),
        };
        setExpenses(prevExpenses => [newExpense, ...prevExpenses]);
    };
    
    const addIncome = (income: Omit<Income, 'id' | 'date'>) => {
        const newIncome: Income = {
            ...income,
            id: `inc-${new Date().getTime()}`,
            date: new Date(),
        };
        setIncomes(prevIncomes => [newIncome, ...prevIncomes]);
    };

    return (
        <div className="min-h-screen bg-background font-sans text-text-primary">
            <Header />
            <main className="p-4 sm:p-6 lg:p-8">
                <div className="max-w-7xl mx-auto">
                    <FinanceTracker expenses={expenses} incomes={incomes} addExpense={addExpense} addIncome={addIncome} />
                </div>
            </main>
        </div>
    );
};

export default App;
