import { useEffect, useState } from 'react';
import { useTelegramUI } from './hooks/useTelegramUI';
import { StakingComponent } from './components/StakingComponent';
import { UserProfile } from './components/UserProfile';

export function App() {
  const { user, isReady, expand } = useTelegramUI();
  const [balance, setBalance] = useState('0');

  useEffect(() => {
    if (isReady) {
      expand();
      // Load initial data
      loadBalance();
    }
  }, [isReady, expand]);

  const loadBalance = async () => {
    // Mock balance load
    setBalance('2.5');
  };

  if (!isReady) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 to-blue-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading Mini App...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="sticky top-0 bg-slate-900/95 backdrop-blur border-b border-slate-700 z-10">
        <div className="container mx-auto px-4 py-4 max-w-md">
          <h1 className="text-xl font-bold text-white">eCode DeFi</h1>
          <p className="text-sm text-slate-400">Telegram Mini App</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 max-w-md">
        {/* User Profile Card */}
        {user && <UserProfile user={user} balance={balance} />}

        {/* Staking Component */}
        <div className="mt-6">
          <StakingComponent onDeposit={() => loadBalance()} />
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-slate-800/50 border border-slate-700 rounded-lg p-4">
          <h3 className="font-semibold text-white mb-2">How it works</h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>✓ Connect wallet from Telegram</li>
            <li>✓ Deposit tokens to earn yield</li>
            <li>✓ Receive daily rewards automatically</li>
            <li>✓ Withdraw anytime, no lockup</li>
          </ul>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 border-t border-slate-700 text-center text-sm text-slate-400">
        <p>Made by <span className="text-blue-400 font-semibold">eCode Studio</span></p>
      </footer>
    </div>
  );
}
