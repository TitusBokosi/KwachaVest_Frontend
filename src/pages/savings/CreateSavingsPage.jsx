import { useState } from 'react';

import { CreateSavingsForm } from '@/features/savings/components/CreateSavingsForm';

export default function CreateSavingsPage() {
  const [type, setType] = useState('TARGET_BASED');

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold">Create Savings Account</h1>

        <p className="text-muted-foreground">
          Choose your savings goal and start building your future.
        </p>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => setType('TARGET_BASED')}
          className={`rounded-md px-4 py-2 border ${
            type === 'TARGET_BASED' ? 'bg-primary text-primary-foreground' : ''
          }`}
        >
          Target Based
        </button>

        <button
          onClick={() => setType('TIME_BASED')}
          className={`rounded-md px-4 py-2 border ${
            type === 'TIME_BASED' ? 'bg-primary text-primary-foreground' : ''
          }`}
        >
          Time Based
        </button>
      </div>

      <CreateSavingsForm type={type} />
    </div>
  );
}
