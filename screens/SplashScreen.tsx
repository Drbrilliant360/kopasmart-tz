import React, { useEffect } from 'react';
import { Screen, NavigationProps } from '../types';

const SplashScreen: React.FC<NavigationProps> = ({ onNavigate }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onNavigate(Screen.WELCOME);
    }, 2500);
    return () => clearTimeout(timer);
  }, [onNavigate]);

  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-between overflow-hidden bg-background-dark">
      {/* Abstract Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#135bec 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      
      {/* Ambient Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-[100px] pointer-events-none z-0"></div>

      <div className="flex-1"></div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-sm px-6">
        <div className="flex flex-col gap-6 items-center w-full">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-tr from-primary via-green-500 to-orange-500 rounded-2xl opacity-30 blur-lg group-hover:opacity-50 transition duration-500"></div>
            <div className="relative w-28 h-28 bg-[#1A2230] rounded-2xl shadow-xl flex items-center justify-center border border-slate-800 p-1">
              <div 
                className="w-full h-full bg-center bg-no-repeat bg-contain rounded-xl overflow-hidden" 
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC4etz31xhAlUbSHqlQG5mCCwG_aNAlBcxjr0Jqp6h6GCoL4AOIzNLV5jrG3daFUI6QVFZuMEUKwI1RSP9Q7XpscI99VYFcCp-bA7c_gGBeeVWYVQE7vEYcSR2N3JkLVc5MSaps8N9HQ3H6AhavBqY3b7vBxrSUbPu8w5Wn-J_CXeNs5nZCfwvyR2C1krydKC_NYsvuVqmEfqkUx5U-uMH7A89uRJRvczAfFfq_kAO0n7GXcNpLfHfTsuVw3pOoxjw_O0OsfM9jPYiA")' }}
              ></div>
            </div>
          </div>
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Kopasmart-TZ</h1>
            <p className="text-[#92a4c9] text-base font-normal leading-normal">Smart Loans for Smart Students</p>
          </div>
        </div>

        {/* Loader */}
        <div className="w-full max-w-[180px] mt-12">
          <div className="h-1.5 w-full rounded-full bg-[#324467] overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-primary to-green-400 animate-[width_2s_ease-in-out_infinite]" style={{ width: '45%' }}></div>
          </div>
        </div>
      </div>

      <div className="flex-1"></div>

      <div className="relative z-10 w-full p-8 text-center pb-12">
        <div className="flex flex-col items-center justify-center gap-2">
          <div className="flex items-center gap-1.5 text-green-500">
            <span className="material-symbols-outlined text-[18px]">verified_user</span>
            <span className="text-xs font-semibold uppercase tracking-wider">Secure & Trusted</span>
          </div>
          <p className="text-[#586a8a] text-xs font-medium">v1.0.2 © 2024</p>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;