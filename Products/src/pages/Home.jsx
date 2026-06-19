import React, { useState } from 'react'
import "../App.css"
import  { useProduct } from './Products'
import ProductCard from './ProductCard';
function Home() {


  let {products} = useProduct();

  // products.map(item => console.log(item))
  return (
    <div className='flex'>
      <ProductCard/>     
    </div>
  )
}

export default Home