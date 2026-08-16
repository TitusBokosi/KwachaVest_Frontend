import { NavLink } from 'react-router-dom';

import { cn } from '@/lib/utils';
import { ROUTES } from '@/constants/Routes';

const accountLinks = [
  { title: 'Profile', href: ROUTES.ACCOUNT_PROFILE },
  { title: 'Change Password', href: ROUTES.ACCOUNT_CHANGE_PASSWORD },
  { title: 'Sessions', href: ROUTES.ACCOUNT_SESSIONS },
];

export function AccountNav() {
  return (
    <nav className="flex flex-wrap gap-2 border-b pb-4">
      {accountLinks.map((link) => (
        <NavLink
          key={link.href}
          to={link.href}
          className={({ isActive }) =>
            cn(
              'rounded-md px-3 py-2 text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground',
            )
          }
        >
          {link.title}
        </NavLink>
      ))}
    </nav>
  );
}
