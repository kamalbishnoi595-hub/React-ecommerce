import React from 'react'


const Product = () => {
  return (
    <div>
      <div className='h-full w-full flex flex-wrap items-center justify-center gap-10 py-10'>

        <div className="max-w-sm rounded overflow-hidden shadow-lg transition-transform duration-300 hover:scale-90">
          <img className="w-full h-[320px] object-cover" src='https://images.meesho.com/images/products/472917606/lthwp_512.avif?width=512' alt='' />
          <div className="px-6 py-4">
            <div className="font-bold text-xl mb-2">Phone Cover</div>
            <p className="text-gray-700 text-base">Stylish phone protection.</p>
            <p>$240</p>
          </div>
        </div>

        <div className="max-w-sm rounded overflow-hidden shadow-lg transition-transform duration-300 hover:scale-90">
          <img className="w-full h-[320px] object-cover" src='https://images.meesho.com/images/products/512204066/flura_512.avif?width=512' alt='' />
          <div className="px-6 py-4">
            <div className="font-bold text-xl mb-2">Slippers</div>
            <p className="text-gray-700 text-base">Comfort footwear.</p>
            <p>$340</p>
          </div>
        </div>

        <div className="max-w-sm rounded overflow-hidden shadow-lg transition-transform duration-300 hover:scale-90">
          <img className="w-[350px]  h-[320px] object-cover" src='https://images.meesho.com/images/products/537162619/kltnt_512.avif?width=512' alt='' />
          <div className="px-6 py-4">
            <div className="font-bold text-xl mb-2">Pink Saree</div>
            <p className="text-gray-700 text-base">Branded saree.</p>
            <p>$240</p>
          </div>
        </div>

        <div className="max-w-sm rounded overflow-hidden shadow-lg transition-transform duration-300 hover:scale-90">
          <img className="w-[350px] h-[320px] object-cover" src='https://images.meesho.com/images/products/227216479/3xq5a_512.avif?width=512' alt='' />
          <div className="px-6 py-4">
            <div className="font-bold text-xl mb-2">Blue Jeans Jacket</div>
            <p className="text-gray-700 text-base">Stylish denim jacket.</p>
            <p>$285</p>
          </div>
        </div>

      </div>
      
    </div>
  )
}

export default Product

