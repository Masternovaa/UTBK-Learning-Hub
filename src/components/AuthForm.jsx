import {useState} from "react";import {Link} from "react-router-dom";
export default function AuthForm({register}){const [msg,setMsg]=useState("");
return <div className="card mx-auto max-w-sm md:p-8"><h1 className="text-2xl">{register?"Create account":"Sign in"}</h1><p className="mt-1 text-sm text-muted">You can also study without an account.</p>
<form className="mt-4 space-y-3" onSubmit={e=>{e.preventDefault();setMsg("Accounts are not available yet. Continue as a guest for now.")}}>
{register&&<label className="block text-sm">Name<input className="field mt-1" required/></label>}
<label className="block text-sm">Email<input type="email" className="field mt-1" required/></label>
<label className="block text-sm">Password<input type="password" className="field mt-1" minLength={8} required/></label>
<button className="btn w-full">{register?"Create account":"Sign in"}</button></form>
{msg&&<p role="status" className="mt-3 text-sm text-navy">{msg}</p>}
<Link className="ghost mt-3 w-full" to="/dashboard">Continue as guest</Link>
<Link className="mt-4 block text-center text-sm text-brand" to={register?"/login":"/register"}>{register?"I already have an account":"Create an account"}</Link></div>}
