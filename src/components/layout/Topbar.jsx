import { Bell, Menu } from 'lucide-react';

import { Button } from '../ui/button';
import { Avatar, AvatarFallback } from '../ui/avatar';

function Topbar({ admin = false }) {
  return (
    <header className="h-16 border-b flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu />
        </Button>

        <h2 className="font-semibold">{admin ? 'Admin Panel' : 'Dashboard'}</h2>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon">
          <Bell size={18} />
        </Button>

        <Avatar>
          <AvatarFallback>TV</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}

export default Topbar;
