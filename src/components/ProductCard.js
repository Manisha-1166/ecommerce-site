// import { useNavigate } from "react-router-dom";



// function ProductCard() {
//   return (
//     <>
    
//      <div className="productCard">
//     <h3>product name</h3>

   
//       <img src="https://images-cdn.ubuy.co.in/6613cb75a323b407bd014d6e-kaoayi-kids-clothing-for-boy-spring.jpg" alt="Product"  className="Product_img"/>

//       <p  className="price">₹999</p>

//         <p>lorem ipsum dolor sit amet ghh iuy</p>
//       <button>View Products</button>
//     </div>
//     </>
//   );
// }
// export default ProductCard;



import { Link } from "react-router-dom";

function ProductCard() {
  return (
    <div className="card">
      <h2>Product Name</h2>
      <p>Product description here...</p>
      <Link to="/products">
        <button>View Product</button>
      </Link>
    </div>
  );
}

export default ProductCard;
