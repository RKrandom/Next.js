import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>root page content</h1>
      <Link href="/hello">Go to ABC Page</Link>
    </div>
  
  );
}
