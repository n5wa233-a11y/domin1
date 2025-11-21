import Header from '@/components/Header';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Home() {
  const [list, setList] = useState<any[]>([]);

  useEffect(() => {
    const s = localStorage.getItem('manhwa-data');
    if (s) setList(JSON.parse(s));
  }, []);

  const featured = list.slice(0, 5);
  const latest = list.slice(-8).reverse();
  const trending = [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 6);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container py-8">
        <section className="banner rounded-xl p-6 mb-8 header-gradient">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2">
              <h2 className="text-3xl font-bold">اكتشف أفضل المانهوا على Sparda Rexx</h2>
              <p className="text-muted mt-2">تصفح الأعمال المميزة، الأشهر والأحدث — بتصميم مستوحى من Azora وبهوية Sparda Rexx البنفسجية والذهبية.</p>
              <div className="mt-4 flex gap-3">
                <Link href="/list" className="px-4 py-2 rounded bg-primary text-white">عرض الكل</Link>
                <Link href="/admin" className="px-4 py-2 rounded border">لوحة الإدارة</Link>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="bg-gradient-to-br from-primary/40 to-gold/10 rounded-xl p-2">
                <img src="/sparda-rex-logo.png" alt="cover" className="w-full h-48 object-cover rounded-md shadow-glow" />
              </div>
            </div>
          </div>
        </section>
        <section className="mb-8">
          <h3 className="text-xl font-semibold mb-3">مميزة</h3>
          <div className="flex gap-4 overflow-x-auto pb-3">
            {featured.length ? featured.map(f => (
              <Link key={f.id} href={`/manhwa/${f.id}`} className="min-w-[260px]">
                <img src={f.cover} className="rounded-xl shadow-glow" />
                <p className="mt-2 text-sm font-semibold">{f.titleAr}</p>
              </Link>
            )) : <div className="text-muted">لا توجد أعمال مميزة بعد — أضف من لوحة الإدارة</div>}
          </div>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-semibold mb-3">الأحدث</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {latest.map(it => (
                <Link key={it.id} href={`/manhwa/${it.id}`} className="block bg-card p-2 rounded-md">
                  <img src={it.cover} className="rounded-md mb-2" />
                  <p className="text-sm font-semibold">{it.titleAr}</p>
                </Link>
              ))}
            </div>
          </div>
          <aside>
            <h4 className="text-lg font-semibold mb-3">الأكثر مشاهدة</h4>
            <div className="grid grid-cols-1 gap-3">
              {trending.map(t => (
                <Link key={t.id} href={`/manhwa/${t.id}`} className="flex items-center gap-3 bg-card p-2 rounded-md">
                  <img src={t.cover} className="w-16 h-20 object-cover rounded" />
                  <div>
                    <p className="text-sm font-semibold">{t.titleAr}</p>
                    <p className="text-xs text-muted">{t.rating || 0} ★</p>
                  </div>
                </Link>
              ))}
            </div>
          </aside>
        </section>
      </main>
      <footer className="text-center py-6 text-sm text-muted border-t border-border">جميع الحقوق محفوظة © {new Date().getFullYear()} Sparda Rexx</footer>
    </div>
  );
}