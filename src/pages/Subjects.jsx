import subjects from "../data/subjects";import SubjectCard from "../components/SubjectCard";
export default function Subjects(){return <><div className="page-head"><h1 className="text-3xl">Subject library</h1><p className="mt-1 text-muted">Choose a subject to open its topics.</p></div><div className="grid gap-4 sm:grid-cols-2">{subjects.map(s=><SubjectCard key={s.id} s={s}/>)}</div></>}
