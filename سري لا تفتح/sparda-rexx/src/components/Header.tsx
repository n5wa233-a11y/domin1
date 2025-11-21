import Link from 'next/link';
import { APP_LOGO, APP_NAME } from '@/const';

export default function Header() { 
  return (
    <header className="w-full bg-card/90 backdrop-blur-md border-b border-border sticky top-0 z-40">
      <div className="container py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <img src={APP_LOGO} alt="logo" className="w-12 h-12 rounded-md object-cover" />
          <div>
            <div className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-l from-primary to-gold">
              {APP_NAME}
            </div>
            <div className="text-xs text-muted">Sparda Rex</div>
          </div>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/" className="text-sm">الرئيسية</Link>
          <Link href="/list" className="text-sm">قائمة المانهوا</Link>
          <Link href="/login" className="text-sm">تسجيل</Link>
        </nav>
      </div>
    </header>
  );
}