import { Badge } from '@/components/ui/badge';

const statusStyles = {
  ACTIVE: 'default',
  PAUSED: 'secondary',
  FROZEN: 'destructive',
  CANCELLED: 'outline',
};

export function SavingsStatusBadge({ status }) {
  return <Badge variant={statusStyles[status] || 'outline'}>{status}</Badge>;
}
