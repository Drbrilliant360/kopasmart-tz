import React from 'react';
import { Screen } from '../types';

interface BottomNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentScreen, onNavigate }) => {
  const navItems = [
    { id: Screen.DASHBOARD, icon: 'home', label: 'Home' },
    { id: Screen.LOAN_CALCULATOR, icon: 'account_balance', label: 'Loans' },
    { id: Screen.REPAYMENT, icon: 'account_balance_wallet', label: 'Wallet' },
    { id: Screen.PROFILE, icon: 'person', label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-background-dark/95 backdrop-blur-lg border-t border-white/5 pb-6 pt-3 z-50">
      <div className="grid grid-cols-4 items-center">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center justify-center gap-1 p-2 transition-colors ${
              currentScreen === item.id ? 'text-primary' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <span className="material-symbols-outlined text-[26px]">{item.icon}</span>
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;