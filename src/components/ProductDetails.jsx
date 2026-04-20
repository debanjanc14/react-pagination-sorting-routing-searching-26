import React, { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router";

const ProductDetails = () => {
  const { state } = useLocation();
  // console.log(state);

//   const { id } = useParams();
  // console.log(params);

//   const [product, setProduct] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // useEffect(() => {
  //   setIsLoading(true);
  //   fetch(`https://dummyjson.com/products/${id}`)
  //     .then((res) => res.json())
  //     .then((data) => {
  //       setProduct(data);
  //       setIsLoading(false);
  //     });
  // }, []);

  return (
    <div className="product-details">
      <h2>product details</h2>
      {isLoading && <p>Product is loading... </p>}

      {!isLoading && (
        <article key={state.id} className="product-details_article">
          <img
            src={state.images[0]}
            alt={state.title}
            className="product-details_img"
          />
          <h3 className="product-details_title">{state.title}</h3>
          <p>{state.category}</p>
          <p>Price: {state.price}</p>
          <p>{state.description.substring(0, 50)}...</p>
          <Link to="/" className="product_link">
            Continue Shopping
          </Link>
        </article>
      )}
    </div>
  );
};

export default ProductDetails;