export function AdminPageHeader({ title, description }: { title: string; description: string }) {
  return (
    <header className="mb-6 flex flex-col gap-1">
      <h1 className="text-admin-title font-semibold">{title}</h1>
      <p className="text-body-sm text-foreground-secondary">{description}</p>
    </header>
  );
}
