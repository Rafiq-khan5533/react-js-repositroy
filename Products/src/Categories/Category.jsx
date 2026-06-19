import { useParams } from "react-router-dom";
import { useProduct } from "../pages/Products";
import { useState } from "react";

function CategoryPage() {
  const { name } = useParams();     // category name from URL
  const { products } = useProduct(); // your API data
  let [added, setAdded] = useState([])
  const[selectImage, setSelectImage] =useState(null)


  if (!products) return <p>Loading...</p>;

  const filteredProducts = products.filter(
    (p) => p.category === name
  );  
          function handleAddToCart(id) {
            setAdded(prev => {
              const list = Array.isArray(prev) ? prev : [];
  
              if (list.includes(id)) {
                return list.filter(item => item !== id); // remove → green
              } else {
                return [...list, id]; // add → gray
              }
            });
          }

  return (
    <div className="p-5">
      <h1 className="text-2xl text-purple-900 font-bold mb-4 capitalize">
        {name}
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-4 ">

        {filteredProducts.map((product) => (
          <div key={product.id} className=" p-8 rounded-lg  shadow-xl shadow-gray-400 bg-white hover:shadow-2xl transition hover:scale-102 duration-300 ease-in-out">
            {/* Title */}
             <h2 className="font-semibold mt-2">
              {product.title}
            </h2>
            {/* image */}
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-40 object-contain my-3"
              onClickCapture={() =>setSelectImage(product.image)}
            />
              {selectImage && (
                      <div
                        className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50"
                        onClick={() => setSelectedImage(null)}
                      >
                        <img
                          src={selectImage}
                          alt="Preview"
                          className="max-w-full max-h-full rounded-lg shadow-lg"
                        />
                      </div>
                    )}

            <p className=" text-justify">{product.description.slice(0,200)}...</p>
           {/* price */}
            <div className="text-green-600 font-bold my-4">
              <span className="text-black">Price :- </span>${product.price}
            </div>
            <div className="text-red-500"><span className="text-gray-600">count :- </span>${product.rating.count}</div>
            <div className="text-blue-500"><span className="text-gray-600">rate :- </span>${product.rating.rate}</div>
            {/* card button */}
              <button
                    onClick={() => handleAddToCart(product.id)}
                    className={`w-full my-5 py-2 rounded-lg text-white transition
                      ${added.includes(product.id)
                        ? "bg-gray-400"
                        : "bg-green-600 hover:bg-green-700"
                      }`}
                  >
                    {added.includes(product.id) ? "Added" : "Add to Cart"}
              </button>
          </div>

        ))}
      </div>

    </div>
  );
}

export default CategoryPage;