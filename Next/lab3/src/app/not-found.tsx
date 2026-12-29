import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center py-10">
      <h1 className="text-3xl font-bold mb-4">404 - Not Found</h1>
      <Link href="/" className="text-brand hover:underline">Go home</Link>
    </div>
  );
}
