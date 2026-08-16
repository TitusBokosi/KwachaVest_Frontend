import { Outlet } from 'react-router-dom';

import { AppSidebar } from '@/features/dashboard/components/app-sidebar';
import { SiteHeader } from '@/features/dashboard/components/site-header';

import {
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';

export default function DashboardPage() {
  return (
    <Outlet />
  );
}