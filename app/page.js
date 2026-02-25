import Link from "next/link";
export default function Home() {
  return (
    <div style={{padding:40}}>
      <h1>Complaint Enterprise System</h1>
      <div style={{marginTop:20}}>
        <Link href="/complain">অভিযোগ করুন</Link> |
        <Link href="/complaints"> অভিযোগ দেখুন</Link> |
        <Link href="/admin"> Admin</Link>
      </div>
    </div>
  );
}
