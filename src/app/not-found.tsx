import Link from 'next/link';
export default function NotFound() {
  return (
    <main id="main" className="not-found">
      <div className="eyebrow">A SMALL DETOUR</div>
      <h1>That page isn’t here.</h1>
      <p>There’s still something useful to discover.</p>
      <Link href="/#collection" className="button dark">
        Explore the collection
      </Link>
    </main>
  );
}
