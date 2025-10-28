
import React, { useState } from 'react';
import { Expense, ExpenseCategory, Income, IncomeCategory, PaymentMethod } from '../types';

interface TransactionFormProps {
    addExpense: (expense: Omit<Expense, 'id' | 'date'>) => void;
    addIncome: (income: Omit<Income, 'id' | 'date'>) => void;
}

const PlusIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
);

const TransactionForm: React.FC<TransactionFormProps> = ({ addExpense, addIncome }) => {
    const [type, setType] = useState<'expense' | 'income'>('expense');
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState<ExpenseCategory | IncomeCategory>(ExpenseCategory.Alimentacion);
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.Efectivo);
    const [errors, setErrors] = useState<{ description?: string; amount?: string }>({});

    const validate = () => {
        const newErrors: { description?: string; amount?: string } = {};
        const amountNumber = parseFloat(amount);

        if (!description.trim()) {
            newErrors.description = 'La descripción es requerida.';
        }
        if (!amount || isNaN(amountNumber) || amountNumber <= 0) {
            newErrors.amount = 'El monto debe ser mayor a cero.';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleTypeChange = (newType: 'expense' | 'income') => {
        setType(newType);
        setCategory(newType === 'expense' ? ExpenseCategory.Alimentacion : IncomeCategory.Salario);
        setErrors({});
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) {
            return;
        }

        const amountNumber = parseFloat(amount);
        if (type === 'expense') {
            addExpense({ description, amount: amountNumber, category: category as ExpenseCategory, paymentMethod });
        } else {
            addIncome({ description, amount: amountNumber, category: category as IncomeCategory, paymentMethod });
        }

        setDescription('');
        setAmount('');
        setErrors({});
        setCategory(type === 'expense' ? ExpenseCategory.Alimentacion : IncomeCategory.Salario);
        setPaymentMethod(PaymentMethod.Efectivo);
    };
    
    const categories = type === 'expense' ? Object.values(ExpenseCategory) : Object.values(IncomeCategory);
    
    const inputClass = "mt-1 block w-full bg-transparent border-0 border-b-2 border-surface-light focus:outline-none focus:ring-0 focus:border-primary py-2 px-1 text-text-primary sm:text-sm transition-colors";
    const errorInputClass = "border-red focus:border-red";

    return (
        <div className="bg-surface p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold text-text-primary mb-6">Añadir Transacción</h2>
            
            <div className="flex items-center gap-2 p-1 bg-background rounded-lg mb-6">
                <button onClick={() => handleTypeChange('expense')} className={`flex-1 py-2 text-sm font-semibold rounded-md transition-colors ${type === 'expense' ? 'bg-red text-white' : 'text-text-secondary hover:bg-surface-light'}`}>Gasto</button>
                <button onClick={() => handleTypeChange('income')} className={`flex-1 py-2 text-sm font-semibold rounded-md transition-colors ${type === 'income' ? 'bg-green text-white' : 'text-text-secondary hover:bg-surface-light'}`}>Ingreso</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-text-secondary">Descripción</label>
                    <input
                        type="text"
                        id="description"
                        value={description}
                        onChange={(e) => { setDescription(e.target.value); if(errors.description) setErrors({...errors, description: undefined}); }}
                        className={`${inputClass} ${errors.description && errorInputClass}`}
                        placeholder={type === 'expense' ? "Ej: Almuerzo" : "Ej: Salario mensual"}
                    />
                     {errors.description && <p className="text-red text-xs mt-1">{errors.description}</p>}
                </div>
                <div>
                    <label htmlFor="amount" className="block text-sm font-medium text-text-secondary">Monto (S/.)</label>
                    <input
                        type="number"
                        id="amount"
                        value={amount}
                        onChange={(e) => { setAmount(e.target.value); if(errors.amount) setErrors({...errors, amount: undefined}); }}
                        className={`${inputClass} ${errors.amount && errorInputClass}`}
                        placeholder="0.00"
                        step="0.01"
                    />
                    {errors.amount && <p className="text-red text-xs mt-1">{errors.amount}</p>}
                </div>
                <div>
                    <label htmlFor="category" className="block text-sm font-medium text-text-secondary">Categoría</label>
                    <select
                        id="category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value as ExpenseCategory | IncomeCategory)}
                        className="mt-1 block w-full bg-surface-light border-0 rounded-md shadow-sm py-2 px-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary sm:text-sm"
                    >
                        {categories.map(cat => (
                            <option key={cat} value={cat} className="bg-surface text-text-primary">{cat}</option>
                        ))}
                    </select>
                </div>
                 <div>
                    <label htmlFor="paymentMethod" className="block text-sm font-medium text-text-secondary">Método de Pago</label>
                    <select
                        id="paymentMethod"
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                        className="mt-1 block w-full bg-surface-light border-0 rounded-md shadow-sm py-2 px-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary sm:text-sm"
                    >
                        {Object.values(PaymentMethod).map(method => (
                            <option key={method} value={method} className="bg-surface text-text-primary">{method}</option>
                        ))}
                    </select>
                </div>
                <button type="submit" className={`w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background transition-transform transform active:scale-95 ${type === 'expense' ? 'bg-red hover:bg-red/90 focus:ring-red' : 'bg-green hover:bg-green/90 focus:ring-green'}`}>
                    <PlusIcon className="w-5 h-5"/>
                    Añadir {type === 'expense' ? 'Gasto' : 'Ingreso'}
                </button>
            </form>
        </div>
    );
};

export default TransactionForm;