import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Icon from '../ui/Icon';
import IconButton from '../ui/IconButton';
import PageHeader from '../ui/PageHeader';
import { componentColors } from '../../constants/colors';
import { headerLayout, mainLayout } from '../../constants/layout';

export default function LandingPage() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="h-screen bg-bg-primary flex flex-col">
      <PageHeader
        left={<Icon src="/icons/logo2_icon_128.svg" size={64} color={componentColors.main_CW_logo} alt="Centwise logo" />}
        center={<Icon src="/icons/CTT_icon_128.svg" size={120} color={componentColors.main_CW_text} alt="Centwise" />}
        right={(
          <IconButton
            onClick={handleLogout}
            src="/icons/logout_icon_64.svg"
            color={componentColors.main_logout}
            boxSize={headerLayout.sideSize}
            alt="Logout"
          />
        )}
      />

      <main className="flex-1 flex flex-col" style={{ paddingTop: headerLayout.height }}>
        <div className="flex flex-col items-center justify-center" style={{ flex: mainLayout.addExpense.flex }}>
          <NavButton onClick={() => navigate('/add')} icon="/icons/addexpense_icon_128.svg" alt="Add Expense" color={componentColors.main_add_exp} size={mainLayout.addExpense.size} />
        </div>
        <div className="flex flex-col items-center justify-center" style={{ flex: mainLayout.report.flex }}>
          <NavButton onClick={() => navigate('/report')} icon="/icons/report_icon_128.svg" alt="View Report" color={componentColors.main_rep_exp} size={mainLayout.report.size} />
        </div>
        <div className="flex flex-col items-center justify-center" style={{ flex: mainLayout.history.flex }}>
          <NavButton onClick={() => navigate('/history')} icon="/icons/expense_history_icon_128.svg" alt="Expense History" color={componentColors.main_hist_exp} size={mainLayout.history.size} />
        </div>
      </main>
    </div>
  );
}

function NavButton({ onClick, icon, alt, color, size }) {
  return (
    <button
      onClick={onClick}
      aria-label={alt}
      style={{ width: size, height: size }}
      className="
        shrink-0 flex items-center justify-center select-none
        transition-opacity hover:opacity-70 active:opacity-50
      "
    >
      <Icon src={icon} color={color} alt={alt} />
    </button>
  );
}
