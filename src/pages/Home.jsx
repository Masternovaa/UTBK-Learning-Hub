import {Link} from "react-router-dom";import subjects from "../data/subjects";import SubjectCard from "../components/SubjectCard";
export default function Home(){return <>
<section className="rounded-3xl bg-gradient-to-br from-navy to-[#1A4A9E] p-6 shadow-card md:p-12">
<h1 className="max-w-xl text-4xl leading-tight text-white md:text-5xl">Prepare for UTBK one topic at a time</h1>
<p className="mt-4 max-w-lg text-blue-100">Study the material, practise questions and see which subjects need more work. No account needed to start.</p>
<div className="mt-7 flex flex-wrap gap-3"><Link className="ghost" to="/practice">Start practising</Link><Link className="rounded-xl border border-white/40 px-4 py-2.5 font-medium text-white transition hover:bg-white/10" to="/subjects">Browse materials</Link></div></section>
<h2 className="mb-4 mt-10 text-2xl">Subjects</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{subjects.map(s=><SubjectCard key={s.id} s={s}/>)}</div></>}
