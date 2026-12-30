import Link from "next/link";

export default function RenderingPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Rendering</h1>
      <ul>
        <li><Link href="/rendering/csr">CSR</Link></li>
        <li><Link href="/rendering/ssr">SSR</Link></li>
        <li><Link href="/rendering/ssg">SSG</Link></li>
      </ul>
    </div>
  );
}
