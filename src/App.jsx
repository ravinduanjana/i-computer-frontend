import { Route, Routes } from "react-router-dom";
import Test from "./components/test"
import AdminPage from "./pages/admin"
import LoginPage from "./pages/login";
import { Toaster } from "react-hot-toast";
import LoadingAnimation from "./components/loadingAnimation";
import RegisterPage from "./pages/registerPage";
import FrogotPassword from "./pages/frogotPassword";
import { GoogleOAuthProvider } from "@react-oauth/google";
import HomePage from "./pages/home";

//556006498249-l43hfpvm3la3p84ec17fsn7nltf5f8sh.apps.googleusercontent.com

export default function App() {


  return (
    <GoogleOAuthProvider clientId="556006498249-l43hfpvm3la3p84ec17fsn7nltf5f8sh.apps.googleusercontent.com">
    <div className="w-full h-screen bg-primary text-secondary">
      <Toaster position="top-center"/> {/* npm install react-hot-toaster gahala dgtha library eka meka methanta demmama mulu project ekama cover weno e wagema msg eka display wenna ona thena position eka dena kemthi widiyta ctrl + space ghla. */}
      <Routes>{/* Routes walin krnna eka eka url eka anuwa pennana web page eka decide kirima. */}
        <Route path="/*" element={<HomePage/>}/>
        <Route path="/login" element={<LoginPage/>}/>
        <Route path="/register" element={<RegisterPage/>}/>
        <Route path="/admin/*" element={<AdminPage/>}/> {/* /* oken wenne admint passe wena monawa thibbath url eke admin page eka show krai */}
        <Route path="/frogot-passwod" element={<FrogotPassword/>}/>      
        <Route path="/test" element={<Test/>}/>
        <Route path="/LoadingAnimation" element={<LoadingAnimation/>}/>
      
      </Routes>
    </div>
    </GoogleOAuthProvider>

    
  
  );
}
