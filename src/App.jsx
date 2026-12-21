import {Routes,Route,Link} from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";import Dashboard from "./pages/Dashboard";import Subjects from "./pages/Subjects";
import LearningMaterials from "./pages/LearningMaterials";import PracticeQuestions from "./pages/PracticeQuestions";
import Login from "./pages/Login";import Register from "./pages/Register";
export default function App(){return <Routes><Route element={<MainLayout/>}>
<Route index element={<Home/>}/><Route path="dashboard" element={<Dashboard/>}/><Route path="subjects" element={<Subjects/>}/>
<Route path="subjects/:id" element={<LearningMaterials/>}/><Route path="practice" element={<PracticeQuestions/>}/>
<Route path="login" element={<Login/>}/><Route path="register" element={<Register/>}/>
<Route path="*" element={<p>Halaman tidak ditemukan. <Link className="text-brand" to="/">Ke halaman utama</Link></p>}/>
</Route></Routes>}
