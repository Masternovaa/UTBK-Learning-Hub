import {Link} from "react-router-dom";
export default function SubjectCard({s}){return <Link to={`/subjects/${s.id}`} className="card block transition hover:-translate-y-0.5 hover:border-brand/60">
<h3 className="text-lg">{s.name}</h3><p className="mt-1 text-sm text-muted">{s.desc}</p>
<p className="mt-3 text-sm text-navy">{s.topics.length} {s.topics.length>1?"topics":"topic"}</p></Link>}
