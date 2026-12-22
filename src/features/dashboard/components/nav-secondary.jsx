'use client';

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
} from '@/components/ui/sidebar';
import { ThemeToggle } from '@/components/theme-toggle';

export function NavSecondary(props) {
  return (
    <SidebarGroup {...props}>
      <SidebarGroupContent>
        <SidebarMenu>
          <ThemeToggle></ThemeToggle>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
