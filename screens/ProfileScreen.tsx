import React from 'react';
import { Screen, NavigationProps } from '../types';
import BottomNav from '../components/BottomNav';

const ProfileScreen: React.FC<NavigationProps> = ({ onNavigate }) => {
  return (
    <div className="bg-background-dark text-white font-display antialiased overflow-x-hidden min-h-screen pb-24">
      <div className="sticky top-0 z-50 flex items-center justify-between bg-background-dark/95 backdrop-blur-md px-4 py-3 border-b border-gray-800">
        <button 
            onClick={() => onNavigate(Screen.DASHBOARD)}
            className="flex size-10 items-center justify-center rounded-full hover:bg-gray-800 transition-colors"
        >
          <span className="material-symbols-outlined text-white text-2xl">arrow_back</span>
        </button>
        <h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Profile & Settings</h2>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="flex flex-col items-center pt-6 pb-6 px-4">
          <div className="relative group cursor-pointer">
            <div 
                className="bg-center bg-no-repeat bg-cover rounded-full h-28 w-28 ring-4 ring-card-dark shadow-xl" 
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB5u514c0VfTy0IM1QPiEmLdxUCY0gV7hywQyUh3ZkdKiSA3Xqe9S63UCwWy79fN-Mwn34HNqC1XcgY3FgB-cD9W0AsSHdjmJzjk2H6aEX4RR3Z_mfqQcoVN0wpjAqsXMYeQ_RWtuW0SNnG7DxetH9cSrdOxgGuB3l27xQY2SUvg0bxhAh0UK73MF9uQ3Y3dpG478CjLV2OsCW9z_sKnDkqNqRWnw_sTMx4cSqFilQAJJSrwZKo--hFdvfbIed3Z8wdFX8KgAxm0cqK")' }}
            ></div>
            <div className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-1.5 border-4 border-background-dark flex items-center justify-center">
              <span className="material-symbols-outlined text-sm font-bold">edit</span>
            </div>
          </div>
          <div className="mt-4 text-center">
            <h1 className="text-2xl font-bold text-white">Juma Mkwawa</h1>
            <p className="text-slate-400 text-sm mt-1">University of Dar es Salaam • ID: 2023-458</p>
            <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-900/30 text-green-400 text-xs font-medium">
              <span className="material-symbols-outlined text-sm fill-1">verified</span>
              Level 2 Verified
            </div>
          </div>
        </div>

        <div className="px-4 mb-6">
          <div className="relative overflow-hidden rounded-xl bg-card-dark p-5 shadow-sm border border-gray-800">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-primary/10 rounded-full blur-xl"></div>
            <div className="flex gap-4 items-center">
              <div className="flex-1">
                <h3 className="text-white text-base font-bold mb-1">Complete Verification</h3>
                <p className="text-slate-400 text-xs leading-relaxed mb-3">Upload your Student ID to increase your loan limit to TZS 500,000.</p>
                <button className="bg-primary hover:bg-blue-700 text-white text-xs font-semibold py-2 px-4 rounded-lg transition-colors inline-flex items-center gap-2">
                  Upload Now
                  <span className="material-symbols-outlined text-sm">upload_file</span>
                </button>
              </div>
              <div 
                className="w-20 h-20 shrink-0 rounded-lg bg-cover bg-center" 
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCTzmKxxhoJqZed5KVyi3kdQHd__xabjmfXaC7ODRd_5z50brVc8EdDX99SmXwPOFoXFMFqVT-wCHEwV_5jgt8WODozgC8ErNNU0XAdkK6uR-71s8HqRvwdn2aQj84GPEYk9ccEgVxRbdsIKxZd38gFRLSR3n_57o6qg2nYn0E2LY4c4_bhVzs3YP7VvaKu43LAD5OMK7sFNh9AUBNz54kaa1jsiLbvyxaBOxbV74SyqhVWpGRWlK_bReJUrI4z17Pm0_wnviZio5-I")' }}
              ></div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 px-4 pb-8">
          <div>
            <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-3 px-1">Account</h3>
            <div className="flex flex-col rounded-xl overflow-hidden bg-card-dark border border-gray-800 divide-y divide-gray-700/50">
              <div className="flex items-center gap-4 p-4 hover:bg-gray-800/50 cursor-pointer transition-colors group">
                <div className="flex size-10 items-center justify-center rounded-lg bg-blue-900/20 text-blue-400 shrink-0 transition-colors group-hover:bg-blue-900/30">
                  <span className="material-symbols-outlined">person</span>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">Personal Details</p>
                  <p className="text-slate-400 text-xs truncate">Email, Phone, Address</p>
                </div>
                <span className="material-symbols-outlined text-slate-400">chevron_right</span>
              </div>
              <div className="flex items-center gap-4 p-4 hover:bg-gray-800/50 cursor-pointer transition-colors group">
                <div className="flex size-10 items-center justify-center rounded-lg bg-blue-900/20 text-blue-400 shrink-0 transition-colors group-hover:bg-blue-900/30">
                  <span className="material-symbols-outlined">description</span>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">University Documents</p>
                  <p className="text-slate-400 text-xs truncate">Student ID, Admission Letter</p>
                </div>
                <span className="material-symbols-outlined text-slate-400">chevron_right</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-3 px-1">Security</h3>
            <div className="flex flex-col rounded-xl overflow-hidden bg-card-dark border border-gray-800 divide-y divide-gray-700/50">
              <div className="flex items-center gap-4 p-4">
                <div className="flex size-10 items-center justify-center rounded-lg bg-purple-900/20 text-purple-400 shrink-0">
                  <span className="material-symbols-outlined">face</span>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">Biometric Login</p>
                </div>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary transition-colors focus:outline-none">
                  <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition-transform"></span>
                </button>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-3 px-1">Support</h3>
            <div className="flex flex-col rounded-xl overflow-hidden bg-card-dark border border-gray-800 divide-y divide-gray-700/50">
              <div className="flex items-center gap-4 p-4 hover:bg-gray-800/50 cursor-pointer transition-colors group">
                <div className="flex size-10 items-center justify-center rounded-lg bg-teal-900/20 text-teal-400 shrink-0 transition-colors group-hover:bg-teal-900/30">
                  <span className="material-symbols-outlined">help</span>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">Help Center</p>
                </div>
                <span className="material-symbols-outlined text-slate-400">chevron_right</span>
              </div>
              <div 
                onClick={() => onNavigate(Screen.WELCOME)}
                className="flex items-center gap-4 p-4 hover:bg-red-900/10 cursor-pointer transition-colors group"
              >
                <div className="flex size-10 items-center justify-center rounded-lg bg-red-900/20 text-red-400 shrink-0 transition-colors group-hover:bg-red-900/30">
                  <span className="material-symbols-outlined">logout</span>
                </div>
                <div className="flex-1">
                  <p className="text-red-400 text-sm font-medium">Log Out</p>
                </div>
              </div>
            </div>
            <p className="text-center text-slate-600 text-xs mt-6 mb-2">App Version 1.0.4</p>
          </div>
        </div>
      </div>
      
      <BottomNav currentScreen={Screen.PROFILE} onNavigate={onNavigate} />
    </div>
  );
};

export default ProfileScreen;