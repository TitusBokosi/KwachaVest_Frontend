import { ChangePasswordForm } from '@/features/account/components/ChangePasswordForm';

export default function ChangePasswordPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-medium">Change Password</h2>
        <p className="text-sm text-muted-foreground">
          Choose a strong password you do not use elsewhere.
        </p>
      </div>

      <ChangePasswordForm />
    </div>
  );
}
