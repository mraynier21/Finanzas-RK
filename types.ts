
export enum PaymentMethod {
  Yape = 'Yape',
  Plin = 'Plin',
  BCP = 'Transferencia BCP',
  Interbank = 'Transferencia Interbank',
  Debito = 'Tarjeta Débito',
  Efectivo = 'Efectivo',
}

export enum ExpenseCategory {
  Alimentacion = 'Alimentación',
  Transporte = 'Transporte',
  Vivienda = 'Vivienda',
  Ocio = 'Ocio',
  Salud = 'Salud',
  Otros = 'Otros',
}

export enum IncomeCategory {
  Salario = 'Salario',
  Ventas = 'Ventas',
  Regalos = 'Regalos',
  Otros = 'Otros Ingresos',
}

interface BaseTransaction {
  id: string;
  description: string;
  amount: number;
  date: Date;
  paymentMethod: PaymentMethod;
}

export interface Expense extends BaseTransaction {
  category: ExpenseCategory;
}

export interface Income extends BaseTransaction {
  category: IncomeCategory;
}