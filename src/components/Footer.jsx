import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-white border-t border-slate-200 mt-auto">
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
                    <p>© {new Date().getFullYear()} Final Year Project. Computer Systems Engineering.</p>
                    <p className="mt-2 md:mt-0 font-mono text-xs text-slate-400">FPGA LIMIT ORDER BOOK</p>
                </div>
            </div>
        </footer>
    );
}
