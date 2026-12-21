export default function QuizCard({q,selected,onSelect,submitted}){return <div className="card">
<p className="text-sm text-muted">{q.difficulty||"Unrated"}</p><p className="mt-2 text-lg">{q.question}</p>
{q.image_reference&&<img className="mt-3 max-w-full rounded-xl" src={q.image_reference} alt="Question diagram" onError={e=>{e.target.alt="Diagram could not be loaded"}}/>}
<div className="mt-4 space-y-2">{q.options.map(o=>{const right=submitted&&o.key===q.correct_answer,wrong=submitted&&o.key===selected&&q.correct_answer&&!right;
return <button key={o.key} disabled={submitted} aria-pressed={selected===o.key} onClick={()=>onSelect(o.key)} className={`w-full rounded-xl border p-3 text-left transition ${right?"border-emerald-600 bg-emerald-600/10":wrong?"border-red-600 bg-red-600/10":selected===o.key?"border-brand bg-brand/10":"border-line hover:border-brand/50"}`}><b className="mr-3 text-brand">{o.key}</b>{o.text}{right&&" (correct)"}{wrong&&" (your answer)"}</button>})}</div></div>}
