
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background">
      <main>{children}</main>
    </div>
  );
}
