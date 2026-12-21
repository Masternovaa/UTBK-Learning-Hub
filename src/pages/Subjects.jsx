import subjects from "../data/subjects";import SubjectCard from "../components/SubjectCard";
export default function Subjects(){return <><h1 className="mb-5 text-3xl">Subject library</h1><div className="grid gap-4 sm:grid-cols-2">{subjects.map(s=><SubjectCard key={s.id} s={s}/>)}</div></>}
