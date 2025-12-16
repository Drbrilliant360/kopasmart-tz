import React, { useState } from 'react';
import { Screen } from './types';
import SplashScreen from './screens/SplashScreen';
import WelcomeScreen from './screens/WelcomeScreen';
import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';
import LoanCalculatorScreen from './screens/LoanCalculatorScreen';
import ProfileScreen from './screens/ProfileScreen';
import RepaymentScreen from './screens/RepaymentScreen';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.SPLASH);

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.SPLASH:
        return <SplashScreen onNavigate={setCurrentScreen} />;
      case Screen.WELCOME:
        return <WelcomeScreen onNavigate={setCurrentScreen} />;
      case Screen.LOGIN:
        return <LoginScreen onNavigate={setCurrentScreen} />;
      case Screen.DASHBOARD:
        return <DashboardScreen onNavigate={setCurrentScreen} />;
      case Screen.LOAN_CALCULATOR:
        return <LoanCalculatorScreen onNavigate={setCurrentScreen} />;
      case Screen.PROFILE:
        return <ProfileScreen onNavigate={setCurrentScreen} />;
      case Screen.REPAYMENT:
        return <RepaymentScreen onNavigate={setCurrentScreen} />;
      default:
        return <WelcomeScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <>
      {renderScreen()}
    </>
  );
};

export default App;