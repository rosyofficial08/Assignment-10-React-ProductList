import React, {useState} from 'react'
import { products } from '../data/productsData'


function Products() {
  const [cartCount, setCartCount] = useState(0)
  const [sortType, setSortType] = useState('')

   const handleCart = (title) => {
    setCartCount(cartCount + 1)
   }

   let sortedProducts = [... products];

   if(sortType === "low-high") {
    sortedProducts.sort((a, b) => a.price - b.price);
   } else if (sortType === "high-low") {
    sortedProducts.sort((a, b) => b.price - a.price);
   }
  
  return (
    <div className='max-h-screen bg-white-200'>
    <div className='flex justify-between text-center p-5'>

      <h1 className='text-blue-800 font-bold text-3xl'>Our Products</h1>
      <div className='flex p-1'>
         <span className='text-xl mx-7 border-1 rounded-md cursor-pointer font-bold p-1'>{cartCount}🛒</span>
        <select onChange={(e) => setSortType(e.target.value)} className='flex mr-40 w-40 border-1 mr-1 cursor-pointer'>
          <option value=''>Sort By</option>
          <option value='low-high'>Low-High</option>
          <option value='high-low'>High-Low</option>
        </select>
       
         </div>                       
        </div>

        <div className='grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-6 mt-2'>
          {
            sortedProducts.map(data => (
              <div key={data.id} className='bg-gray-200 shadow-lg rounded-lg p-3 hover:bg-gray-100'>
                <img className='w-full h-40 object-cover rounded-md' src={data.image} alt=''></img>
                <h3 className='text-lg font-semibold mt-3'>{data.title}</h3>
                <p className='text-lg font-bold mt-3 text-blue-600 mt-2'>₹ {data.price}</p>
                {
                  data.isStack ? (
                    <p className='bg-green-200 text-green-700 rounded font-semibold px-2 py-1 text-center'>Stock In</p>
                  ) : (
                    <p className='bg-red-200 text-red-700 rounded font-semibold px-2 py-1 text-center'>Out of Stock</p>
                  )
                }

                <button onClick={() => handleCart(data.title)} disabled={!data.isStack} className={`mt-4 w-full rounded-md py-1 font-semibold 
    ${data.isStack 
      ? 'bg-blue-600 text-white cursor-pointer' 
      : 'bg-gray-400 text-gray-700 cursor-not-allowed'}
  `}>{data.isStack ? "Add to Cart" : "Add to Cart"} </button>
              </div>
            ))
          }
        
      </div>
      </div>
    
  )
}

export default Products