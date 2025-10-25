  // import {  useNavigate } from "react-router-dom";

// function ProductsPage() {
//   return (
//     <>
    
//      <div className="productCard">
//     <h3>product name</h3>

   
//       <img src="https://images-cdn.ubuy.co.in/6613cb75a323b407bd014d6e-kaoayi-kids-clothing-for-boy-spring.jpg" alt="Product"  className="Product_img"/>

//       <p  className="price">₹40</p>

//         <p>my productspage this is </p>
//       <button onClick={() => navigate("/products")}></button>
//     </div></>
//   );
// }
// export default ProductsPage;


function ProductsPage() {
  return (
    <>
      <div className="productCard">
        <h3>Product name</h3>

        <img
          src="https://images-cdn.ubuy.co.in/6613cb75a323b407bd014d6e-kaoayi-kids-clothing-for-boy-spring.jpg"
          alt="Product"
          className="Product_img"
        />

        <p className="price">₹40</p>

        <p>My products page — this is.</p>
      </div>
    </>
  );
}

export default ProductsPage;
