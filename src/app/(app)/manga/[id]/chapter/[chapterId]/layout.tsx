
// This is a root layout, so it should not be wrapped in any other layout.
// By defining <html> and <body> here, we opt out of the parent layout.
export default function ChapterReaderLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
        <body>
            {children}
        </body>
    </html>
  );
}
