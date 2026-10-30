import { Outlet } from 'react-router-dom';
import piggyBank from '@/assets/piggyBank.png';
import Logo from '@/components/common/Logo';

export default function AuthLayout() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <Logo className="h-8 w-auto" />
        </div>

        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </div>
      </div>

      <div className="relative hidden bg-muted lg:block p-10">
        <img
          src={piggyBank}
          alt="KwachaVest savings"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  );
}
