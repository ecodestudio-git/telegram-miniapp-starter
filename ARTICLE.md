# Telegram Mini App с Web3: Полный Гайд

Telegram имеет 900М+ юзеров. 80% мобильные. Идеально для Web3 приложений.

## Почему Telegram Mini Apps?

- **Мгновенный доступ** - нет скачивания, нет AppStore
- **Встроенная аутентификация** - юзер уже в Telegram
- **Кроссплатформа** - работает везде где Telegram
- **Web3 готово** - легко подключить ethers.js, wagmi

## Setup (5 минут)

```bash
git clone https://github.com/ecodestudio-git/telegram-miniapp-starter.git
cd telegram-miniapp-starter
npm install
npm run dev
```

Откроется на `localhost:5173` с примером стейкинга.

## Структура проекта

```
src/
├── App.tsx                 # Главный компонент
├── hooks/
│   └── useTelegramUI.ts   # Telegram API хук
├── components/
│   ├── StakingComponent.tsx # Стейкинг UI
│   └── UserProfile.tsx      # Профиль юзера
├── main.tsx
└── index.css
```

## Telegram Web App API

Хук `useTelegramUI` дает доступ к Telegram данным:

```typescript
export function useTelegramUI() {
  const [isReady, setIsReady] = useState(false);
  const [user, setUser] = useState<TelegramUser | null>(null);

  useEffect(() => {
    const webApp = window.Telegram?.WebApp;
    
    if (webApp) {
      webApp.ready();  // Сигнал Telegram что приложение готово
      setUser(webApp.user ?? null);  // Данные юзера
      setIsReady(true);
    } else {
      // Fallback для разработки
      setUser({ id: 123, first_name: 'Developer' });
      setIsReady(true);
    }
  }, []);

  return { isReady, user };
}
```

**Ключевые методы:**
- `webApp.ready()` - сигнал что приложение готово
- `webApp.user` - объект с данными юзера (id, first_name, username, photo_url)
- `webApp.expand()` - развернуть на полный экран
- `webApp.close()` - закрыть приложение
- `webApp.sendData(data)` - отправить данные боту

## Компонент профиля юзера

```typescript
interface User {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
}

export function UserProfile({ user, balance }: { user: User; balance: string }) {
  const displayName = [user.first_name, user.last_name].filter(Boolean).join(' ');

  return (
    <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-6 text-white">
      {/* Аватар */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 bg-white/20 rounded-full">
          {user.photo_url ? (
            <img src={user.photo_url} alt={displayName} className="w-full h-full rounded-full object-cover" />
          ) : (
            <div className="flex items-center justify-center h-full text-2xl font-bold">
              {user.first_name[0]}
            </div>
          )}
        </div>
        <div>
          <h2 className="text-xl font-bold">{displayName}</h2>
          {user.username && <p className="text-sm text-blue-100">@{user.username}</p>}
        </div>
      </div>

      {/* Баланс */}
      <div className="bg-white/10 backdrop-blur rounded-lg p-4">
        <p className="text-sm text-blue-100 mb-1">Your Balance</p>
        <p className="text-3xl font-bold">${balance}</p>
        <div className="flex gap-2 text-xs mt-2">
          <span className="px-2 py-1 bg-green-500/20 text-green-100 rounded">+$12.45 today</span>
          <span className="px-2 py-1 bg-blue-400/20 text-blue-100 rounded">Live</span>
        </div>
      </div>
    </div>
  );
}
```

## Компонент стейкинга

