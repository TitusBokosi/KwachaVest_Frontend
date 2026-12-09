import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function BackButton({ onClick }) {
  return (
    <Button
      variant="ghost"
      onClick={onClick}
      className="text-muted-foreground hover:text-foreground gap-2"
    >
      <ArrowLeft className="w-4" />
      <span>Account</span>
    </Button>
  );
}
