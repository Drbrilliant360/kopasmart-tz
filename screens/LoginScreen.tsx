import React, { useState } from 'react';
import { Screen, NavigationProps } from '../types';

const LoginScreen: React.FC<NavigationProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const logoUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuC4etz31xhAlUbSHqlQG5mCCwG_aNAlBcxjr0Jqp6h6GCoL4AOIzNLV5jrG3daFUI6QVFZuMEUKwI1RSP9Q7XpscI99VYFcCp-bA7c_gGBeeVWYVQE7vEYcSR2N3JkLVc5MSaps8N9HQ3H6AhavBqY3b7vBxrSUbPu8w5Wn-J_CXeNs5nZCfwvyR2C1krydKC_NYsvuVqmEfqkUx5U-uMH7A89uRJRvczAfFfq_kAO0n7GXcNpLfHfTsuVw3pOoxjw_O0OsfM9jPYiA";

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate(Screen.DASHBOARD);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden font-display bg-background-dark text-white transition-colors duration-200">
      <div className="flex items-center px-4 py-4 justify-between sticky top-0 z-10 bg-background-dark">
        <button 
          onClick={() => onNavigate(Screen.WELCOME)}
          className="flex size-10 items-center justify-center rounded-full text-white hover:bg-gray-800 transition-colors"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>arrow_back</span>
        </button>
        <h2 className="text-white text-lg font-semibold leading-tight tracking-tight flex-1 text-center pr-10">Log In</h2>
      </div>

      <div className="flex-1 flex flex-col px-6 pt-4 pb-8">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-6 h-20 w-20 flex items-center justify-center rounded-2xl bg-primary/10 p-2 border border-primary/20 shadow-lg shadow-primary/5">
            <img src={logoUrl} alt="Kopasmart Logo" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-white text-3xl font-bold leading-tight mb-2">Welcome Back</h1>
          <p className="text-gray-400 text-base font-normal leading-normal">
            Securely access your student loans and manage your finances.
          </p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-5 max-w-md mx-auto w-full">
          <div className="flex flex-col gap-2">
            <label className="text-white text-sm font-medium leading-normal">Email or Phone Number</label>
            <div className="relative">
              <input 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex w-full rounded-lg border border-gray-700 bg-[#1C2333] h-14 px-4 text-base text-white placeholder:text-gray-400 focus:border-primary focus:ring-1 focus:ring-primary transition-colors outline-none" 
                placeholder="Enter your email or phone" 
                type="text" 
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none flex items-center">
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>mail</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-white text-sm font-medium leading-normal">Password</label>
            <div className="relative">
              <input 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="flex w-full rounded-lg border border-gray-700 bg-[#1C2333] h-14 px-4 pr-12 text-base text-white placeholder:text-gray-400 focus:border-primary focus:ring-1 focus:ring-primary transition-colors outline-none" 
                placeholder="Enter your password" 
                type="password" 
              />
              <button className="absolute right-0 top-0 h-full w-12 flex items-center justify-center text-gray-400 hover:text-primary transition-colors" type="button">
                <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>visibility_off</span>
              </button>
            </div>
            <div className="flex justify-end">
              <button type="button" className="text-primary text-sm font-medium hover:underline">Forgot Password?</button>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-4">
            <button 
              type="submit"
              className="flex w-full items-center justify-center rounded-lg bg-primary h-14 px-4 text-white text-base font-semibold shadow-md hover:bg-blue-600 transition-colors"
            >
              Log In
            </button>
            
            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-gray-700"></div>
              <span className="flex-shrink-0 mx-4 text-gray-400 text-sm">Or login with</span>
              <div className="flex-grow border-t border-gray-700"></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 rounded-lg border border-gray-700 bg-[#1C2333] h-14 px-4 text-white hover:bg-gray-800 transition-colors" type="button">
                <span className="material-symbols-outlined text-primary" style={{ fontSize: '24px' }}>fingerprint</span>
                <span className="font-medium">Touch ID</span>
              </button>
              <button className="flex items-center justify-center gap-2 rounded-lg border border-gray-700 bg-[#1C2333] h-14 px-4 text-white hover:bg-gray-800 transition-colors" type="button">
                <span className="material-symbols-outlined text-primary" style={{ fontSize: '24px' }}>face</span>
                <span className="font-medium">Face ID</span>
              </button>
            </div>
          </div>
        </form>
        
        <div className="flex-1"></div>
        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            Don't have an account? 
            <button className="text-primary font-semibold hover:underline ml-1">Sign up</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;