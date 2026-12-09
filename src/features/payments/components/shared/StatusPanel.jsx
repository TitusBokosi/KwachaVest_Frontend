export function StatusPanel({
  icon: Icon,
  tone = 'primary',
  title,
  description,
  children,
}) {
  const tones = {
    primary: {
      icon: 'bg-primary/10 text-primary',
      border: 'border-border',
      heading: 'text-foreground',
    },
    success: {
      icon: 'bg-emerald-500/10 text-emerald-600',
      border: 'border-emerald-500/20',
      heading: 'text-foreground',
    },
    danger: {
      icon: 'bg-destructive/10 text-destructive',
      border: 'border-destructive/20',
      heading: 'text-destructive',
    },
    warning: {
      icon: 'bg-amber-500/10 text-amber-600',
      border: 'border-amber-500/20',
      heading: 'text-foreground',
    },
  };
  const styles = tones[tone];

  return (
    <div
      className={`w-full max-w-lg mx-auto rounded-2xl border bg-card p-5 sm:p-8 ${styles.border}`}
    >
      <div className="flex flex-col items-center text-center">
        <div
          className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center ${styles.icon}`}
        >
          <Icon className="w-7 h-7 sm:w-8 sm:h-8" />
        </div>
        <div className="mt-5 space-y-2 max-w-sm">
          <h2
            className={`text-xl sm:text-2xl font-bold tracking-tight ${styles.heading}`}
          >
            {title}
          </h2>
          {description && (
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
        </div>
        {children && <div className="w-full mt-7">{children}</div>}
      </div>
    </div>
  );
}
