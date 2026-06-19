import React, { createContext, useContext, useEffect, useState } from 'react'
import "../App.css"
import axios from 'axios'
export const ProductContext = createContext()

export const useProduct = () =>
{
    return useContext(ProductContext)
}
function Products({children}) {
    let [products, setProducts] = useState([]);

     useEffect(() => {
      axios.get('https://fakestoreapi.com/products')
      .then(res =>{ 
        setProducts(res.data)
      })
      .catch(err => console.error(err));
  }, []);

  // console.log(products)
  return (
    <ProductContext.Provider value={{products}}>
        {children}
    </ProductContext.Provider>
  )
}

export default Products