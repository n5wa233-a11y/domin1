import Header from '@/components/Header';
import { useEffect, useState } from 'react';
const ADMIN_EMAIL = 'n5wa233@gmail.com';
export default function AdminPage(){
  const [email,setEmail]=useState('');
  const [list,setList]=useState<any[]>([]);
  const [form,setForm]=useState<any>({title:'',titleAr:'',cover:'/sparda-rex-logo.png',rating:4,chapters:1,status:'مستمر',genre:[],description:'',isNew:true});
  useEffect(()=>{ const s=localStorage.getItem('manhwa-data'); if(s) setList(JSON.parse(s)); },[]);
  useEffect(()=>{ localStorage.setItem('manhwa-data', JSON.stringify(list)); },[list]);
  if(email !== ADMIN_EMAIL){
    return (<div className="min-h-screen bg-background text-foreground"><Header/><div className="container py-12"><div className="max-w-lg mx-auto bg-card p-6 rounded"><h2 className="text-xl mb-3">لوحة الإدارة</h2><p className="mb-3">أدخل البريد لتسجيل الدخول (تجريبي)</p><input className="w-full p-2 mb-3" placeholder="example@mail.com" onChange={(e)=> setEmail(e.target.value)} /><div className="flex gap-2"><button onClick={()=> setEmail('n5wa233@gmail.com')} className="px-3 py-2 border rounded">تسجيل كمدير</button></div><p className="mt-4 text-sm text-muted">البريد المصرح: <strong>{ADMIN_EMAIL}</strong></p></div></div></div>);
  }
  const handleFile = (e:any) => {
    const f = e.target.files?.[0];
    if(!f) return;
    const reader = new FileReader();
    reader.onload = ()=> setForm((p:any)=> ({...p, cover: reader.result}));
    reader.readAsDataURL(f);
  };
  const addItem = (e:any)=>{ e.preventDefault(); setList(prev=> [{...form, id: Date.now()}, ...prev]); setForm({title:'',titleAr:'',cover:'/sparda-rex-logo.png',rating:4,chapters:1,status:'مستمر',genre:[],description:'',isNew:true}); };
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <div className="container py-8">
        <h2 className="text-2xl mb-4">لوحة الإدارة</h2>
        <form onSubmit={addItem} className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-card p-4 rounded">
          <input placeholder="title (EN)" value={form.title} onChange={(e)=> setForm({...form, title: e.target.value})} className="p-2" />
          <input placeholder="title (AR)" value={form.titleAr} onChange={(e)=> setForm({...form, titleAr: e.target.value})} className="p-2" />
          <input type="file" accept="image/*" onChange={handleFile} className="p-2" />
          <input placeholder="genres comma" value={(form.genre||[]).join(', ')} onChange={(e)=> setForm({...form, genre: e.target.value.split(',').map((s:any)=>s.trim())})} className="p-2" />
          <textarea placeholder="description" value={form.description} onChange={(e)=> setForm({...form, description: e.target.value})} className="p-2 col-span-2" />
          <div className="col-span-2 flex gap-2"><button className="px-4 py-2 bg-primary rounded text-white">أضف</button><button type="button" onClick={()=>{ localStorage.removeItem('manhwa-data'); setList([]); }} className="px-4 py-2 border rounded">مسح الكل</button></div>
        </form>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {list.map(item=> (<div key={item.id} className="bg-card p-3 rounded"><img src={item.cover} className="w-full h-40 object-cover rounded mb-2" /><h4 className="font-bold">{item.titleAr}</h4><p className="text-sm text-muted">{item.title}</p><div className="mt-3 flex gap-2"><button onClick={()=> setList(prev=> prev.filter(x=> x.id !== item.id))} className="px-3 py-1 border rounded text-sm">حذف</button></div></div>))}
        </div>
      </div>
    </div>
  );
}