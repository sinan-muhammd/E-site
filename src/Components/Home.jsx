import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data));
  }, []);




  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="border p-4 rounded shadow">
            <img
              src={product.image}
              alt={product.title}
              className="h-40 mx-auto object-contain"
            />
            <h2 className="font-bold mt-2">
              {product.title.slice(0, 20)}
            </h2>
            <p className="font-semibold">
              ${product.price}
            </p>

            <button
              onClick={() => navigate(`/product/${product.id}`)}
              className="bg-amber-300 text-white w-full py-2 mt-3 rounded"
            >
              View 
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
