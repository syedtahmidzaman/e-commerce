import React from 'react';
import { Link } from 'react-router';

const Button = () => {
    return (
        <div>
            <div className='flex justify-center mt-4 '>
                
            <Link to='/app'>
            <a className="btn text-xl pl-10 pr-10 text-white bg-red-500">
                 Show All</a></Link>
        </div>
        </div>
    );
};

export default Button;