import {Link,NavLink,Outlet,useLocation} from "react-router-dom";
import {House,Library,PenLine,ChartColumn,UserRound} from "lucide-react";
const nav=[["/","Beranda",House],["/subjects","Materi",Library],["/practice","Latihan",PenLine],["/dashboard","Progres",ChartColumn],["/login","Profil",UserRound]];
export default function MainLayout(){
  const {pathname}=useLocation();
  return <div className="min-h-screen">
    <header className="mx-auto max-w-5xl px-4 pt-5 md:px-10"><Link to="/" className="inline-flex items-center gap-2 text-lg font-bold text-navy"><img src="/logo.png" alt="" className="h-9 w-9 object-contain"/>UTBK Learning Hub</Link></header>
    <main className="enter mx-auto max-w-5xl px-4 pb-[calc(8rem+env(safe-area-inset-bottom))] pt-6 md:px-10"><Outlet/></main>
    <nav aria-label="Navigasi utama" className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-20 mx-auto flex max-w-lg gap-1 rounded-2xl border border-line bg-surface/95 p-1.5 shadow-[0_10px_30px_-8px_rgba(13,33,73,.3)] backdrop-blur">
      {nav.map(([to,label,Icon])=><NavLink key={to} to={to} end={to==="/"} className={({isActive})=>`flex min-w-0 flex-1 flex-col items-center gap-1 rounded-xl py-2 text-xs font-medium transition ${isActive||(to==="/login"&&pathname==="/register")?"bg-gradient-to-br from-brand to-[#164A9F] text-white":"text-muted hover:bg-mist hover:text-navy"}`}><Icon size={20} aria-hidden="true"/>{label}</NavLink>)}
    </nav>
  </div>;
}
