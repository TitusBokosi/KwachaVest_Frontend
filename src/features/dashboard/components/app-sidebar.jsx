import * as React from 'react';
import { NavLink } from 'react-router-dom';

import { NavSecondary } from '@/features/dashboard/components/nav-secondary';
import { NavUser } from '@/features/dashboard/components/nav-user';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from '@/components/ui/sidebar';

import {
  LayoutDashboardIcon,
  WalletIcon,
  ArrowLeftRightIcon,
  CreditCardIcon,
  CircleHelpIcon,
  Settings2Icon,
  CommandIcon,
  ShieldIcon,
  UsersIcon,
  FolderLockIcon,
  ScrollTextIcon,
} from 'lucide-react';

import { useAuthStore } from '@/features/auth/stores/authStore';
import { ROUTES } from '@/constants/Routes';

// ----- nav items --------------------------------------------------------
const navUser = [
  {
    title: 'Dashboard',
    url: ROUTES.DASHBOARD,
    icon: <LayoutDashboardIcon />,
    end: true,
  },
  {
    title: 'Savings',
    url: ROUTES.SAVINGS,
    icon: <WalletIcon />,
  },
  {
    title: 'Transactions',
    url: ROUTES.TRANSACTIONS,
    icon: <ArrowLeftRightIcon />,
  },
  {
    title: 'Saved Payment Methods',
    url: ROUTES.SAVED_METHODS,
    icon: <CreditCardIcon />,
  },
];

const navAdmin = [
  {
    title: 'Admin Dashboard',
    url: ROUTES.ADMIN_DASHBOARD,
    icon: <ShieldIcon />,
    end: true,
  },
  {
    title: 'Manage Users',
    url: ROUTES.ADMIN_USERS,
    icon: <UsersIcon />,
  },
  {
    title: 'Manage Savings',
    url: ROUTES.ADMIN_SAVINGS,
    icon: <FolderLockIcon />,
  },
  {
    title: 'Audit Logs',
    url: ROUTES.ADMIN_AUDIT_LOGS,
    icon: <ScrollTextIcon />,
  },
];

const navSecondaryItems = [
  { title: 'Account', url: ROUTES.ACCOUNT_PROFILE, icon: <Settings2Icon /> },
  { title: 'Get Help', url: '#', icon: <CircleHelpIcon /> },
];

// ----- NavItem helper ---------------------------------------------------
// On mobile the sidebar renders as a Sheet drawer — close it after navigation.
// On desktop the sidebar stays open after clicking a link.
function NavItem({ item }) {
  const { isMobile, setOpenMobile } = useSidebar();

  const handleClick = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        tooltip={item.title}
        render={
          <NavLink to={item.url} end={item.end ?? false} onClick={handleClick} />
        }
      >
        {item.icon}
        <span>{item.title}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

// ----- AppSidebar -------------------------------------------------------
export function AppSidebar({ ...props }) {
  const user = useAuthStore((state) => state.user);
  const isAdmin = user?.role === 'ADMIN';
  const name = [user?.firstName, user?.lastName].filter(Boolean).join(' ') || 'User';

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      {/* ---- Header / Brand ---- */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5!"
              render={<NavLink to={ROUTES.DASHBOARD} />}
            >
              <CommandIcon className="size-5!" />
              <span className="text-base font-semibold">KwachaVest</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {/* ---- Main Navigation ---- */}
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarMenu>
            {navUser.map((item) => (
              <NavItem key={item.title} item={item} />
            ))}
          </SidebarMenu>
        </SidebarGroup>

        {/* ---- Admin Section (only visible to admins) ---- */}
        {isAdmin && (
          <>
            <SidebarSeparator />
            <SidebarGroup>
              <SidebarGroupLabel className="text-amber-500/80">
                Admin
              </SidebarGroupLabel>
              <SidebarMenu>
                {navAdmin.map((item) => (
                  <NavItem key={item.title} item={item} />
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </>
        )}

        {/* ---- Secondary (Settings, Help) ---- */}
        <NavSecondary items={navSecondaryItems} className="mt-auto" />
      </SidebarContent>

      {/* ---- Footer / User ---- */}
      <SidebarFooter>
        <NavUser name={name} email={user?.email} />
      </SidebarFooter>
    </Sidebar>
  );
}
