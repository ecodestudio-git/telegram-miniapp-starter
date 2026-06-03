# How to Build a Telegram Mini App with Web3 Integration: Complete Starter Template

Telegram Mini Apps are revolutionizing how developers build interactive experiences inside Telegram. With over 900 million users and rapidly growing Web3 adoption, Telegram has become THE platform for crypto-native applications, DeFi protocols, and blockchain tools.

Unlike traditional mobile apps that require installation, Telegram Mini Apps load instantly with a single tap. They're native to the platform, giving users seamless access without leaving their favorite messaging app. For Web3 developers, this represents an unprecedented opportunity to reach millions of crypto-aware users directly.

In this comprehensive guide, I'll walk you through building a production-ready Telegram Mini App with full Web3 integration using React, TypeScript, ethers.js, and modern Web3 wallets. We'll use the **[Telegram Mini App Starter Template](https://github.com/ecodestudio-git/telegram-miniapp-starter)** to bootstrap the project and have you building in minutes.

## Why Telegram Mini Apps Matter in 2024

Telegram Mini Apps aren't just hype. Here's why they're becoming essential for Web3 developers:

### 1. **No Installation Friction**
Users access apps directly from Telegram without downloading anything. No app store reviews, no build processes, no waiting. One link = instant access.

### 2. **Native Integration with Telegram**
Access real Telegram user data (name, username, profile photo), send notifications, and create seamless bot interactions. Your app feels like a native Telegram feature.

### 3. **Mobile-First by Default**
Telegram's user base is 80%+ mobile. Mini Apps are optimized for mobile from day one, with native viewport handling and touch-friendly APIs.

### 4. **Low Barrier to Entry**
Users don't need to create new accounts or trust centralized services. They already trust Telegram. Authentication happens through Telegram's bot API.

### 5. **Growing Web3 Ecosystem**
Major projects building on Telegram Mini Apps:
- **Notcoin** - $1B+ market cap gaming app
- **Fragment** - Telegram's official username/number marketplace
- **DeDust.io** - TON ecosystem DEX
- **GetGems** - TON NFT marketplace
- **TonSwap** - Cross-chain DEX

If you're building crypto tools, your users are on Telegram.

## What We're Building Today

We'll build a complete **DeFi Staking Mini App** that demonstrates all key concepts:

**Frontend Components:**
- **User Profile Card** - Display Telegram user info, avatar, and current balance
- **Staking Interface** - Amount input, APY display, daily earnings calculation
- **Transaction Handler** - Connect wallet, estimate gas, execute transactions
- **Header & Navigation** - Telegram-native UI with expand/collapse
- **Error Handling** - User-friendly error messages and retry logic

**Web3 Features:**
- ethers.js wallet integration
- Smart contract interaction
- Transaction signing and confirmation
- Real-time balance updates
- Gas estimation

**Architecture:**
- React 18 with hooks
- TypeScript for type safety
- TailwindCSS for responsive design
- Vite for fast development
- Production-ready build pipeline

This template gives you everything needed to launch a real DeFi app on Telegram in production.

## Prerequisites

To follow this guide, you'll need:

- **Node.js 18+** - Download from nodejs.org
- **npm or yarn** - Comes with Node.js
- **Basic React knowledge** - Hooks, components, state management
- **TypeScript basics** - Types, interfaces (we'll explain the rest)
- **Web3 fundamentals** - What is ethers.js, wallets, smart contracts
- **A Telegram account** - For testing the Mini App

## Getting Started with the Starter Template

### Step 1: Clone the Repository

Clone the official **[Telegram Mini App Starter Template](https://github.com/ecodestudio-git/telegram-miniapp-starter)**:

```bash
git clone https://github.com/ecodestudio-git/telegram-miniapp-starter.git
cd telegram-miniapp-starter
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs all required packages:
- **react** (18.2) - UI framework
- **typescript** - Type safety
- **vite** - Dev server & bundler
- **tailwindcss** - Styling
- **ethers.js** - Web3 library
- **wagmi** - React hooks for Web3
- **telegram-web-app** - Telegram Mini App SDK

### Step 3: Start Development Server

```bash
npm run dev
```

Your app will open at `http://localhost:5173`. You'll see:
- Loading spinner while Telegram Web App initializes
- User profile card (in dev, shows "Developer" user)
- Staking component with APY display
- Responsive mobile layout

### Step 4: Test in Telegram (Optional)

To test in actual Telegram:

1. Create a bot with [@BotFather](https://t.me/botfather)
2. Get your bot token
3. Deploy your app to a public URL (Vercel, Netlify, etc.)
4. Set up Mini App URL in BotFather
5. Open the bot and tap the app button

### What's Included in the Template

The template is production-ready and includes:

**Development Setup:**
- Pre-configured React 18 + TypeScript environment
- Vite for blazing-fast development and builds
- Hot Module Replacement (HMR) for instant feedback
- Source maps for easy debugging

**UI & Styling:**
- TailwindCSS with custom configuration
- Pre-built responsive components
- Mobile-first design (Telegram is 80%+ mobile)
- Dark theme optimized for Telegram

**Telegram Integration:**
- Custom `useTelegramUI` hook for Web App API
- Automatic fallback for development (non-Telegram environment)
- Telegram theme color integration
- Viewport handling for different screen sizes

**Web3 Features:**
- ethers.js v6 for smart contract interaction
- wagmi hooks for wallet connections
- Example transaction handling
- Gas estimation and user feedback

**Example Components:**
- `StakingComponent` - Full staking UI with calculations
- `UserProfile` - User info display with balance
- Ready to customize for your use case

**Production Ready:**
- Minification and tree-shaking
- Asset optimization
- Error boundaries
- TypeScript strict mode
- Proper build configuration

## Project Structure

```
telegram-miniapp-starter/
├── src/
│   ├── App.tsx                 # Main component
│   ├── hooks/
│   │   └── useTelegramUI.ts    # Telegram API integration
│   ├── components/
│   │   ├── StakingComponent.tsx
│   │   └── UserProfile.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## Deep Dive: Telegram Web App API

The `useTelegramUI` hook abstracts Telegram's Web App API, making it easy to work with Telegram-specific features in React.

### The Hook Structure

```typescript
import { useEffect, useState } from 'react';

interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
}

interface TelegramWebApp {
  ready: () => void;
  expand: () => void;
  close: () => void;
  sendData: (data: string) => void;
  initData: string;
  user?: TelegramUser;
  viewportHeight: number;
  viewportStableHeight: number;
  headerColor: string;
  backgroundColor: string;
}

declare global {
  interface Window {
    Telegram?: {
      WebApp: TelegramWebApp;
    };
  }
}

export function useTelegramUI() {
  const [isReady, setIsReady] = useState(false);
  const [user, setUser] = useState<TelegramUser | null>(null);

  useEffect(() => {
    const webApp = window.Telegram?.WebApp;

    if (webApp) {
      // Initialize Telegram Web App
      webApp.ready();
      setUser(webApp.user ?? null);
      setIsReady(true);

      // Set theme colors from Telegram
      document.documentElement.style.setProperty(
        '--tg-theme-bg-color', 
        webApp.backgroundColor
      );
      document.documentElement.style.setProperty(
        '--tg-theme-text-color', 
        '#ffffff'
      );

      return () => {
        // Cleanup if needed
      };
    } else {
      // Fallback for development (running outside Telegram)
      setUser({
        id: 123456,
        first_name: 'Developer',
        username: 'developer',
      });
      setIsReady(true);
    }
  }, []);

  const expand = () => {
    window.Telegram?.WebApp?.expand?.();
  };

  const close = () => {
    window.Telegram?.WebApp?.close?.();
  };

  const sendData = (data: string) => {
    window.Telegram?.WebApp?.sendData?.(data);
  };

  return {
    isReady,
    user,
    expand,
    close,
    sendData,
  };
}
```

### Key API Methods Explained

**`webApp.ready()`**
- Signals to Telegram that your app is ready to display
- Should be called as soon as possible
- Triggers removal of loading indicator in Telegram

**`webApp.user`**
- Contains current Telegram user's information
- Fields: `id`, `first_name`, `last_name`, `username`, `photo_url`
- Available immediately after Mini App loads
- Guaranteed to be authenticated (user opened your app)

**`webApp.expand()`**
- Expands Mini App to fullscreen within Telegram
- Useful for immersive experiences
- Can be called multiple times
- No effect if already expanded

**`webApp.close()`**
- Closes the Mini App
- Returns user to previous Telegram screen
- Trigger when user completes action or clicks close button

**`webApp.sendData(data)`**
- Sends arbitrary data back to your bot
- Bot receives via `web_app_data` callback query
- Use for actions that need server confirmation
- Max 4KB of data

**`webApp.initData`**
- Contains signed user information
- Use to verify user on your backend
- Format: URL-encoded query string with user data and signature
- Essential for security-critical operations

### Using the Hook in Components

```typescript
import { useTelegramUI } from './hooks/useTelegramUI';

export function MyComponent() {
  const { isReady, user, expand, close } = useTelegramUI();

  if (!isReady) {
    return <LoadingSpinner />;
  }

  return (
    <div>
      <h1>Welcome, {user?.first_name}!</h1>
      <button onClick={expand}>Go Fullscreen</button>
      <button onClick={close}>Close App</button>
    </div>
  );
}
```

This pattern ensures your UI doesn't render until Telegram Web App is ready, preventing undefined user data or missing Telegram APIs.

## Building the User Profile Component

The `UserProfile` component is the first thing users see. It displays their Telegram info, avatar, and current balance. This component establishes trust by showing familiar Telegram data and making the interface feel native.

### Full Component Code

```typescript
interface User {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
}

interface UserProfileProps {
  user: User;
  balance: string;
}

export function UserProfile({ user, balance }: UserProfileProps) {
  // Generate initials from name (e.g., "John Doe" -> "JD")
  const displayName = [user.first_name, user.last_name].filter(Boolean).join(' ');
  const initials = (user.first_name[0] + (user.last_name?.[0] || '')).toUpperCase();

  return (
    <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-6 text-white">
      {/* Avatar & Name Section */}
      <div className="flex items-center gap-4 mb-6">
        {/* Profile Picture / Avatar */}
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl font-bold">
          {user.photo_url ? (
            <img
              src={user.photo_url}
              alt={displayName}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            initials
          )}
        </div>
        
        {/* User Info */}
        <div>
          <h2 className="text-xl font-bold">{displayName}</h2>
          {user.username && (
            <p className="text-sm text-blue-100">@{user.username}</p>
          )}
        </div>
      </div>

      {/* Balance Card */}
      <div className="bg-white/10 backdrop-blur rounded-lg p-4 border border-white/20">
        <p className="text-sm text-blue-100 mb-1">Your Balance</p>
        <p className="text-3xl font-bold mb-2">${balance}</p>
        
        {/* Stats Badges */}
        <div className="flex gap-2 text-xs">
          <span className="px-2 py-1 bg-green-500/20 text-green-100 rounded">
            +$12.45 today
          </span>
          <span className="px-2 py-1 bg-blue-400/20 text-blue-100 rounded">
            Live Updates
          </span>
        </div>
      </div>
    </div>
  );
}
```

### Design Details & Customization

**Avatar Section:**
- Circular avatar with white/20 opacity background
- Shows user's real Telegram photo if available
- Falls back to initials (JD for John Doe)
- Uses `object-cover` to maintain perfect circle aspect ratio

**User Info:**
- Display name from first_name + last_name
- Username shown as @mention
- Light blue secondary text for subtlety

**Balance Card:**
- Glassmorphism effect with `bg-white/10` and `backdrop-blur`
- Large balance display (36px font size)
- Green badge for positive earnings
- Blue badge for live status

### Common Customizations

**Change Theme Color:**
```typescript
// Blue to purple
className="bg-gradient-to-br from-purple-600 to-purple-700"

// Blue to green
className="bg-gradient-to-br from-green-600 to-emerald-700"
```

**Add More Stats:**
```typescript
<div className="grid grid-cols-2 gap-2 mt-4 text-center">
  <div>
    <p className="text-xs text-blue-100">Total Staked</p>
    <p className="text-lg font-bold">100 ETH</p>
  </div>
  <div>
    <p className="text-xs text-blue-100">Locked Until</p>
    <p className="text-lg font-bold">3 days</p>
  </div>
</div>
```

**Add Action Buttons:**
```typescript
<button className="mt-4 w-full py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50">
  Withdraw Earnings
</button>
```

## Creating the Staking Component

The `StakingComponent` is where the real action happens. Users can input amounts, see real-time yield calculations, and execute staking transactions. This component handles form state, validation, Web3 integration, and user feedback.

### Full Component Implementation

```typescript
import { useState } from 'react';

interface StakingComponentProps {
  onDeposit: () => void;
}

export function StakingComponent({ onDeposit }: StakingComponentProps) {
  const [amount, setAmount] = useState('1.0');
  const [loading, setLoading] = useState(false);

  const handleDeposit = async () => {
    // Validation
    if (!amount || parseFloat(amount) <= 0) {
      alert('Enter valid amount');
      return;
    }

    setLoading(true);

    try {
      // Mock blockchain interaction (replace with real Web3 call)
      await new Promise(resolve => setTimeout(resolve, 2000));

      alert(`Deposited ${amount} ETH successfully!`);
      setAmount('1.0'); // Reset form
      onDeposit(); // Callback to parent (refresh balance)
    } catch (error) {
      alert('Transaction failed');
    } finally {
      setLoading(false);
    }
  };

  // Calculate daily earnings based on amount and APY
  const dailyEarnings = (parseFloat(amount) * 0.184 / 365).toFixed(6);

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
      <h2 className="text-xl font-bold text-white mb-4">Stake & Earn</h2>

      {/* APY Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* APY Card */}
        <div className="bg-slate-900/50 rounded-lg p-3">
          <p className="text-xs text-slate-400">APY</p>
          <p className="text-2xl font-bold text-green-400">18.4%</p>
        </div>
        
        {/* Earnings Card */}
        <div className="bg-slate-900/50 rounded-lg p-3">
          <p className="text-xs text-slate-400">Your Earnings</p>
          <p className="text-2xl font-bold text-blue-400">$245.60</p>
        </div>
      </div>

      {/* Amount Input Section */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Amount to Stake (ETH)
        </label>
        <div className="flex gap-2">
          {/* Amount Input */}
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
          
          {/* Max Button */}
          <button
            onClick={() => setAmount('10.0')}
            className="px-4 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm text-white font-medium transition"
            disabled={loading}
          >
            Max
          </button>
        </div>
      </div>

      {/* Fee & Earnings Info */}
      <div className="bg-slate-900/50 rounded-lg p-3 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-slate-400">You will stake:</span>
          <span className="text-white font-semibold">{amount} ETH</span>
        </div>
        <div className="flex justify-between text-sm mt-1">
          <span className="text-slate-400">Estimated daily reward:</span>
          <span className="text-green-400 font-semibold">{dailyEarnings} ETH</span>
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
```

### Component Breakdown

**State Management:**
- `amount` - User input for staking amount
- `loading` - Tracks transaction processing

**Validation Logic:**
- Checks if amount exists and is positive
- Prevents invalid submissions
- Shows clear error messages

**Calculation:**
- Daily earnings = (amount × APY) / 365 days
- Example: 1 ETH × 18.4% APY = 0.000050411 ETH/day

**User Feedback:**
- Loading button state prevents double-submit
- Success message confirms transaction
- Error handling for failed transactions
- Form resets after successful deposit

### Customization Examples

**Change APY:**
```typescript
const APY = 0.25; // 25% APY
const dailyEarnings = (parseFloat(amount) * APY / 365).toFixed(6);
```

**Add More Stats:**
```typescript
<div className="grid grid-cols-3 gap-4 mb-6">
  {/* APY Card */}
  <div className="bg-slate-900/50 rounded-lg p-3">
    <p className="text-xs text-slate-400">APY</p>
    <p className="text-2xl font-bold text-green-400">18.4%</p>
  </div>
  
  {/* TVL Card */}
  <div className="bg-slate-900/50 rounded-lg p-3">
    <p className="text-xs text-slate-400">Total Locked</p>
    <p className="text-2xl font-bold text-purple-400">$2.5M</p>
  </div>
  
  {/* Users Card */}
  <div className="bg-slate-900/50 rounded-lg p-3">
    <p className="text-xs text-slate-400">Active Users</p>
    <p className="text-2xl font-bold text-cyan-400">1.2K</p>
  </div>
</div>
```

**Integrate Real Web3:**
```typescript
const handleDeposit = async () => {
  try {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    
    const contract = new ethers.Contract(
      STAKING_ADDRESS,
      STAKING_ABI,
      signer
    );

    const tx = await contract.stake(ethers.parseEther(amount));
    const receipt = await tx.wait();
    
    alert(`Staked successfully! Hash: ${receipt.transactionHash}`);
    onDeposit();
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
};
```

## Integrating Web3 with ethers.js

Add Web3 functionality to interact with smart contracts:

```typescript
import { ethers } from 'ethers';

export async function depositToSmartContract(amount: string) {
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  
  const contract = new ethers.Contract(
    STAKING_CONTRACT_ADDRESS,
    STAKING_ABI,
    signer
  );

  const tx = await contract.deposit(ethers.parseEther(amount));
  await tx.wait();
  
  return tx.hash;
}
```

## Deploying Your Telegram Mini App

### Option 1: Telegram Bot Integration
Create a bot using BotFather and point it to your Mini App:

```
/newapp
@YourBot
YourApp
https://yourdomain.com/miniapp
```

### Option 2: Vercel / Netlify Deployment
```bash
npm run build
# Deploy dist/ folder to Vercel or Netlify
```

### Option 3: Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
CMD ["npm", "run", "preview"]
```

## Best Practices

1. **User Experience**
   - Keep load time under 2 seconds
   - Use lazy loading for images
   - Implement proper error handling

2. **Web3 Security**
   - Never store private keys in frontend
   - Use hardware wallets when possible
   - Validate all transactions before sending

3. **Performance**
   - Code split components
   - Cache API responses
   - Use Web Workers for heavy computations

4. **Mobile Optimization**
   - Test on actual Telegram app
   - Use responsive design (TailwindCSS)
   - Optimize for touch interactions

## Resources

- **[Telegram Mini App Starter Template](https://github.com/ecodestudio-git/telegram-miniapp-starter)** - Production-ready boilerplate
- [Telegram Bot API Docs](https://core.telegram.org/bots/webapps)
- [ethers.js Documentation](https://docs.ethers.org/v6/)
- [TailwindCSS Guide](https://tailwindcss.com/docs)

## Next Steps

1. Clone the **[starter template](https://github.com/ecodestudio-git/telegram-miniapp-starter)**
2. Customize components for your use case
3. Integrate your smart contract
4. Test with Telegram's test bot
5. Deploy and share with the community

## Conclusion

Telegram Mini Apps represent a massive opportunity for Web3 developers. With the right template and understanding of the API, you can build sophisticated DeFi applications in days, not weeks.

The **[Telegram Mini App Starter Template](https://github.com/ecodestudio-git/telegram-miniapp-starter)** provides everything you need: Telegram integration, Web3 setup, responsive UI, and production-ready architecture.

Start building today and tap into Telegram's massive user base. The future of Web3 user acquisition runs through Telegram.

---

**Have questions about Telegram Mini App development?** Check the repository issues or join the Telegram developer community. Happy building!

---

## About the Author

eCode Studio specializes in Web3 development, Telegram integrations, and blockchain solutions. Follow us for more guides on building crypto-native applications.
