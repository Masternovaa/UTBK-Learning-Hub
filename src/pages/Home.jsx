import {Link} from "react-router-dom";import subjects from "../data/subjects";import SubjectCard from "../components/SubjectCard";
export default function Home(){return <>
<section className="relative rounded-3xl bg-gradient-to-br from-navy to-[#1A4A9E] p-6 shadow-card md:p-12"><img src="/logo.png" alt="" className="float absolute right-10 top-1/2 -mt-24 hidden w-48 lg:block"/>
<h1 className="max-w-xl text-4xl leading-tight text-white md:text-5xl">Persiapkan UTBK, satu topik demi satu topik</h1>
<p className="mt-4 max-w-lg text-blue-100">Pelajari materi, kerjakan latihan soal, dan temukan subtes yang perlu kamu tingkatkan. Bisa langsung mulai tanpa akun.</p>
<div className="mt-7 flex flex-wrap gap-3"><Link className="ghost" to="/practice">Mulai latihan</Link><Link className="rounded-xl border border-white/40 px-4 py-2.5 font-medium text-white transition hover:bg-white/10" to="/subjects">Lihat materi</Link></div></section>
<h2 className="mb-4 mt-12 text-2xl">Subtes</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{subjects.map(s=><SubjectCard key={s.id} s={s}/>)}</div></>}
