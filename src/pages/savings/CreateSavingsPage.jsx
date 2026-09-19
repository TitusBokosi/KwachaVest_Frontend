import { CreateSavingsForm } from '@/features/savings/components/CreateSavingsForm';

export default function CreateSavingsPage() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center p py-8">
      <div className="w-full max-w-2xl">
        <CreateSavingsForm />
      </div>
    </div>
  );
}
