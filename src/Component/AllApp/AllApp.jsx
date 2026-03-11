import React from 'react';

const AllApp = ({data = {}}) => {
    const {image,title,price,description,id,rating}= data
    return (
        <div>
            <div className="card bg-base-100 w-[350px] h-110 shadow-sm">
  <figure>
    <img className=' h-full'
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {title}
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

export default AllApp;