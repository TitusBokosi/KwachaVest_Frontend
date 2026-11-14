import { CreateSavingsForm } from '@/features/savings/components/CreateSavingsForm';

export default function CreateSavingsPage() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] justify-center px-4 py-6 sm:px-6 sm:py-8 lg:items-center">
      <div className="w-full max-w-6xl">
        <CreateSavingsForm />
      </div>
    </div>
  );
}
