import {useState} from "react";import {Link} from "react-router-dom";
export default function AuthForm({register}){const [msg,setMsg]=useState("");
return <div className="card mx-auto max-w-sm md:p-8"><h1 className="text-2xl">{register?"Buat akun":"Masuk"}</h1><p className="mt-1 text-sm text-muted">Kamu juga bisa belajar tanpa akun.</p>
<form onInvalid={e=>{const el=e.target,v=el.validity;el.setCustomValidity(v.valueMissing?"Kolom ini wajib diisi.":v.typeMismatch?"Masukkan alamat email yang valid.":v.tooShort?"Kata sandi minimal 8 karakter.":el.validationMessage)}} onInput={e=>e.target.setCustomValidity("")} className="mt-4 space-y-3" onSubmit={e=>{e.preventDefault();setMsg("Akun belum tersedia. Untuk sementara, lanjutkan sebagai tamu.")}}>
{register&&<label className="block text-sm">Nama<input className="field mt-1" required/></label>}
<label className="block text-sm">Email<input type="email" className="field mt-1" required/></label>
<label className="block text-sm">Kata sandi<input type="password" className="field mt-1" minLength={8} required/></label>
<button className="btn w-full">{register?"Buat akun":"Masuk"}</button></form>
{msg&&<p role="status" className="mt-3 text-sm text-navy">{msg}</p>}
<Link className="ghost mt-3 w-full" to="/dashboard">Lanjutkan sebagai tamu</Link>
<Link className="mt-4 block text-center text-sm text-brand" to={register?"/login":"/register"}>{register?"Sudah punya akun":"Buat akun baru"}</Link></div>}
