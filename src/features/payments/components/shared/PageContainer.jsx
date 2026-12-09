export function PageContainer({ children, className = '' }) {
  return (
    <main className={`w-full min-w-0 max-w-5xl mx-auto ${className}`}>
      {children}
    </main>
  );
}
