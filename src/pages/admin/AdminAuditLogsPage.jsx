import { useState } from 'react';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

import { LoadingSpinner } from '@/components/common/LoadingSpinner';

import { useAuditLogs } from '@/features/admin/hooks/useAuditLogs';

export default function AdminAuditLogsPage() {
  const [action, setAction] = useState('');
  const [entityType, setEntityType] = useState('');

  const { data, isLoading, error } = useAuditLogs({
    ...(action.trim() && { action: action.trim() }),
    ...(entityType.trim() && {
      entityType: entityType.trim(),
    }),
    page: 1,
    pageSize: 50,
  });

  if (isLoading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-center text-destructive">
        Unable to load audit logs.
      </div>
    );
  }

  const logs = extractItems(data);

  return (
    <div className="w-full min-w-0 space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Audit Logs
        </h1>

        <p className="text-sm text-muted-foreground">
          Review administrative activity across the platform.
        </p>
      </div>

      <div className="flex min-w-0 flex-col gap-3 sm:flex-row">
        <input
          value={action}
          onChange={(event) => setAction(event.target.value)}
          placeholder="Filter by action"
          className="h-10 w-full rounded-md border bg-background px-3 text-sm sm:max-w-xs"
        />

        <input
          value={entityType}
          onChange={(event) => setEntityType(event.target.value)}
          placeholder="Filter by entity type"
          className="h-10 w-full rounded-md border bg-background px-3 text-sm sm:max-w-xs"
        />
      </div>

      {logs.length === 0 ? (
        <Card>
          <CardContent className="flex min-h-[200px] items-center justify-center">
            <p className="text-sm text-muted-foreground">
              No audit logs found.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {logs.map((log) => (
            <Card key={log.id}>
              <CardContent className="min-w-0 p-4">
                <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 space-y-2">
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                      <Badge variant="outline">
                        {log.action ?? 'Unknown action'}
                      </Badge>

                      {log.entityType && (
                        <Badge variant="secondary">
                          {log.entityType}
                        </Badge>
                      )}
                    </div>

                    <p className="break-words text-sm">
                      {log.description ??
                        log.message ??
                        'Administrative activity recorded.'}
                    </p>

                    {log.userId && (
                      <p className="break-all text-xs text-muted-foreground">
                        User: {log.userId}
                      </p>
                    )}
                  </div>

                  <time className="shrink-0 text-xs text-muted-foreground">
                    {formatDate(log.createdAt)}
                  </time>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function extractItems(response) {
  if (Array.isArray(response)) {
    return response;
  }

  if (Array.isArray(response?.data)) {
    return response.data;
  }

  if (Array.isArray(response?.data?.data)) {
    return response.data.data;
  }

  if (Array.isArray(response?.data?.items)) {
    return response.data.items;
  }

  if (Array.isArray(response?.items)) {
    return response.items;
  }

  return [];
}

function formatDate(value) {
  if (!value) return '—';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleString();
}