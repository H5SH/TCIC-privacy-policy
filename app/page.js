import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <h1 style={{ fontSize: 32, marginBottom: 8 }}>Tracheostomy Care (Children) – Legal</h1>
      <p style={{ color: '#444' }}>
        This mini-site hosts the legal pages that accompany the mobile application.
      </p>

      <ul style={{ marginTop: 24 }}>
        <li><Link href="/privacy-policy">Privacy Policy</Link></li>
      </ul>

      {/* <section style={{ marginTop: 40, padding: 16, background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: 12 }}>
        <h2 style={{ fontSize: 20, marginBottom: 8 }}>How to customize</h2>
        <p>Open <code>app/privacy-policy/page.js</code> and replace placeholders like <code>[App Name]</code>, <code>[Contact Email]</code>, and <code>[Effective Date]</code>.</p>
      </section> */}
    </div>
  );
}
