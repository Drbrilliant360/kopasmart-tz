import React from 'react';
import { Screen, NavigationProps } from '../types';

const WelcomeScreen: React.FC<NavigationProps> = ({ onNavigate }) => {
  const logoUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuC4etz31xhAlUbSHqlQG5mCCwG_aNAlBcxjr0Jqp6h6GCoL4AOIzNLV5jrG3daFUI6QVFZuMEUKwI1RSP9Q7XpscI99VYFcCp-bA7c_gGBeeVWYVQE7vEYcSR2N3JkLVc5MSaps8N9HQ3H6AhavBqY3b7vBxrSUbPu8w5Wn-J_CXeNs5nZCfwvyR2C1krydKC_NYsvuVqmEfqkUx5U-uMH7A89uRJRvczAfFfq_kAO0n7GXcNpLfHfTsuVw3pOoxjw_O0OsfM9jPYiA";

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col justify-between overflow-x-hidden bg-background-dark text-white">
      <div className="flex items-center justify-center p-4 pt-8 pb-2 bg-transparent w-full z-10">
        <div className="flex items-center gap-3">
          <img src={logoUrl} alt="Kopasmart Logo" className="h-8 w-8 object-contain" />
          <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">Kopasmart-TZ</h2>
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center w-full px-6 gap-6 my-auto">
        <div className="w-full flex justify-center">
          <div className="relative w-full max-w-[300px] aspect-square">
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-2xl transform scale-90"></div>
            <div 
              className="relative w-full h-full bg-center bg-contain bg-no-repeat z-10" 
              style={{ backgroundImage: `url("${logoUrl}")` }}
            ></div>
          </div>
        </div>

        <div className="flex w-full flex-row items-center justify-center gap-2 py-2">
          <div className="h-2 w-6 rounded-full bg-primary"></div>
          <div className="h-2 w-2 rounded-full bg-[#324467]"></div>
          <div className="h-2 w-2 rounded-full bg-[#324467]"></div>
        </div>

        <div className="flex flex-col gap-3 text-center max-w-sm">
          <h1 className="text-white tracking-tight text-[32px] font-bold leading-tight">
            Fund Your Future Fast
          </h1>
          <p className="text-slate-300 text-base font-normal leading-relaxed">
            Get quick, accessible loans tailored for Tanzanian university students. 100% digital, 0% hassle.
          </p>
        </div>
      </div>

      <div className="w-full p-6 pb-10 flex flex-col gap-4 bg-transparent z-10">
        <button 
          onClick={() => onNavigate(Screen.LOGIN)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary h-14 text-white text-base font-bold shadow-lg shadow-primary/25 active:scale-[0.98] transition-all duration-200"
        >
          <span>Start Your Application</span>
          <span className="material-symbols-outlined text-xl">arrow_forward</span>
        </button>
        <button 
          onClick={() => onNavigate(Screen.LOGIN)}
          className="text-slate-400 text-sm font-medium hover:text-primary transition-colors py-2"
        >
          Already have an account? <span className="text-primary font-semibold">Log in</span>
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;