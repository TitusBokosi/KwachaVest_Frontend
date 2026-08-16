import { Outlet } from 'react-router-dom';

import Sidebar from '../components/layout/Sidebar';
import Topbar from '../components/layout/Topbar';

function AdminLayout() {
  return (
    <div className="min-h-screen flex bg-background">
      <Sidebar admin />

      <div className="flex-1 flex flex-col">
        <Topbar admin />

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
