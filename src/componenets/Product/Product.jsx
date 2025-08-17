import React from 'react'

const Product = ({ product,addToCart }) => {
  const { name, age, profession } = product

 

  return (
    <div className='border-2 p-4 rounded shadow-lg bg-amber-100'>
      <h2 className='text-red-500'>{name}</h2>
      <p>{age}</p>
      <h4>{profession}</h4>
      <button 
        onClick={() =>addToCart(product)} >
        Add to Cart
      </button>
    </div>
  )
}

export default Product
