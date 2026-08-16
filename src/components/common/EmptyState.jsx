import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';

export function EmptyState({ title, description, action }) {
  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle>{title}</CardTitle>

        <CardDescription>{description}</CardDescription>
      </CardHeader>

      {action && (
        <CardContent className="flex justify-center">{action}</CardContent>
      )}
    </Card>
  );
}
