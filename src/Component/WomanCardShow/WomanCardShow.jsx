import React from 'react';

const WomanCardShow = ({data = {}}) => {
     const {image,name,price,description,id,rating}= data
    return (
        <div>
                      <div className="card bg-base-100 w-[350px] h-110 shadow-md rounded-2xl transform transition-transform duration-300 hover:scale-105 hover:shadow-xl mt-10">
  <figure>
    <img className=' h-full'
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {name}
      <div className="badge badge-secondary">NEW</div>
    </h2>
    <p>{description}</p>
    <h1 className='text-red-500 font-bold'>{price}</h1>
    <div className="card-actions justify-start">
        
      <div className="badge badge-outline">{rating}</div>
      
    </div>
  </div>
</div>
        </div>
    );
};

export default WomanCardShow;