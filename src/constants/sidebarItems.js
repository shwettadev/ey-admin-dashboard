import {
  Home as HomeIcon,
  CreditCard as CreditCardIcon,
  Assessment as AssessmentIcon,
  Email as EmailIcon,
  Chat as ChatIcon,
  Event as EventIcon,
  Description as DescriptionIcon,
  People as PeopleIcon,
  Settings as SettingsIcon,
} from '@mui/icons-material';

export const MENU_ITEMS = [
  { id: 'dashboards', label: 'Dashboards', icon: HomeIcon, badge: 'NEW', hasSubmenu: true },
  { id: 'crm', label: 'CRM', icon: CreditCardIcon },
  { id: 'analytics', label: 'Analytics', icon: AssessmentIcon },
  { id: 'email', label: 'Email', icon: EmailIcon },
  { id: 'chat', label: 'Chat', icon: ChatIcon },
  { id: 'calendar', label: 'Calendar', icon: EventIcon },
  { id: 'invoice', label: 'Invoice', icon: DescriptionIcon },
  { id: 'user', label: 'User', icon: PeopleIcon },
];

export const SUBMENU_ITEMS = [
  { label: 'Dashboard', id: 'dashboard-main' },
  { label: 'Analytics', id: 'dashboard-analytics' },
];

export const SETTINGS_ITEMS = [
  { id: 'pages', label: 'Pages', icon: DescriptionIcon, hasSubmenu: true },
  { id: 'user-management', label: 'User Management', icon: PeopleIcon },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
];
