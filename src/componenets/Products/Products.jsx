import React, { useEffect, useState } from 'react'
import Product from '../Product/Product'   

const Products = ({addToCart}) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('fakedata.json')
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])

  return (
    <div className=' grid grid-cols-3 gap-4'>
      {
        products.map(product => 
          <Product 
            key={product.id} 
            product={product} 
            addToCart = {addToCart}
          />
        )
      }
    </div>
  )
}

export default Products
