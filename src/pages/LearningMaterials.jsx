import {useState} from "react";import {Link,useParams} from "react-router-dom";import {CheckCircle2,Circle,ChevronDown} from "lucide-react";
import subjects from "../data/subjects";import {useProgress} from "../progress";
export default function LearningMaterials(){const {id}=useParams(),s=subjects.find(x=>x.id===id),{done,toggleDone,visit}=useProgress(),[open,setOpen]=useState(null);
if(!s)return <p>Subject not found. <Link className="text-brand" to="/subjects">Back to library</Link></p>;
return <><Link className="text-sm font-medium text-brand" to="/subjects">Back to library</Link>
<div className="page-head mt-2"><h1 className="text-3xl">{s.name}</h1><p className="mt-1 text-muted">{s.desc}</p></div>
{s.provisional&&<p role="note" className="mt-4 rounded-xl border border-brand/50 bg-brand/10 p-4 text-navy">The official LIP syllabus is still pending. These categories are provisional study placeholders, not exam specifications.</p>}
<div className="mt-5 space-y-3">{s.topics.map(t=>{const k=`${s.id}/${t.id}`;return <div key={k} className="card">
<button className="flex w-full items-center gap-3 text-left" aria-expanded={open===k} onClick={()=>{setOpen(open===k?null:k);visit(k)}}>{done.includes(k)?<CheckCircle2 className="text-brand"/>:<Circle className="text-muted"/>}<span className="flex-1 font-bold">{t.name}</span><ChevronDown aria-hidden="true" className={`shrink-0 text-muted transition ${open===k?"rotate-180":""}`}/></button>
{open===k&&<div className="mt-4 space-y-3 border-t border-line pt-4 text-muted"><p className="text-ink">{t.notes||"Notes are not available yet."}</p>
{t.youtubeId?<iframe className="aspect-video w-full rounded-xl" src={`https://www.youtube-nocookie.com/embed/${t.youtubeId}`} title={t.name} allowFullScreen/>:<p>Video not added yet.</p>}
{t.pdfUrl?<a className="text-brand" href={t.pdfUrl} target="_blank" rel="noreferrer">Open PDF</a>:<p>PDF not added yet.</p>}
<div className="flex flex-wrap gap-3"><Link className="btn" to={`/practice?subject=${s.id}&topic=${t.id}`}>Practise this topic</Link><button className="ghost" onClick={()=>toggleDone(k)}>{done.includes(k)?"Mark as not done":"Mark as done"}</button></div></div>}
</div>})}</div></>}
