import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export default function LandingPage() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-surface-bg flex flex-col p-6">
      <header className="flex justify-between items-center mb-12">
        <h1 className="text-2xl font-bold text-brand-yellow">Centwise</h1>
        <button
          onClick={handleLogout}
          className="text-gray-500 hover:text-white text-sm transition-colors px-3 py-2"
        >
          Logout
        </button>
      </header>

      {currentUser && (
        <p className="text-gray-600 text-sm mb-8">
          Hello, {currentUser.displayName?.split(' ')[0] ?? 'there'}
        </p>
      )}

      <main className="flex-1 flex flex-col gap-4 max-w-sm w-full mx-auto">
        <NavButton
          onClick={() => navigate('/add')}
          color="bg-brand-yellow text-gray-900 hover:brightness-110"
          icon="+"
          label="Add Expense"
        />
        <NavButton
          onClick={() => navigate('/report')}
          color="bg-brand-purple text-white hover:brightness-110"
          icon="📄"
          label="View Report"
        />
        <NavButton
          onClick={() => navigate('/history')}
          color="bg-brand-yellow text-gray-900 hover:brightness-110"
          icon="📋"
          label="Expense History"
        />
      </main>
    </div>
  );
}

function NavButton({ onClick, color, icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full ${color} font-bold rounded-2xl
        min-h-[80px] text-xl flex items-center justify-center gap-3
        transition-all duration-150 select-none
      `}
    >
      <span className="text-2xl" aria-hidden="true">{icon}</span>
      {label}
    </button>
  );
}
