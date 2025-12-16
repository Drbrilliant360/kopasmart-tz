import React from 'react';
import { Screen, NavigationProps } from '../types';
import BottomNav from '../components/BottomNav';

const RepaymentScreen: React.FC<NavigationProps> = ({ onNavigate }) => {
  const totalLoan = 500000;
  const amountPaid = 350000;
  const outstanding = totalLoan - amountPaid;
  const progressPercentage = (amountPaid / totalLoan) * 100;
  
  const history = [
    { id: 1, title: 'M-Pesa Payment', date: 'Oct 10, 2024, 2:30 PM', amount: 15000, status: 'Success' },
    { id: 2, title: 'Tigo Pesa Payment', date: 'Sep 25, 2024, 4:15 PM', amount: 20000, status: 'Success' },
    { id: 3, title: 'Bank Transfer', date: 'Sep 10, 2024, 9:00 AM', amount: 50000, status: 'Success' },
    { id: 4, title: 'M-Pesa Payment', date: 'Aug 25, 2024, 11:45 AM', amount: 20000, status: 'Success' },
  ];

  const paymentMethods = [
    { id: 'mpesa', name: 'M-Pesa', number: '075***458', color: 'bg-[#e60000]', icon: 'phonelink_ring', selected: true },
    { id: 'tigo', name: 'Tigo Pesa', number: '065***902', color: 'bg-[#00377e]', icon: 'phonelink_ring', selected: false },
    { id: 'crdb', name: 'CRDB Bank', number: '**** 8889', color: 'bg-[#008d36]', icon: 'account_balance', selected: false },
  ];

  return (
    <div className="bg-background-dark font-display text-white antialiased min-h-screen flex flex-col pb-24">
      {/* Header */}
      <div className="flex items-center px-4 py-4 justify-between sticky top-0 z-20 bg-background-dark/95 backdrop-blur-md border-b border-gray-800">
        <button 
          onClick={() => onNavigate(Screen.DASHBOARD)} 
          className="text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-800 transition-colors"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>arrow_back</span>
        </button>
        <h2 className="text-white text-lg font-bold leading-tight tracking-tight">Repayment Wallet</h2>
        <button className="text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-800 transition-colors">
           <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>more_vert</span>
        </button>
      </div>

      <div className="flex-1 px-4 pt-6 overflow-y-auto no-scrollbar">
        
        {/* Next Due Date Display */}
        <div className="flex flex-col items-center mb-6 text-center">
            <span className="text-text-secondary text-xs font-bold uppercase tracking-wider mb-2">Next Payment Due</span>
            <div className="flex flex-col items-center justify-center">
                <h1 className="text-3xl font-bold text-white tracking-tight">Oct 25, 2024</h1>
                <div className="flex items-center gap-2 mt-1">
                    <span className="text-xl font-medium text-slate-400">11:59 PM</span>
                    <div className="flex items-center gap-1 bg-red-500/10 px-2 py-0.5 rounded text-red-400 border border-red-500/20">
                        <span className="material-symbols-outlined text-[14px]">warning</span>
                        <span className="text-[10px] font-bold uppercase">3 Days Left</span>
                    </div>
                </div>
            </div>
        </div>

        {/* Main Card */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#135bec] to-[#0a3a9c] p-6 shadow-xl shadow-primary/20 mb-6">
            <div className="absolute top-0 right-0 -mr-10 -mt-10 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl"></div>
            
            <div className="relative z-10">
              <p className="text-blue-100 text-sm font-medium mb-1 opacity-90">Total Outstanding Balance</p>
              <h1 className="text-4xl font-bold text-white mb-8 tracking-tight">TZS {outstanding.toLocaleString()}</h1>
              
              <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-end text-sm">
                      <span className="text-blue-100 font-medium">Repayment Progress</span>
                      <span className="font-bold text-white bg-white/20 px-2 py-0.5 rounded text-xs">{Math.round(progressPercentage)}% Complete</span>
                  </div>
                  <div className="w-full bg-black/20 rounded-full h-2.5 overflow-hidden backdrop-blur-sm border border-white/5">
                      <div className="h-full bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]" style={{ width: `${progressPercentage}%` }}></div>
                  </div>
                  <div className="flex justify-between items-center text-xs text-blue-100/80 mt-1 font-medium">
                       <span>Paid: TZS {amountPaid.toLocaleString()}</span>
                       <span>Total Loan: TZS {totalLoan.toLocaleString()}</span>
                  </div>
              </div>
            </div>
        </div>

        {/* Next Due Section */}
        <div className="mb-6">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-3 px-1">Upcoming Payment</h3>
            <div className="bg-card-dark rounded-xl p-5 border border-gray-800 flex flex-col gap-4 shadow-md">
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                         <div className="size-10 rounded-full bg-orange-500/10 text-orange-500 flex items-center justify-center border border-orange-500/20">
                            <span className="material-symbols-outlined text-[20px]">calendar_clock</span>
                         </div>
                         <div>
                            <p className="text-white font-bold text-base">Installment #4</p>
                            <p className="text-red-400 text-xs font-medium mt-0.5">Due in 5 days</p>
                         </div>
                    </div>
                    <div className="text-right">
                        <p className="text-text-secondary text-xs uppercase tracking-wide">Amount Due</p>
                        <p className="text-white font-bold text-lg">TZS 20,000</p>
                    </div>
                </div>
                
                <div className="h-px w-full bg-gray-800"></div>

                <div className="flex gap-3">
                    <button className="flex-1 bg-card-dark border border-gray-700 hover:bg-gray-800 text-white text-sm font-semibold py-3 rounded-lg transition-colors">
                        Remind Me
                    </button>
                    <button className="flex-[2] bg-primary hover:bg-blue-600 text-white text-sm font-bold py-3 rounded-lg shadow-lg shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                        Pay Now
                        <span className="material-symbols-outlined text-[18px]">payments</span>
                    </button>
                </div>
            </div>
        </div>

        {/* Payment Methods Section */}
        <div className="mb-6">
            <div className="flex items-center justify-between mb-3 px-1">
                <h3 className="text-white text-sm font-bold uppercase tracking-wider">Payment Methods</h3>
                <button className="text-primary text-xs font-bold hover:text-blue-400 flex items-center gap-1 transition-colors">
                    <span className="material-symbols-outlined text-[16px]">add_circle</span>
                    Add New
                </button>
            </div>
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 snap-x">
                {paymentMethods.map((method) => (
                    <button 
                        key={method.id} 
                        className={`snap-start min-w-[150px] p-3 rounded-xl border relative overflow-hidden group transition-all duration-200 ${
                            method.selected 
                                ? 'bg-primary/10 border-primary ring-1 ring-primary/50' 
                                : 'bg-card-dark border-gray-800 hover:border-gray-600'
                        }`}
                    >
                        {method.selected && (
                            <div className="absolute top-2 right-2 size-4 rounded-full bg-primary flex items-center justify-center">
                                <span className="material-symbols-outlined text-[10px] text-white">check</span>
                            </div>
                        )}
                        <div className="flex flex-col gap-3 items-start">
                            <div className={`size-9 rounded-lg ${method.color} flex items-center justify-center text-white shadow-lg`}>
                                <span className="material-symbols-outlined text-[18px]">{method.icon}</span>
                            </div>
                            <div className="text-left z-10">
                                <p className="text-white text-xs font-bold mb-0.5">{method.name}</p>
                                <p className="text-text-secondary text-[10px] font-medium tracking-wide">{method.number}</p>
                            </div>
                        </div>
                    </button>
                ))}
                <button className="snap-start min-w-[60px] flex items-center justify-center rounded-xl border border-dashed border-gray-700 hover:border-primary hover:bg-primary/5 transition-all group">
                     <span className="material-symbols-outlined text-gray-500 group-hover:text-primary transition-colors">add</span>
                </button>
            </div>
        </div>

        {/* Details Grid */}
         <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-card-dark p-4 rounded-xl border border-gray-800 shadow-sm relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                    <span className="material-symbols-outlined text-[40px] text-white">date_range</span>
                 </div>
                <p className="text-text-secondary text-xs font-medium mb-1">Loan Duration</p>
                <p className="text-white font-bold text-lg">12 Months</p>
                <p className="text-green-500 text-[10px] mt-1 font-medium">On Track</p>
            </div>
             <div className="bg-card-dark p-4 rounded-xl border border-gray-800 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                    <span className="material-symbols-outlined text-[40px] text-white">percent</span>
                 </div>
                <p className="text-text-secondary text-xs font-medium mb-1">Interest Rate</p>
                <p className="text-white font-bold text-lg">10% p.a</p>
                <p className="text-text-secondary text-[10px] mt-1">Fixed Rate</p>
            </div>
         </div>

        {/* Transaction History */}
        <div>
             <div className="flex items-center justify-between mb-3 px-1">
                <h3 className="text-white text-sm font-bold uppercase tracking-wider">Transaction History</h3>
                <button className="text-primary text-xs font-bold hover:text-blue-400">See All</button>
             </div>
             
             <div className="flex flex-col gap-3 pb-4">
                {history.map((item) => (
                    <div key={item.id} className="flex items-center justify-between rounded-xl bg-card-dark p-3 border border-gray-800 hover:bg-gray-800/50 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3">
                            <div className="flex size-10 items-center justify-center rounded-full bg-green-500/10 text-green-500 border border-green-500/20 group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-[20px]">check</span>
                            </div>
                            <div>
                                <p className="text-white text-sm font-bold">{item.title}</p>
                                <p className="text-text-secondary text-[11px] mt-0.5">{item.date}</p>
                            </div>
                        </div>
                        <div className="text-right">
                             <span className="text-white text-sm font-bold block">- TZS {item.amount.toLocaleString()}</span>
                             <span className="text-green-500 text-[10px] font-medium uppercase">{item.status}</span>
                        </div>
                    </div>
                ))}
             </div>
        </div>

      </div>

      <BottomNav currentScreen={Screen.REPAYMENT} onNavigate={onNavigate} />
    </div>
  );
};

export default RepaymentScreen;