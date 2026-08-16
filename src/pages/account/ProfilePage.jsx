import { ProfileForm } from '@/features/account/components/ProfileForm';

export default function ProfilePage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-medium">Profile</h2>
        <p className="text-sm text-muted-foreground">
          Update your personal information.
        </p>
      </div>

      <ProfileForm />
    </div>
  );
}
