// import React from "react";

import { ReactComponent as Cart} from "../assets/Cart.svg"
import { ReactComponent as StoreLogo } from "../assets/StoreLogo.svg"



function Navbar() {
  return (
    <nav className="nav">
      <StoreLogo className="store-logo" />
      <h1 className="store_name"> Okapi</h1>
      {/* <h2 className="logo">My Store</h2> */}
      <ul >
        <li className="nav-links"><a href="https://docs.google.com/" className="link">Catagories</a>
          <a href="https://docs.google.com/" className="link"> Brands</a>

          <a href="https://docs.google.com/" className="link">Contact</a></li>
        

      </ul> 
      <form className="Search_bar">
        <input type="text"
          name="text"
          id="Nav_Seachbar"
          autoComplete="off"
          placeholder="Search here...."
        />
        

      </form>

     
        
        <Cart className="cart-icon" />
    
    </nav>
  );
}
export default Navbar;


