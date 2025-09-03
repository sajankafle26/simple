import React from 'react'

async  function page() {
  const data = await fetch('https://fakestoreapi.com/products/')
  const product = await data.json()
  return (
    <div>
        <h2 className='bg-primary'>All Pages</h2>
        {product.map((a)=><li key={a.id}>{a.title}</li>)}
    </div>
  )
}

export default page