import Link from 'next/link';
import { Asterisk } from 'lucide-react';
export function Footer() {
  return (
    <footer className="footer">
      <div>
        <Link href="/" className="wordmark">
          <Asterisk size={29} /> FORM <span>&</span> FIELD
        </Link>
        <p>Useful objects. Meaningful connections.</p>
      </div>
      <div className="footer-links">
        <Link href="/#collection">The collection</Link>
        <Link href="/#faq">Questions, answered</Link>
        <Link href="/privacy">Privacy & enquiries</Link>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Form & Field. Concept storefront.</span>
        <span>Thoughtfully made for everyday moments.</span>
      </div>
    </footer>
  );
}
