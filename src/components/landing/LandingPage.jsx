import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Icon from '../ui/Icon';
import IconButton from '../ui/IconButton';

export default function LandingPage() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col">
      <header className="flex justify-between items-center px-4 py-3 border-b border-bg-tertiary shrink-0">
        <div className="flex items-center gap-2">
          <Icon src="/icons/logo2_icon_128.svg" size={64} color="#ffd700" alt="Centwise logo" />
          <Icon src="/icons/CTT_icon_128.svg" size={128} color="#ffd700" alt="Centwise" />
        </div>
        <IconButton
          onClick={handleLogout}
          src="/icons/logout_icon_64.svg"
          color="#f0f0f0"
          boxSize={76}
          alt="Logout"
        />
      </header>

      <div className="p-4 flex-1 flex flex-col">
        <main className="flex flex-col items-center gap-3 w-full mt-8">
          <NavButton onClick={() => navigate('/add')} icon="/icons/addexpense_icon_128.svg" alt="Add Expense" />
          <NavButton onClick={() => navigate('/report')} icon="/icons/report_icon_128.svg" alt="View Report" />
          <NavButton onClick={() => navigate('/history')} icon="/icons/expense_history_icon_128.svg" alt="Expense History" />
        </main>
      </div>
    </div>
  );
}

function NavButton({ onClick, icon, alt }) {
  return (
    <button
      onClick={onClick}
      aria-label={alt}
      style={{ width: 160, height: 160 }}
      className="
        rounded shrink-0
        bg-bg-secondary border-2 border-bg-tertiary
        flex items-center justify-center
        transition-colors duration-150 select-none
        hover:border-accent-yellow active:bg-bg-tertiary
      "
    >
      <Icon src={icon} color="#f0f0f0" alt={alt} />
    </button>
  );
}
