import { Routes, Route } from "react-router-dom";
import React from "react";
import Navbar from "./components/Navbar";
import "./index.css";
import ProductCard from "./components/ProductCard"; 
import Footer from "./components/Footer"; 
import ProductsPage from "./components/ProductsPage"


// function App() {
//   return (<>
    
//       <Navbar />
//     <h1>Welcome to My Store</h1>
//     <Routes>
//       <Route path="/" element={<ProductCard />} />

//       <Route path="/products" element={<ProductsPage/>}/>
//     </Routes>
     
    
 
      

//     <Footer/>

//     </>
//   );
// }

// export default App;




import { Outlet } from "react-router-dom";

function App() {
  return (
    <div>
       <Navbar />
      <h1>My Shop</h1>
      {/* The nested routes (like ProductsPage) will appear here */}

      <ProductCard/>
     
       <Footer/>
      {/* <Outlet /> */}
    </div>
  );
}

export default App;




