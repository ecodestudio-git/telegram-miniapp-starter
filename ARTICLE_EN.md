# Telegram Mini App with Web3: Complete Practical Guide to Development with React and TypeScript

## Introduction: Why Telegram Mini Apps are the Future of Web3

In 2024, developing decentralized applications faces a major problem: how to acquire users? Downloading a mobile app requires time, trust in the publisher, and device storage. But there's a better way.

Telegram has over 900 million active users. 80% of them use mobile devices. This is the perfect audience for Web3 applications - people already familiar with digital assets, crypto wallets, and blockchain.

Telegram Mini Apps solve the app distribution problem. No downloads, no installation, no App Store approval. Just one click - and the app loads inside Telegram. This is revolutionary.

Major projects understand this already. Notcoin - a Telegram game - reached a $1+ billion valuation. Fragment - Telegram's official username marketplace - works exclusively as a Mini App. TON ecosystem (Telegram's blockchain) is actively developing on Mini Apps.

If you're a Web3 developer and haven't built a Telegram Mini App yet - you're missing a massive audience.

## Why Choose Telegram Mini Apps?

### 1. Instant Access Without Downloads

Traditional mobile apps require:
- Going to App Store or Google Play
- App reviewer approval (can take days)
- Downloading 50+ MB (expensive for users with slow internet)
- Creating an account inside the app

Telegram Mini App requires:
- Clicking a link
- Loading in 1-2 seconds
- Immediate use
- Using existing Telegram account

### 2. Built-in User Authentication

When a user opens your Mini App from Telegram, they're already authenticated. Telegram provides your app with all user data:
- Telegram ID (unique identifier)
- First name and last name
- Username
- Profile photo
- Signature for verification (to verify on backend)

This means you don't need a login system. No passwords, SMS, or email confirmation. The user already trusts Telegram - now they trust you.

### 3. Cross-Platform and Mobile-First

Telegram works everywhere: iPhone, Android, Windows, Mac, Linux, web. Telegram Mini App works the same everywhere. Write once - works everywhere.

Plus, 80%+ of Telegram users are mobile. If you're building a Web3 app, you can't ignore mobile users. Mini App solves this with "mobile-first" approach.

### 4. Web3-Ready Ecosystem

Telegram actively develops its own blockchain (TON) and integrates Web3 features:
- Built-in wallets (TonConnect, MetaMask integration)
- Web3 support out of the box
- Growing ecosystem of Web3 projects in Telegram

Building staking, DEX, NFT marketplace, DAO - all can be Telegram Mini Apps.

### 5. Huge Market with Minimal Competition

Mobile app market is saturated. But Telegram Mini App market is still young. If you build a quality app today - you can become a leader in your niche before big players arrive.

Plus, Telegram provides monetization tools (built-in payments, ad integrations) that help apps earn.

## What We'll Build: DeFi Staking Application

In this guide we'll create a full-featured DeFi staking app right in Telegram. This app demonstrates all key concepts:

**Frontend features:**
- User profile card (shows real Telegram data)
- Staking interface with yield calculations
- Display current balance and earnings
- Error handling and user feedback
- Full mobile support

**Web3 features:**
- ethers.js integration for blockchain interaction
- Multi-blockchain support (Ethereum, Polygon, Arbitrum, TON)
- Transaction signing and sending
- Wallet balance checking
- Gas estimation

**Architecture:**
- React 18 with modern hooks
- TypeScript for full typing
- TailwindCSS for responsive design
- Vite for fast development
- Production-ready configuration

## Requirements and Prerequisites

To follow this guide, you need:

**Technical requirements:**
- Node.js version 18 or higher
- npm or yarn (comes with Node.js)
- Text editor (VS Code recommended)
- Git for version control

