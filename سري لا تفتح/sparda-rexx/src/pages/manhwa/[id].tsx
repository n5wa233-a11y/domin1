import { useRouter } from 'next/router';
import Header from '@/components/Header';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Detail() {
  const router = useRouter();
  const { id } = router.query;
  const [manhwa, setManhwa] = useState<any | null>(null);

  useEffect(() => {
    if (!id) return;
    const s = localStorage.getItem('manhwa-data');
    if (!s) return;
    const list = JSON.parse(s);
    const found = list.find((m: any) => String(m.id) === String(id));
    setManhwa(found || null);
  }, [id]);

  if (!manhwa) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <div className="container py-20 text-center">
          المانهوا غير موجودة<br />
          <Link href="/">العودة</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container py-8 grid md:grid-cols-3 gap-8">
        <div>
          <img src={manhwa.cover} alt={manhwa.titleAr} className="rounded-lg" />
        </div>
        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold">{manhwa.titleAr}</h1>
          <p className="text-muted my-2">{manhwa.title}</p>
          <div className="mt-4">
            <p className="text-sm text-muted">الوصف</p>
            <p className="mt-2">{manhwa.description}</p>
          </div>
          <div className="mt-6 flex gap-3">
            <button className="px-4 py-2 bg-primary rounded text-white">قراءة الآن</button>
            <button className="px-4 py-2 border rounded">إضافة للمفضلة</button>
          </div>
        </div>
      </main>
    </div>
  );
}