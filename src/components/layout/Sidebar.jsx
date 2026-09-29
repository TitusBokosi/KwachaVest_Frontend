import {
  LayoutDashboard,
  Wallet,
  ArrowLeftRight,
  CreditCard,
  User,
  Settings,
  ShieldCheck,
} from 'lucide-react';

import { NavLink } from 'react-router-dom';

import { cn } from '../../lib/utils';
import Logo from '../common/Logo';

const userLinks = [
  {
    name: 'Dashboard',
    path: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    name: 'Savings',
    path: '/savings',
    icon: Wallet,
  },
  {
    name: 'Transactions',
    path: '/transactions',
    icon: ArrowLeftRight,
  },
  {
    name: 'Payments',
    path: '/payments',
    icon: CreditCard,
  },
  {
    name: 'Profile',
    path: '/profile',
    icon: User,
  },
];

const adminLinks = [
  {
    name: 'Admin Dashboard',
    path: '/admin',
    icon: ShieldCheck,
  },
  {
    name: 'Users',
    path: '/admin/users',
    icon: User,
  },
  {
    name: 'Savings',
    path: '/admin/savings',
    icon: Wallet,
  },
];

function Sidebar({ admin = false }) {
  const links = admin ? adminLinks : userLinks;

  return (
    <aside className="hidden md:flex w-64 flex-col border-r bg-background">
      <div className="h-16 flex items-center px-6 border-b">
        <Logo className="h-8 w-auto" />
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-muted',
                )
              }
            >
              <Icon size={18} />

              {link.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t p-4 text-sm text-muted-foreground">
        KwachaVest MVP
      </div>
    </aside>
  );
}

export default Sidebar;
