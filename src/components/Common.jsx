import React from 'react'

const Common = (props) => {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {props.profiles.map((item, index) => (
              <div
                key={index}
                className="flex flex-col max-w-sm rounded overflow-hidden shadow-lg transition-transform duration-300 hover:scale-95"
              >
                <img
                  className="w-[350px] h-[320px] object-cover"
                  src={item.image}
                  alt=""
                />
                <div className="px-6 py-4">
                  <div className="font-bold text-xl mb-2">{item.product}</div>
                  <p className="text-gray-700 text-base">{item.disc}</p>
                  <p className="font-semibold">${item.price}</p>
  
                    
                  
                  </div>
                </div>
             
            ))}
          </div>
          
      
    </div>
  )
}

export default Common
