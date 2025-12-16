import React from 'react';
import { Screen, NavigationProps } from '../types';
import BottomNav from '../components/BottomNav';

const DashboardScreen: React.FC<NavigationProps> = ({ onNavigate }) => {
  return (
    <div className="bg-background-dark font-display text-white antialiased selection:bg-primary selection:text-white pb-24 min-h-screen">
      <header className="sticky top-0 z-30 bg-background-dark/80 backdrop-blur-md border-b border-gray-800">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div 
                className="size-10 rounded-full bg-gray-700 bg-cover bg-center border-2 border-primary" 
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCK4O6i8qdt2VRQ-k3FlbcsW9lCG_pE86wXr74IYaxyCgQ3ZPbff-Xg0Al73ZBulx4q18ZXQ6JFIqd_n72zPK_Nngqbg-qqJgHMwMjmVL-ad6VHrxdBhAgBtHFrde2WRIZzv0NUKPqxFg9jGRqqWengaHDQRm0oGOAoW7iivXRljgLhc7fLb91LBAGdJvmAuzGNwo1Pl8x_9hTCFiDTzeko6hyb3_v4nCuSRKfmersidE2VL1ihqeJNYo2YIScK1DOc00J9m_fSE17U")' }}
              ></div>
              <div className="absolute bottom-0 right-0 size-3 rounded-full bg-green-500 border-2 border-background-dark"></div>
            </div>
            <div>
              <p className="text-text-secondary text-xs font-medium">Good Morning,</p>
              <h2 className="text-white text-lg font-bold leading-tight">Baraka!</h2>
            </div>
          </div>
          <button className="relative p-2 rounded-full hover:bg-gray-800 transition-colors group">
            <span className="material-symbols-outlined text-white group-hover:text-primary transition-colors">notifications</span>
            <span className="absolute top-2 right-2 size-2 rounded-full bg-red-500"></span>
          </button>
        </div>
      </header>

      <main className="flex flex-col gap-6 px-4 pt-6">
        {/* Loan Status Card */}
        <section className="relative overflow-hidden rounded-2xl bg-card-dark shadow-lg ring-1 ring-white/5">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-primary/10 blur-3xl"></div>
          <div className="relative p-5">
            <div className="flex flex-col gap-1 mb-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-text-secondary text-sm font-medium mb-1">Total Outstanding</p>
                  <div className="flex items-center gap-3">
                    <h1 className="text-3xl font-bold tracking-tight text-white">TZS 150,000</h1>
                    <button className="text-text-secondary hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-[20px]">visibility</span>
                    </button>
                  </div>
                </div>
                <div className="relative size-16">
                  <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                    <path className="text-gray-700" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4"></path>
                    <path className="text-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="45, 100" strokeLinecap="round" strokeWidth="4"></path>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-white">45%</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-4">
              <div className="flex flex-col">
                <span className="text-xs text-text-secondary">Next Installment</span>
                <span className="text-sm font-semibold text-white">Oct 25th</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-xs text-text-secondary">Amount Due</span>
                <span className="text-sm font-semibold text-white">TZS 20,000</span>
              </div>
            </div>
          </div>
        </section>

        {/* Promo Banner */}
        <section className="flex flex-col gap-4">
          <button className="relative w-full overflow-hidden rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 p-4 shadow-lg shadow-emerald-500/25 active:scale-[0.98] transition-all group">
            <div className="absolute right-0 top-0 -mr-4 -mt-4 size-24 rounded-full bg-white/20 blur-2xl"></div>
            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm shadow-inner border border-white/10">
                  <span className="material-symbols-outlined text-[24px]">bolt</span>
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-100">Eligible for Renewal</p>
                    <span className="size-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
                  </div>
                  <h3 className="text-sm font-bold text-white">Get TZS 300,000 Instantly</h3>
                </div>
              </div>
              <div className="flex items-center gap-1 rounded-lg bg-background-dark/20 px-3 py-2 backdrop-blur-sm group-hover:bg-background-dark/30 transition-colors border border-white/10">
                <span className="text-xs font-bold text-white">1-Tap</span>
                <span className="material-symbols-outlined text-[16px] text-white">touch_app</span>
              </div>
            </div>
          </button>

          {/* Action Grid */}
          <div className="grid grid-cols-2 gap-4">
            <button 
                onClick={() => onNavigate(Screen.REPAYMENT)}
                className="flex flex-col items-center justify-center gap-2 rounded-xl bg-primary p-4 shadow-lg shadow-primary/20 active:scale-95 transition-all"
            >
              <div className="flex size-10 items-center justify-center rounded-full bg-white/20">
                <span className="material-symbols-outlined text-white">payments</span>
              </div>
              <span className="text-sm font-bold text-white">Repay Loan</span>
            </button>
            <button 
                onClick={() => onNavigate(Screen.LOAN_CALCULATOR)}
                className="flex flex-col items-center justify-center gap-2 rounded-xl bg-card-dark border border-white/5 p-4 hover:bg-gray-800 active:scale-95 transition-all"
            >
              <div className="flex size-10 items-center justify-center rounded-full bg-gray-700">
                <span className="material-symbols-outlined text-primary">add_card</span>
              </div>
              <span className="text-sm font-bold text-white">Apply New</span>
            </button>
          </div>
        </section>

        {/* Reminders */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-white text-lg font-bold">Reminders</h3>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">2</span>
          </div>
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-card-dark to-gray-900 border border-yellow-500/30 p-0 shadow-lg">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-yellow-500"></div>
            <div className="p-4 pl-5">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-yellow-500 text-xl">notifications_active</span>
                  <span className="text-sm font-bold text-white">Payment Due Soon</span>
                </div>
                <span className="rounded-md bg-yellow-500/10 px-2 py-1 text-[10px] font-bold text-yellow-500 uppercase tracking-wide">3 Days Left</span>
              </div>
              <p className="text-text-secondary text-xs mb-3">Installment #3 for Education Loan is due on <span className="text-white font-medium">Oct 25th</span>.</p>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] text-text-secondary uppercase">Amount</p>
                  <p className="text-lg font-bold text-white">TZS 20,000</p>
                </div>
                <button className="flex-1 max-w-[140px] rounded-lg bg-primary py-2 text-xs font-bold text-white shadow-lg shadow-primary/20 active:scale-95 transition-all hover:bg-blue-600">
                  Pay Now
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-white text-lg font-bold">Recent Activity</h3>
            <a className="text-primary text-sm font-medium hover:text-blue-400" href="#">View All</a>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between rounded-xl bg-card-dark p-3">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-green-500/10 text-green-500">
                  <span className="material-symbols-outlined text-[20px]">arrow_downward</span>
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Repayment Received</p>
                  <p className="text-text-secondary text-xs">Oct 10, 2:30 PM</p>
                </div>
              </div>
              <span className="text-green-500 text-sm font-bold">- TZS 15,000</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-card-dark p-3">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                  <span className="material-symbols-outlined text-[20px]">arrow_upward</span>
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Loan Disbursed</p>
                  <p className="text-text-secondary text-xs">Sep 15, 09:00 AM</p>
                </div>
              </div>
              <span className="text-white text-sm font-bold">+ TZS 270,000</span>
            </div>
          </div>
        </section>

        {/* Tips */}
        <section className="pb-6">
          <h3 className="text-white text-lg font-bold mb-3 px-1">Smart Money Tips</h3>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 snap-x">
            <div className="snap-center min-w-[260px] rounded-xl bg-card-dark overflow-hidden flex flex-col shadow-lg border border-white/5">
              <div className="h-28 w-full bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDWYY3saw-xcM6S9XTNiGCycJQSq3AYJh91iYnvZkte--E40-_kXfyiJRIQ8_g266P9fgVfcGKyUanN0goQm5FSrmWbNSd3h0eeuNtSFbzxhaSvB1JEgETjtZW2UVK4Mh78LlKTMMgoMoZJjsH1X_kT-4teSFeX34ht3j0ns9V-LzJ0l0o3agKurUrhy0xZSVoiwmoD8yocnJ8kf1PiAT_vhUh0dCCenCWIUqaLysMjMsKiDKeT41w7pBM7YJd8caR6dHx68sPghZMT")' }}>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary mb-1 block">Education</span>
                  <h4 className="text-white font-semibold text-sm mb-2">Budgeting your 'Boom' 101</h4>
                  <p className="text-text-secondary text-xs line-clamp-2">Learn how to stretch your university allowance to last the entire semester.</p>
                </div>
                <button className="mt-3 text-white text-xs font-medium flex items-center gap-1 self-start hover:text-primary transition-colors">
                  Read Article <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </button>
              </div>
            </div>
            <div className="snap-center min-w-[260px] rounded-xl bg-card-dark overflow-hidden flex flex-col shadow-lg border border-white/5">
              <div className="h-28 w-full bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuComBjpG03sKTJnp8rBIFEKAUMUNSXv_y512QKerJ95RG_E_isPTf4DynhXbEFdoa8svqfWeyU7ulxPna6M0UBl7mLS-wGInZ_lH-02EQuuUbypgoCgJwLUE9NtmFHZuBN7YF1v2-_C04RvAjrj7lgyFsyBiIsbmHuH157fW2KjaFcnUcKYJzlswGn8Uaqq5aof1ZEhqChLBvwwNRqNkhNYbtnR5ioy4YMIhR2IEdqA3IagCAkZ9zRf2_22c8SBqZXwsAlK6uismT-U")' }}>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-green-400 mb-1 block">Savings</span>
                  <h4 className="text-white font-semibold text-sm mb-2">Save on Textbooks</h4>
                  <p className="text-text-secondary text-xs line-clamp-2">Top 5 places in Dar es Salaam to buy used books or rent them for cheap.</p>
                </div>
                <button className="mt-3 text-white text-xs font-medium flex items-center gap-1 self-start hover:text-primary transition-colors">
                  Read Article <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <BottomNav currentScreen={Screen.DASHBOARD} onNavigate={onNavigate} />
    </div>
  );
};

export default DashboardScreen;