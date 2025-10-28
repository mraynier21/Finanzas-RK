import React from 'react';

const WalletIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 3a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 12m15 0a2.25 2.25 0 0 1 2.25 2.25m0 0a2.25 2.25 0 0 1-2.25 2.25m-15 0a2.25 2.25 0 0 1-2.25-2.25m0 0A2.25 2.25 0 0 1 5.25 12M3 12m0 0a2.25 2.25 0 0 0 2.25 2.25" />
    </svg>
);

const Header: React.FC = () => {
    return (
        <header className="bg-background border-b border-surface sticky top-0 z-10">
            <div className="max-w-7xl mx-auto flex items-center p-4 sm:p-6">
                <div className="flex items-center gap-3">
                    <WalletIcon className="w-8 h-8 text-primary"/>
                    <h1 className="text-xl md:text-2xl font-bold text-text-primary tracking-tight">Finanzas Pro</h1>
                </div>
            </div>
        </header>
    );
};

export default Header;