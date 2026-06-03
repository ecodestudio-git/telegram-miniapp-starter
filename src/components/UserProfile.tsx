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
  const displayName = [user.first_name, user.last_name].filter(Boolean).join(' ');
  const initials = (user.first_name[0] + (user.last_name?.[0] || '')).toUpperCase();

  return (
    <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-6 text-white">
      {/* Avatar & Name */}
      <div className="flex items-center gap-4 mb-6">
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
        <div>
          <h2 className="text-xl font-bold">{displayName}</h2>
          {user.username && <p className="text-sm text-blue-100">@{user.username}</p>}
        </div>
      </div>

      {/* Balance Card */}
      <div className="bg-white/10 backdrop-blur rounded-lg p-4 border border-white/20">
        <p className="text-sm text-blue-100 mb-1">Your Balance</p>
        <p className="text-3xl font-bold mb-2">${balance}</p>
        <div className="flex gap-2 text-xs">
          <span className="px-2 py-1 bg-green-500/20 text-green-100 rounded">+$12.45 today</span>
          <span className="px-2 py-1 bg-blue-400/20 text-blue-100 rounded">Live Updates</span>
        </div>
      </div>
    </div>
  );
}
