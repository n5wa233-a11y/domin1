import Header from '@/components/Header';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function List() {
  const [list, setList] = useState<any[]>([]);

  useEffect(() => {
    const s = localStorage.getItem('manhwa-data');
    if (s) setList(JSON.parse(s));
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container py-8">
        <h2 className="text-2xl mb-4">قائمة المانهوا</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {list.map(m => (
            <Link key={m.id} href={`/manhwa/${m.id}`} className="block bg-card p-2 rounded-md">
              <img src={m.cover} className="rounded-md mb-2" />
              <p className="text-sm font-semibold">{m.titleAr}</p>
            </Link>
          ))}
          {list.length === 0 && <p className="text-muted">لم يتم إضافة أعمال بعد.</p>}
        </div>
      </main>
    </div>
  );
}