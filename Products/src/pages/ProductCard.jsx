import React, { use, useState } from 'react'
import { useProduct } from './Products'

import "../App.css"
function ProductCard() {
    let {products} = useProduct();
    let [added, setAdded] = useState([])
    let [selectImage, setSelectImage] =useState(null)

  
   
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
    <div className='grid grid-cols-2 md:grid-cols-4 gap-4 my-10'>
        {products.map(product => 
            <div key={product.id} className=' rounded-lg shadow p-5 my-2 grid grid-cols-1 justify-between items-center mx-3 shadow-xl shadow-gray-300 bg-white hover:shadow-2xl transition hover:scale-102 duration-300 ease-in-out'>
              {/* Title */}
                <h1 className='text-xl font-bold '>{product.title}</h1>
                {/* image */}
                <img src={product.image}
                onClick={() =>setSelectImage(product.image)}
                alt="" className='w-30 h-40 my-2' />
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
                {/* description */}
                <div className='text-jsutify'>{product.description.slice(0,100)}...</div>
                {/* price */}
                <div className='text-green-500 font-bold my-2'><span className='text-black'>Price :- </span> ${product.price}</div>
                {/* count */}
                <div className='text-red-500'><span className='text-gray-500'> count:- </span>${product.rating.count}</div>
                {/* rate */}
                <div className='text-blue-500'><span className='text-gray-500'>rate:- </span>${product.rating.rate}</div>
                {/* card button */}
                  <button
                    onClick={() => handleAddToCart(product.id)}
                    className={`w-full mt-3 py-2 rounded-lg text-white transition
                      ${added.includes(product.id)
                        ? "bg-gray-400"
                        : "bg-green-600 hover:bg-green-700"
                      }`}
                  >
                    {added.includes(product.id) ? "Added" : "Add to Cart"}
                  </button>
            </div>
        )}
    </div>
  )
}

export default ProductCard