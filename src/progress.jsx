import {createContext,useContext,useState} from "react";
const Ctx=createContext();
// In-memory (guest). Replace with Supabase reads/writes later.
const sample=[{subject:"pu",correct:7,total:10,date:"Contoh 1"},{subject:"pk",correct:5,total:10,date:"Contoh 2"},{subject:"pbm",correct:8,total:10,date:"Contoh 3"}];
export function ProgressProvider({children}){
const [history,setHistory]=useState(sample),[done,setDone]=useState([]),[recent,setRecent]=useState([]);
return <Ctx.Provider value={{history,done,recent,
addResult:r=>setHistory(h=>[...h,r]),
toggleDone:k=>setDone(d=>d.includes(k)?d.filter(x=>x!==k):[...d,k]),
visit:k=>setRecent(r=>[k,...r.filter(x=>x!==k)].slice(0,4))}}>{children}</Ctx.Provider>}
export const useProgress=()=>useContext(Ctx);
