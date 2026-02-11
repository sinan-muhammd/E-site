import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product,setProduct] = useState(null);

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">

      <button
        onClick={() => navigate("/")}
        className="text-blue-500 underline"
      >
        ← Back
      </button>

      <div className="grid md:grid-cols-2 gap-8 mt-6">
        <img
          src={product.image}
          alt={product.title}
          className="h-80 mx-auto object-contain"
        />

        <div>
          <h1 className="text-2xl font-bold">
            {product.title}
          </h1>

          <p className="text-gray-500 mt-2">
            {product.category}
          </p>

          <p className=" font-semibold mt-4">
            ${product.price}
          </p>

          <p className="mt-4 text-gray-700">
            {product.description}
          </p>
        </div>
      </div>

    </div>
  );
}

export default ProductDetails;
