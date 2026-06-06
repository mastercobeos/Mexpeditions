import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '6rem 1rem' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>404</h1>
      <p style={{ fontSize: '1.125rem', marginBottom: '2rem', color: '#6B6862' }}>
        Page not found
      </p>
      <Link href="/" style={{ color: '#1B3A2F', fontWeight: 600, textDecoration: 'underline' }}>
        Back to home
      </Link>
    </div>
  );
}
