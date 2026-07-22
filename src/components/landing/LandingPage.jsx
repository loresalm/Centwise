import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Icon from '../ui/Icon';
import IconButton from '../ui/IconButton';
import { componentColors } from '../../constants/colors';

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
        <div className="flex items-center gap-2 justify-center">
          <Icon src="/icons/logo2_icon_128.svg" size={64} color={componentColors.main_CW_logo} alt="Centwise logo" />
          <Icon src="/icons/CTT_icon_128.svg" size={155} color={componentColors.main_CW_text} alt="Centwise" />
        </div>
        <IconButton
          onClick={handleLogout}
          src="/icons/logout_icon_64.svg"
          color={componentColors.main_logout}
          boxSize={76}
          alt="Logout"
        />
      </header>

      <div className="p-4 flex-1 flex flex-col">
        <main className="flex flex-col items-center gap-3 w-full mt-8">
          <NavButton onClick={() => navigate('/add')} icon="/icons/addexpense_icon_128.svg" alt="Add Expense" color={componentColors.main_add_exp} />
          <NavButton onClick={() => navigate('/report')} icon="/icons/report_icon_128.svg" alt="View Report" color={componentColors.main_rep_exp} />
          <NavButton onClick={() => navigate('/history')} icon="/icons/expense_history_icon_128.svg" alt="Expense History" color={componentColors.main_hist_exp} />
        </main>
      </div>
    </div>
  );
}

function NavButton({ onClick, icon, alt, color }) {
  return (
    <button
      onClick={onClick}
      aria-label={alt}
      style={{ width: 160, height: 160 }}
      className="
        shrink-0 flex items-center justify-center select-none
        transition-opacity hover:opacity-70 active:opacity-50
      "
    >
      <Icon src={icon} color={color} alt={alt} />
    </button>
  );
}
