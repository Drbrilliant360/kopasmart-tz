export enum Screen {
  SPLASH = 'SPLASH',
  WELCOME = 'WELCOME',
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  LOAN_CALCULATOR = 'LOAN_CALCULATOR',
  PROFILE = 'PROFILE',
  REPAYMENT = 'REPAYMENT'
}

export interface NavigationProps {
  onNavigate: (screen: Screen) => void;
}

export interface Transaction {
  id: number;
  title: string;
  date: string;
  amount: string;
  type: 'incoming' | 'outgoing';
  status: 'success' | 'pending' | 'failed';
}