import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function StatsCard({
  title,
  value,
  description,
  icon: Icon,
}) {
  return (
    <Card className="min-w-0 overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0">
        <CardTitle className="min-w-0 truncate text-sm font-medium">
          {title}
        </CardTitle>

        {Icon && (
          <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
        )}
      </CardHeader>

      <CardContent className="min-w-0">
        <div className="truncate text-2xl font-bold tabular-nums">
          {value}
        </div>

        {description && (
          <p className="mt-1 truncate text-xs text-muted-foreground">
            {description}
          </p>
        )}
      </CardContent>
    </Card>
  );
}