export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Tidak ada Navbar dan Footer */}
        {children}
      </body>
    </html>
  );
}
