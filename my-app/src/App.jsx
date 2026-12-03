  import {useState} from 'react'
   import{  Routes,Route} from "react-router-dom"
   import AppNavbar from "./Components/Navbar"
  import Login from "./Pages/LoginPage"
  

  import Furniture from './Components/FurniturePage'
  import Sofapage from "./Components/sofapage"
  import Mattresspage from "./Components/Mattrespage"
  import HomeDecor from "./Components/HomeDecore"
  import MobileNav from "./Pages/Mobilenav"
  import Footer from "./Components/Footer"
   import SignUp from "./Pages/SignupPage"
  import FloatingIcons from "./service/FloatingIcons"
  import AccountPage from "./Pages/AccoundPage"
  import SofaProductPage from "./products/SofaproductPage"
 
function App(){
  const [cart,setCart] = useState([]);
  const addToCart = (product) => {
    setCart([...cart,product]);
  }
   return(
    <>
      
      <AppNavbar />
      <FloatingIcons/>

      {/* --- All routes --- */}
      <Routes>
        <Route path="/" element={<Furniture/>} />
        
        
        <Route  path="/login" element={<Login/>} />
        <Route path ="/Signup" element={<SignUp/>}/>
        <Route  path ="/sofa-seating" element= {<Sofapage/>}/>
         <Route path = "/mattresses" element= {<Mattresspage/>}/>
         <Route path = "/home-decor" element = {<HomeDecor/>}/>
         <Route path ="/account" element={<AccountPage/>}/>
         <Route path = "/sofas" element={<SofaProductPage addToCart={addToCart}/>}/>
         </Routes>
        <MobileNav/>
        <Footer/>
      
        </>
  );
}

export default App;


   