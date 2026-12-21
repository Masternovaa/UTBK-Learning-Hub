import {useState} from "react";import {useSearchParams} from "react-router-dom";
import all from "../data/questions";import subjects from "../data/subjects";import {useProgress} from "../progress";
import QuizCard from "../components/QuizCard";import QuestionNavigation from "../components/QuestionNavigation";import AnswerExplanation from "../components/AnswerExplanation";
function Quiz({list,subject}){const [i,setI]=useState(0),[answers,setA]=useState({}),[sub,setSub]=useState(false),{addResult}=useProgress();
const q=list[i],graded=list.filter(x=>x.correct_answer),score=graded.filter(x=>answers[x.id]===x.correct_answer).length;
const submit=()=>{setSub(true);setI(0);if(graded.length)addResult({subject:subject||"mixed",correct:score,total:graded.length,date:new Date().toLocaleDateString("id-ID")})};
return <div className="mx-auto max-w-2xl space-y-4">{sub&&<div className="card flex flex-wrap items-center justify-between gap-3"><p className="text-2xl text-brand">Skor: {score} dari {graded.length}</p><button className="ghost" onClick={()=>{setA({});setSub(false);setI(0)}}>Coba lagi</button></div>}
<QuestionNavigation list={list} current={i} answers={answers} onGo={setI}/>
<QuizCard q={q} selected={answers[q.id]} submitted={sub} onSelect={k=>setA({...answers,[q.id]:k})}/>{sub&&<AnswerExplanation q={q}/>}
<div className="flex justify-between gap-2"><button className="ghost" disabled={!i} onClick={()=>setI(i-1)}>Sebelumnya</button><button className="ghost" disabled={i===list.length-1} onClick={()=>setI(i+1)}>Berikutnya</button></div>
{!sub&&<button className="btn w-full" disabled={!Object.keys(answers).length} onClick={submit}>Kirim jawaban ({Object.keys(answers).length}/{list.length})</button>}</div>}
export default function PracticeQuestions(){const [p,setP]=useSearchParams(),subject=p.get("subject")||"",topic=p.get("topic")||"",[level,setL]=useState("");
const list=all.filter(q=>(!subject||q.subject===subject)&&(!topic||q.topic===topic)&&(!level||q.difficulty===level));
return <><div className="page-head"><h1 className="text-3xl">Latihan soal</h1><p className="mt-2 text-sm text-muted">Contoh soal untuk demo, bukan soal resmi UTBK.</p></div>
{subject==="lip"&&<p className="mt-2 text-sm text-navy">Kategori LIP masih sementara sampai silabus resmi diumumkan.</p>}
<div className="my-5 grid gap-3 sm:grid-cols-2"><select aria-label="Subtes" className="field" value={subject} onChange={e=>setP(e.target.value?{subject:e.target.value}:{})}><option value="">Semua subtes</option>{subjects.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select>
<select aria-label="Tingkat kesulitan" className="field" value={level} onChange={e=>setL(e.target.value)}><option value="">Semua tingkat</option>{["Easy","Medium","Hard"].map(x=><option key={x} value={x}>{{Easy:"Mudah",Medium:"Sedang",Hard:"Sulit"}[x]}</option>)}</select></div>
{list.length?<Quiz key={subject+topic+level} list={list} subject={subject}/>:<p className="card">Belum ada soal. Pilih subtes atau tingkat kesulitan lain.</p>}</>}