**Knowledge:**
- Basic React (components, hooks, state management)
- TypeScript basics (types, interfaces - we'll explain the rest)
- Web3 fundamentals (what is blockchain, wallets, smart contracts)
- HTML and CSS (TailwindCSS simplifies styling)

**Tools:**
- Telegram account (for testing)
- GitHub account (for deployment)
- Vercel or Netlify account (for hosting)

## Quick Start: Setup in 5 Minutes

Let's start the fastest way:

```bash
# Clone repository
git clone https://github.com/ecodestudio-git/telegram-miniapp-starter.git
cd telegram-miniapp-starter

# Install dependencies
npm install

# Run dev server
npm run dev
```

App opens automatically at `http://localhost:5173`. You'll see:

- **Loading spinner** - app initializing Telegram Web App API
- **User Profile Card** - shows user profile (in dev shows mock "Developer" profile)
- **Staking Component** - full staking interface with APY and yield calculator
- **Responsive Layout** - fully optimized for mobile

This works - the app is ready for development. Now let's understand how it works.

## Project Structure: Where Everything Is

```
telegram-miniapp-starter/
├── src/
│   ├── App.tsx                 # Main app component
│   ├── main.tsx               # React entry point
│   ├── index.css              # Global styles
│   │
│   ├── hooks/
│   │   └── useTelegramUI.ts   # Custom hook for Telegram Web App API
│   │
│   ├── components/
│   │   ├── StakingComponent.tsx    # Staking component
│   │   └── UserProfile.tsx         # Profile component
│   │
│   └── types.ts               # TypeScript interfaces (optional)
│
├── public/
│   └── index.html             # HTML template
│
├── index.html                 # Main HTML file
├── package.json               # Dependencies and scripts
├── vite.config.ts             # Vite configuration
├── tsconfig.json              # TypeScript configuration
├── tailwind.config.js         # TailwindCSS configuration
│
├── README.md                  # Project documentation
├── ARTICLE.md                 # This guide
│
└── .gitignore                 # Git ignore file
```

### What's in Each Folder?

**`src/`** - your application source code
- `App.tsx` - main component that combines all others
- `hooks/` - custom React hooks (useTelegramUI, useFetchBalance, etc)
- `components/` - reusable UI components

**`public/`** - static files (images, icons, etc)

**Config files:**
- `vite.config.ts` - bundler configuration (how app is built)
- `tsconfig.json` - TypeScript configuration (how TypeScript compiles)
- `tailwind.config.js` - TailwindCSS configuration (themes and colors)
- `package.json` - all dependencies (React, TypeScript, ethers.js, etc)

## Telegram Web App API: How Integration Works

When user opens your app from Telegram, they're not just opening a website. Telegram passes special `window.Telegram.WebApp` object giving you access to:

- User data (name, photo, username)
- Methods to manage app (expand, close, send data to bot)
- Telegram client info (version, theme, language)

Custom hook `useTelegramUI` encapsulates all this logic:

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
      webApp.ready();  // Signal Telegram app is ready to display
      setUser(webApp.user ?? null);  // Get user data
      setIsReady(true);  // Set flag that everything loaded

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
        // Cleanup function
      };
    } else {
      // Fallback for development (testing locally without Telegram)
      // Create mock user so UI isn't empty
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

### Key Methods and Properties

**`webApp.ready()`**
- Call this as soon as app loads
- Signals Telegram that app is ready to display
- Telegram removes loading indicator

**`webApp.user`**
- Object with user information
- Contains: id, first_name, last_name, username, photo_url
- Available immediately after app loads
- Guaranteed to be authenticated (user opened app from Telegram)

**`webApp.expand()`**
- Expands app to full screen
- Useful for immersive experience
- Safe to call multiple times

**`webApp.close()`**
- Closes app and returns user to Telegram
- Call when user clicks "Close" button

**`webApp.sendData(data)`**
- Sends arbitrary data back to your Telegram bot
- Bot receives this in `web_app_data` callback query
- Use for actions requiring server confirmation
- Max 4KB data

**`webApp.initData`**
- Contains signed user data and app info
- Use to verify user on your backend
- Format: URL-encoded query string with user data and HMAC-SHA256 signature

### Using Hook in Components

```typescript
import { useTelegramUI } from './hooks/useTelegramUI';

export function MyComponent() {
  const { isReady, user, expand, close } = useTelegramUI();

  // Show loading while app initializes
  if (!isReady) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  // After initialization show content
  return (
    <div className="p-4">
      <h1>Welcome, {user?.first_name}!</h1>
      <button 
        onClick={expand}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Go Fullscreen
      </button>
      <button 
        onClick={close}
        className="bg-red-600 text-white px-4 py-2 rounded"
      >
        Close App
      </button>
    </div>
  );
}
```

This pattern ensures UI doesn't render until Telegram Web App fully loads. Prevents undefined errors and missing user data.

## User Profile Component: Display Telegram Data

`UserProfile` component displays basic user info: name, photo, and current balance. It's the first thing user sees when opening the app.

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
  // Generate full name from first_name and last_name
  const displayName = [user.first_name, user.last_name].filter(Boolean).join(' ');
  
  // Generate initials for avatar (if photo missing)
  const initials = (user.first_name[0] + (user.last_name?.[0] || '')).toUpperCase();

  return (
    <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-6 text-white">
      {/* Avatar and name section */}
      <div className="flex items-center gap-4 mb-6">
        {/* Circular avatar */}
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl font-bold">
          {user.photo_url ? (
            // Show photo if available
            <img
              src={user.photo_url}
              alt={displayName}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            // Show initials if no photo
            initials
          )}
        </div>
        
        {/* User information */}
        <div>
          <h2 className="text-xl font-bold">{displayName}</h2>
          {user.username && (
            <p className="text-sm text-blue-100">@{user.username}</p>
          )}
        </div>
      </div>

      {/* Balance card */}
      <div className="bg-white/10 backdrop-blur rounded-lg p-4 border border-white/20">
        <p className="text-sm text-blue-100 mb-1">Your Balance</p>
        <p className="text-3xl font-bold mb-2">${balance}</p>
        
        {/* Statistics badges */}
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

### How It Works

**Gradient background:** `from-blue-600 to-blue-700` creates smooth transition from light to dark blue

**Glassmorphism effect:** `bg-white/10 backdrop-blur` creates "frosted glass" effect popular in modern design

**TailwindCSS classes:**
- `rounded-lg` - rounded corners
- `p-6` - padding (inner spacing)
- `text-white` - white text color
- `w-16 h-16` - width and height 16 (in Tailwind that's 64px)

### Customization

**Change theme color:**
```typescript
// From blue to purple
className="bg-gradient-to-br from-purple-600 to-purple-700"

// From blue to green
className="bg-gradient-to-br from-green-600 to-emerald-700"
```

**Add more statistics:**
```typescript
<div className="grid grid-cols-3 gap-2 mt-4">
  <div className="text-center">
    <p className="text-xs text-blue-100">Total Staked</p>
    <p className="text-lg font-bold">100 ETH</p>
  </div>
  <div className="text-center">
    <p className="text-xs text-blue-100">Locked Until</p>
    <p className="text-lg font-bold">3 days</p>
  </div>
  <div className="text-center">
    <p className="text-xs text-blue-100">Rewards</p>
    <p className="text-lg font-bold">$245</p>
  </div>
</div>
```

## Staking Component: Interactive Web3 Interface

`StakingComponent` is the most complex component. It handles:
- Getting user input (amount to stake)
- Input validation
- Yield calculation
- Blockchain transaction handling
- User feedback (loading, errors, success)

```typescript
import { useState } from 'react';

interface StakingComponentProps {
  onDeposit: () => void;
}

export function StakingComponent({ onDeposit }: StakingComponentProps) {
  // State management
  const [amount, setAmount] = useState('1.0');  // Amount to stake
  const [loading, setLoading] = useState(false); // Transaction in progress flag

  // Deposit handler
  const handleDeposit = async () => {
    // Validation
    if (!amount || parseFloat(amount) <= 0) {
      alert('Enter valid amount');
      return;
    }

    setLoading(true); // Show loading

    try {
      // Your Web3 code to send transaction goes here
      // Currently this is mock (just waits 2 seconds)
      await new Promise(resolve => setTimeout(resolve, 2000));

      alert(`Deposited ${amount} ETH successfully!`);
      setAmount('1.0'); // Reset form
      onDeposit(); // Callback to parent (refresh balance)
    } catch (error) {
      alert('Transaction failed');
    } finally {
      setLoading(false); // Hide loading
    }
  };

  // Calculate daily earnings based on APY
  const dailyEarnings = (parseFloat(amount) * 0.184 / 365).toFixed(6);

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
      <h2 className="text-xl font-bold text-white mb-4">Stake & Earn</h2>

      {/* APY and earnings statistics */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* APY card */}
        <div className="bg-slate-900/50 rounded-lg p-3">
          <p className="text-xs text-slate-400">APY</p>
          <p className="text-2xl font-bold text-green-400">18.4%</p>
        </div>
        
        {/* Daily earnings card */}
        <div className="bg-slate-900/50 rounded-lg p-3">
          <p className="text-xs text-slate-400">Your Earnings</p>
          <p className="text-2xl font-bold text-blue-400">$245.60</p>
        </div>
      </div>

      {/* Amount input section */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Amount to Stake (ETH)
        </label>
        <div className="flex gap-2">
          {/* Input field */}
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
          
          {/* Max button */}
          <button
            onClick={() => setAmount('10.0')}
            className="px-4 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm text-white font-medium transition"
            disabled={loading}
          >
            Max
          </button>
        </div>
      </div>

      {/* Fees and earnings info */}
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

      {/* Main button */}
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

### Logic Breakdown

**State management:**
- `amount` - current input value (staking amount)
- `loading` - flag that turns on during blockchain transaction

**Validation:**
- Check that amount exists and is greater than 0
- Prevent invalid submissions
- Show clear error message

**Yield calculation:**
- Daily earnings = (amount × APY) / 365 days
- Example: 1 ETH × 18.4% APY = 0.000050411 ETH/day

**User Feedback:**
- Loading button state prevents double-submit
- Success message confirms transaction
- Error handling for failed transactions
- Form resets after successful deposit

## Web3 Integration with ethers.js: Blockchain Interaction

When user clicks "Deposit & Stake", you need to send transaction to blockchain. For this use ethers.js - the most popular library for Ethereum and compatible blockchains.

```typescript
import { ethers } from 'ethers';

// Constants (replace with your values)
const STAKING_CONTRACT_ADDRESS = '0x1234...'; // Your smart contract address
const STAKING_ABI = [
  // ABI of your smart contract (Solidity interface)
  // Get from Hardhat/Truffle artifacts
];

export async function depositToSmartContract(amount: string) {
  try {
    // Get provider (connection to blockchain)
    const provider = new ethers.BrowserProvider(window.ethereum);
    
    // Get signer (user account to sign transaction)
    const signer = await provider.getSigner();
    
    // Create smart contract instance
    const contract = new ethers.Contract(
      STAKING_CONTRACT_ADDRESS,
      STAKING_ABI,
      signer
    );

    // Send transaction
    const tx = await contract.deposit(ethers.parseEther(amount));
    
    // Wait for confirmation (mined block)
    const receipt = await tx.wait();
    
    console.log('Staking successful!');
    console.log('Transaction hash:', receipt.transactionHash);
    console.log('Block number:', receipt.blockNumber);
    
    return receipt;
  } catch (error) {
    console.error('Staking failed:', error);
    throw error;
  }
}
```

### How It Works

**ethers.BrowserProvider:**
- Connects to window.ethereum (MetaMask, TonConnect, or other Web3 wallet)
- Allows reading data from blockchain

**getSigner:**
- Gets current user account
- Allows signing and sending transactions

**ethers.Contract:**
- Creates object for interacting with smart contract
- Needs contract address, ABI (interface), and signer

**contract.deposit():**
- Calls `deposit` function in your smart contract
- `ethers.parseEther(amount)` converts "1.0" string to Wei (18 zeros)

**tx.wait():**
- Waits for transaction to be mined in block
- Returns receipt with transaction info

### Integration in StakingComponent

```typescript
const handleDeposit = async () => {
  if (!amount || parseFloat(amount) <= 0) return;

  setLoading(true);
  try {
    // Send transaction
    const receipt = await depositToSmartContract(amount);
    
    // Show success to user
    alert(`Staked ${amount} ETH successfully!`);
    
    // Update UI
    setAmount('1.0');
    onDeposit(); // Refresh balance
  } catch (error) {
    // Handle error
    if (error.code === 'ACTION_REJECTED') {
      alert('You rejected the transaction');
    } else {
      alert(`Error: ${error.message}`);
    }
  } finally {
    setLoading(false);
  }
};
```

## Deployment to Production

### Local Development

```bash
npm run dev
```

Runs Vite dev server on `localhost:5173` with hot reload.

### Production Build

```bash
npm run build
```

Creates optimized build in `dist/` folder. Everything is minified, tree-shaken, optimized for speed.

### Deploy to Vercel

Vercel is a platform for deploying frontend apps. Easiest option.

1. Create account at [vercel.com](https://vercel.com)
2. Connect GitHub repository
3. Click "Deploy"
4. Vercel automatically creates production link

```
https://your-app.vercel.app
```

### Deploy to Netlify

Alternative to Vercel:

1. Create account at [netlify.com](https://netlify.com)
2. Drag & drop `dist/` folder
3. Done!

### Docker Deployment

If you want full control of environment:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 3000
CMD ["npm", "run", "serve"]
```

Then:
```bash
docker build -t my-telegram-app .
docker run -p 3000:3000 my-telegram-app
```

## Best Practices: How to Create Quality Telegram Apps

### Performance

**Load in under 2 seconds:**
- Minimize JavaScript bundle (use code splitting)
- Compress images
- Use CDN for static files

**Optimize Web3:**
- Don't call blockchain API on every render
- Use caching and memoization
- Batch multiple calls into one

**Code splitting:**
```typescript
// Load components lazily
const StakingComponent = lazy(() => import('./components/StakingComponent'));

export function App() {
  return (
    <Suspense fallback={<Loading />}>
      <StakingComponent />
    </Suspense>
  );
}
```

### Security

**Never store private keys:**
- Private keys should only be on user's client (MetaMask, TonConnect)
- Never ask user to give you private key

**Use hardware wallets:**
- MetaMask, TonConnect, WalletConnect
- They safely manage keys

**Verify initData on backend:**
```typescript
// On backend (Node.js)
import crypto from 'crypto';

function verifyTelegramData(initData: string, botToken: string) {
  const params = new URLSearchParams(initData);
  const hash = params.get('hash');
  params.delete('hash');
  
  // Create verification
  const dataCheckString = Array.from(params.entries())
    .sort()
    .map(([key, value]) => `${key}=${value}`)
    .join('\n');
  
  const secret = crypto
    .createHash('sha256')
    .update(botToken)
    .digest();
  
  const computed = crypto
    .createHmac('sha256', secret)
    .update(dataCheckString)
    .digest('hex');
  
  return computed === hash;
}
```

### User Experience

**Loading states everywhere:**
- When loading data - show spinner
- When sending transaction - disable button and show "Processing..."

**Clear error messages:**
- Don't show "Error: null"
- Tell user what happened: "Insufficient funds", "Network error"

**Offline detection:**
```typescript
export function useOnline() {
  const [online, setOnline] = useState(navigator.onLine);
  
  useEffect(() => {
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
  
  return online;
}
```

### Mobile Optimization

**Touch-friendly buttons:**
- Minimum 44x44 pixels (Apple recommendation)
- 12px gap between buttons

**Viewport:**
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
```

**Safe area for notch:**
```css
padding-top: max(env(safe-area-inset-top), 1rem);
```

**Test on real devices:**
- Don't rely only on Chrome DevTools
- Open real Telegram app and check

## Telegram Bot Integration

This allows users to open your app directly from Telegram.

### Step 1: Create Bot via @BotFather

1. Open Telegram and find @BotFather
2. Send `/newapp`
3. Follow instructions:
   - Choose existing bot or create new one
   - Specify app name
   - Specify app URL (e.g., https://my-app.vercel.app)
   - Upload app icon (100x100px)

### Step 2: Get Link

BotFather will give you link like:
```
https://t.me/YourBot?startapp=...
```

Share this link with users. When they open it - they'll be in your Telegram app.

### Step 3: Handle Data on Backend

When user clicks button in your app and sends data via `webApp.sendData()`:

```python
# Python Flask example
@app.route('/webhook', methods=['POST'])
def webhook():
    data = request.get_json()
    
    # Verify signature
    init_data = data['initData']
    if not verify_telegram_data(init_data, BOT_TOKEN):
        return {'error': 'Invalid signature'}, 401
    
    # Handle user action
    user_id = data['userId']
    action = data['action']
    
    # Save to DB, send notification, etc
    return {'status': 'ok'}
```

## Frequently Asked Questions (FAQ)

**Q: Can I use the app outside Telegram?**
A: Yes! There's fallback for development. When Telegram Web App API isn't available - hook creates mock user. This lets you develop locally and test in browser.

**Q: What blockchains are supported?**
A: Any that ethers.js supports: Ethereum, Polygon, Arbitrum, Optimism, TON, BSC, and 100+ others.

**Q: Can I use different framework instead of React?**
A: Yes, but you'll need to rewrite hooks. Telegram Web App API is universal - works with Vue, Svelte, Angular, vanilla JS.

**Q: How much does it cost to create Mini App?**
A: Free! All you need is your development time. Hosting can be free (Vercel, Netlify) or paid.

**Q: Can I monetize Mini App?**
A: Yes! Telegram provides built-in payments, ad integrations, and other monetization ways.

## Resources and Further Learning

- **This project**: https://github.com/ecodestudio-git/telegram-miniapp-starter
- [Official Telegram Bot API docs](https://core.telegram.org/bots/webapps)
- [ethers.js v6 documentation](https://docs.ethers.org/v6/)
- [TailwindCSS documentation](https://tailwindcss.com/docs)
- [React documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TON Ecosystem](https://ton.org/docs/)

## What's Next?

You're ready to build. Here's the action plan:

1. **Clone the repository**
   ```bash
   git clone https://github.com/ecodestudio-git/telegram-miniapp-starter.git
   cd telegram-miniapp-starter
   ```

2. **Modify components for your idea**
   - Replace StakingComponent with your functionality
   - Add new components
   - Customize UI for your brand

3. **Connect your smart contract**
   - Replace contract addresses in code
   - Use your ABI

4. **Test**
   - `npm run dev` for local testing
   - Create Telegram bot via BotFather
   - Test in real Telegram app

5. **Deploy**
   - `npm run build` for production build
   - Deploy to Vercel/Netlify
   - Get production link

6. **Share**
   - Share Telegram Mini App link with friends
   - Post in Reddit, Twitter, GitHub awesome-lists
   - Watch your app grow

## Conclusion

Telegram Mini Apps are the future of Web3. No downloads, no App Store fees, no friction. Just one click - and app loads.

With the right template (this one!) you can create production-ready app in hours. Not weeks - hours.

900 million Telegram users are waiting for your app. Start now.

---

**Built by [eCode Studio](https://ecode.studio)** - Web3 development, Telegram integrations, blockchain solutions.

**GitHub**: https://github.com/ecodestudio-git/telegram-miniapp-starter
