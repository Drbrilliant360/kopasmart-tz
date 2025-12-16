import React, { useState } from 'react';
import { Screen, NavigationProps } from '../types';
import BottomNav from '../components/BottomNav';

const LoanCalculatorScreen: React.FC<NavigationProps> = ({ onNavigate }) => {
  const [amount, setAmount] = useState(500000);
  const [duration, setDuration] = useState(3);

  const interestRate = 0.10; // 10%
  const processingFee = 5000;
  const totalRepayment = amount + (amount * interestRate) + processingFee;
  const monthlyInstallment = totalRepayment / duration;

  return (
    <div className="bg-background-dark font-display text-white antialiased min-h-screen flex flex-col pb-24">
      <div className="flex items-center px-4 py-4 justify-between sticky top-0 z-20 bg-background-dark/95 backdrop-blur-sm">
        <button onClick={() => onNavigate(Screen.DASHBOARD)} className="text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>arrow_back</span>
        </button>
        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">Loan Calculator</h2>
        <button className="text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>help</span>
        </button>
      </div>

      <div className="flex-1 flex flex-col px-6 pt-2">
        <div className="flex flex-col items-center">
          <h2 className="text-gray-400 tracking-wide text-sm font-medium uppercase mb-2">How much do you need?</h2>
          <div className="flex items-baseline gap-1">
            <span className="text-white text-[40px] font-bold leading-tight tracking-tight">TZS {amount.toLocaleString()}</span>
          </div>
        </div>

        <div className="mt-10 mb-2 relative">
          <input 
            className="relative z-10 w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary" 
            type="range" 
            min="50000" 
            max="2000000" 
            step="10000" 
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
          <div className="flex justify-between items-center mt-3">
            <p className="text-gray-400 text-xs font-medium">TZS 50k</p>
            <p className="text-gray-400 text-xs font-medium">TZS 2M</p>
          </div>
        </div>

        <div className="h-px bg-gray-800 w-full my-8"></div>

        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-end">
            <label className="text-gray-400 text-sm font-medium uppercase tracking-wide">Repayment Period</label>
            <span className="text-primary text-xs font-semibold bg-primary/10 px-2 py-1 rounded">Monthly</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[3, 6, 12].map((m) => (
              <button 
                key={m}
                onClick={() => setDuration(m)}
                className={`group flex flex-col items-center justify-center p-3 rounded-xl border transition-all active:scale-95 ${
                  duration === m 
                    ? 'bg-primary text-white border-primary shadow-lg shadow-primary/25' 
                    : 'bg-card-dark text-gray-300 border-gray-700 hover:border-primary/50'
                }`}
              >
                <span className="text-lg font-bold">{m}</span>
                <span className={`text-xs ${duration === m ? 'opacity-90' : 'opacity-70'}`}>Months</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 bg-card-dark rounded-2xl p-6 border border-gray-700/50 shadow-sm relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
          <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
          
          <div className="relative z-10">
            <p className="text-gray-400 text-sm font-medium mb-1">Your Monthly Installment</p>
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-3xl font-bold text-white">TZS {Math.ceil(monthlyInstallment).toLocaleString()}</span>
              <span className="text-xs text-gray-400 font-medium">/ month</span>
            </div>

            <div className="space-y-3 pt-4 border-t border-gray-700">
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-1 text-gray-400">
                  <span>Interest Rate</span>
                  <span className="material-symbols-outlined text-[14px] cursor-help">info</span>
                </div>
                <span className="text-gray-200 font-medium">10%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-1 text-gray-400">
                  <span>Processing Fee</span>
                </div>
                <span className="text-gray-200 font-medium">TZS {processingFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-sm mt-2 pt-2 bg-slate-50/5 -mx-6 px-6 py-2">
                <span className="text-white font-semibold">Total Repayment</span>
                <span className="text-primary font-bold">TZS {totalRepayment.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
            <button className="relative w-full group overflow-hidden bg-primary hover:bg-blue-600 text-white font-bold py-4 rounded-xl shadow-xl shadow-primary/20 transition-all active:scale-[0.98]">
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
            <div className="flex items-center justify-center gap-2">
                <span>Proceed to Application</span>
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </div>
            </button>
            <p className="text-center text-[10px] text-gray-400 mt-3">Rates are estimated based on student profile verification.</p>
        </div>
      </div>
      
      <BottomNav currentScreen={Screen.LOAN_CALCULATOR} onNavigate={onNavigate} />
    </div>
  );
};

export default LoanCalculatorScreen;