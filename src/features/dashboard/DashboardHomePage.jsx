import { SectionCards } from '@/features/dashboard/components/section-cards';
import { Savings } from './components/savings';

export default function DashboardHomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
          <SectionCards />
          <Savings />
        </div>
      </div>
    </div>
  );
}