```typescript
export function StakingComponent({ onDeposit }: { onDeposit: () => void }) {
  const [amount, setAmount] = useState('1.0');
  const [loading, setLoading] = useState(false);

  const handleDeposit = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      alert('Invalid amount');
      return;
    }

    setLoading(true);
    try {
      // Здесь ваш Web3 код
      await new Promise(r => setTimeout(r, 2000)); // Mock
      
      alert(`Staked ${amount} ETH!`);
      setAmount('1.0');
      onDeposit();
    } catch (error) {
      alert('Transaction failed');
    } finally {
      setLoading(false);
    }
  };

  const dailyEarnings = (parseFloat(amount) * 0.184 / 365).toFixed(6);

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
      <h2 className="text-xl font-bold text-white mb-4">Stake & Earn</h2>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-900/50 rounded-lg p-3">
          <p className="text-xs text-slate-400">APY</p>
          <p className="text-2xl font-bold text-green-400">18.4%</p>
        </div>
        <div className="bg-slate-900/50 rounded-lg p-3">
          <p className="text-xs text-slate-400">Daily Reward</p>
          <p className="text-xl font-bold text-blue-400">{dailyEarnings} ETH</p>
        </div>
      </div>

      {/* Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-slate-300 mb-2">Amount (ETH)</label>
        <div className="flex gap-2">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="flex-1 px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-white"
            disabled={loading}
            step="0.1"
            min="0"
          />
          <button
            onClick={() => setAmount('10.0')}
            className="px-4 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg text-white"
            disabled={loading}
          >
            Max
          </button>
        </div>
      </div>

      {/* Button */}
      <button
        onClick={handleDeposit}
        disabled={loading}
        className={`w-full py-3 rounded-lg font-semibold ${
          loading ? 'bg-slate-600 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
        } text-white`}
      >
        {loading ? 'Processing...' : 'Deposit & Stake'}
      </button>

      <p className="text-xs text-slate-500 mt-4 text-center">No lockup period</p>
    </div>
  );
}
```

## Интеграция Web3 с ethers.js

```typescript
import { ethers } from 'ethers';

const STAKING_ADDRESS = '0x...'; // Ваш контракт
const STAKING_ABI = [...]; // ABI вашего контракта

export async function stake(amount: string) {
  try {
    // Получить provider и signer
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    
    // Создать инстанс контракта
    const contract = new ethers.Contract(
      STAKING_ADDRESS,
      STAKING_ABI,
      signer
    );

    // Отправить транзакцию
    const tx = await contract.stake(ethers.parseEther(amount));
    const receipt = await tx.wait();
    
    console.log('Staked!', receipt.transactionHash);
    return receipt;
  } catch (error) {
    console.error('Stake failed:', error);
    throw error;
  }
}
```

## Развертывание

### Локально (разработка)

```bash
npm run dev
```

### Production (Vercel)

```bash
npm run build
# Deploy dist/ папку на Vercel
```

### Custom сервер

```bash
npm run build
npm run preview
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
ENV NODE_ENV=production
CMD ["npm", "run", "preview"]
```

## Подключение к Telegram боту

1. Создать бота через @BotFather:
```
/newapp
@YourBot
YourApp
https://yourdomain.com/miniapp
```

2. Получить ссылку вида:
```
https://t.me/YourBot?startapp=...
```

3. Юзеры откроют приложение прямо в Telegram

## Best Practices

### Performance
- Загрузка < 2 секунды
- Code splitting для компонентов
- Lazy loading для образов
- Минимизировать Web3 calls

### Security
- Никогда не храните приватные ключи на фронте
- Используйте hardware wallets (MetaMask, TonConnect)
- Проверяйте транзакции перед отправкой
- Используйте `webApp.initData` для верификации на бэкенде

### UX
- Loading states для всех асинк операций
- Понятные error messages
- Offline fallbacks
- Touch-friendly buttons (min 44px)

### Mobile
- Тестируйте в реальном Telegram приложении
- Проверьте на разных размерах экранов
- Оптимизируйте для low-end devices
- Минимизируйте bandwidth

## Ресурсы

- **Это приложение**: https://github.com/ecodestudio-git/telegram-miniapp-starter
- [Telegram Bot API Docs](https://core.telegram.org/bots/webapps)
- [ethers.js v6 Docs](https://docs.ethers.org/v6/)
- [TailwindCSS](https://tailwindcss.com/)
- [TON Smart Contracts](https://ton.org/)

## Что дальше?

1. Клонируйте репо: `git clone https://github.com/ecodestudio-git/telegram-miniapp-starter.git`
2. Замените примеры на ваш код
3. Подключите ваш смарт контракт
4. Развертните на production
5. Поделитесь в Telegram сообществах

## FAQ

**Q: Работает ли вне Telegram?**
A: Да, есть fallback для разработки. `useTelegramUI` хук создает mock юзера если Web App API нет.

**Q: Какие блокчейны поддерживаются?**
A: Любые которые поддерживает ethers.js (Ethereum, Polygon, Arbitrum, TON, etc).

**Q: Можно ли использовать другую框架вместо React?**
A: Да, но придется переписать хуки. Telegram Web App API универсальна.

**Q: Как отправлять данные боту?**
A: Используйте `webApp.sendData('data')` - бот получит в `web_app_data` callback.

---

Made by [eCode Studio](https://ecode.studio)
