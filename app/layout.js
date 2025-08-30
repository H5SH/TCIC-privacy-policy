export const metadata = {
  title: "Privacy Policy | Tracheostomy Care App",
  description: "Privacy Policy for the Tracheostomy Care (Children) mobile application.",
  metadataBase: new URL("https://example.com"),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial' }}>
        <main style={{ maxWidth: 880, margin: '0 auto', padding: '2rem' }}>{children}</main>
        <footer style={{ maxWidth: 880, margin: '2rem auto', padding: '2rem', borderTop: '1px solid #eee', fontSize: 14, color: '#444' }}>
          <p>© {new Date().getFullYear()} KarbonIon.</p>
        </footer>
      </body>
    </html>
  );
}
