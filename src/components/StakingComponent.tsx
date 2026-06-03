import { useState } from 'react';

interface StakingComponentProps {
  onDeposit: () => void;
}

export function StakingComponent({ onDeposit }: StakingComponentProps) {
  const [amount, setAmount] = useState('1.0');
  const [loading, setLoading] = useState(false);

  const handleDeposit = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      alert('Enter valid amount');
      return;
    }

    setLoading(true);

    try {
      // Mock blockchain interaction
      await new Promise(resolve => setTimeout(resolve, 2000));

      alert(`Deposited ${amount} ETH successfully!`);
      setAmount('1.0');
      onDeposit();
    } catch (error) {
      alert('Transaction failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
      <h2 className="text-xl font-bold text-white mb-4">Stake & Earn</h2>

      {/* APY Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-900/50 rounded-lg p-3">
          <p className="text-xs text-slate-400">APY</p>
          <p className="text-2xl font-bold text-green-400">18.4%</p>
        </div>
        <div className="bg-slate-900/50 rounded-lg p-3">
          <p className="text-xs text-slate-400">Your Earnings</p>
          <p className="text-2xl font-bold text-blue-400">$245.60</p>
        </div>
      </div>

      {/* Amount Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Amount to Stake (ETH)
        </label>
        <div className="flex gap-2">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="flex-1 px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            disabled={loading}
            step="0.1"
            min="0"
          />
          <button
            onClick={() => setAmount('10.0')}
            className="px-4 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm text-white font-medium transition"
            disabled={loading}
          >
            Max
          </button>
        </div>
      </div>

      {/* Fee Info */}
      <div className="bg-slate-900/50 rounded-lg p-3 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-slate-400">You will stake:</span>
          <span className="text-white font-semibold">{amount} ETH</span>
        </div>
        <div className="flex justify-between text-sm mt-1">
          <span className="text-slate-400">Estimated daily reward:</span>
          <span className="text-green-400 font-semibold">{(parseFloat(amount) * 0.184 / 365).toFixed(6)} ETH</span>
        </div>
      </div>

      {/* Deposit Button */}
      <button
        onClick={handleDeposit}
        disabled={loading}
        className={`w-full py-3 rounded-lg font-semibold transition ${
          loading
            ? 'bg-slate-600 text-slate-400 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 text-white'
        }`}
      >
        {loading ? 'Processing...' : 'Deposit & Stake'}
      </button>

      {/* Disclaimer */}
      <p className="text-xs text-slate-500 mt-4 text-center">
        By staking, you agree to our terms. No lockup period.
      </p>
    </div>
  );
}
