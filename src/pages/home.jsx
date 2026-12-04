import { Route, Routes } from "react-router-dom";
import Header from "../components/header";
import ProductPage from "../pages/productPage"
import OverView from "./overView";
import { Cart } from "./cart";
import Checkout from "./checkout";
import MyOrdersPage from "./myOrdersPage";
import SettingsPage from "./settings";
import AboutPage from "./aboutPage";
import HomePageContent from "./homePageContent";
import ContactPage from "./contactPage";


export default function HomePage(){
    return(
        
            
         <div className="w-full min-h-screen"> {/* min-h-screen kiynne aduma usa sceen eke size eka */}
            <Header/>
            <Routes>
               {/*  <Route path="/" element={<div>Home Page Content</div>}/> */}
                 {/* <Route path="/" element={<div>Home Page Content</div>}/> */}
                <Route path="/about" element={<div><AboutPage/></div>}/>
               {/*  <Route path="/contact" element={<div>Contact Page Content</div>}/> */}
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/product" element={<ProductPage/>}/>
                <Route path="/overview/:productId" element={<OverView/>}/>
                <Route path="/cart" element={<Cart/>}/>
                <Route path="/checkout" element={<Checkout/>}/>
                <Route path="/my-orders" element={<MyOrdersPage />} />
                <Route path="/settings" element={<SettingsPage />} /> 
                <Route path="/*" element={<div>404 Not found</div>}/>
                <Route path="/" element={<HomePageContent/>}/> 

            </Routes>

            
        </div>
        
    )
}


