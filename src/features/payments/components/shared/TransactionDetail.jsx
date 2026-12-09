export function TransactionDetail({
  label,
  children,
  valueClassName = '',
}) {
  return (
    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between py-3 border-b last:border-b-0 border-border/70">
      <span className="text-sm text-muted-foreground shrink-0">{label}</span>
      <span
        className={`text-sm font-medium text-foreground sm:text-right min-w-0 break-words ${valueClassName}`}
      >
        {children}
      </span>
    </div>
  );
}
