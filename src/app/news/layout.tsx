export default function NewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Tidak ada Navbar dan Footer di sini */}
        {children}
      </body>
    </html>
  );
}