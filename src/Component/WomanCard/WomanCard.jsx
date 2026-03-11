import React, { Suspense } from 'react';
import WomanCardShow from '../WomanCardShow/WomanCardShow';

const WomanCard = ({data}) => {
    return (
        <div className='grid grid-cols-4 gap-5'>
            <Suspense 
            fallback = {<span>loading....</span>} >
            {
                data.map((data)=> <WomanCardShow key={data.id} data={data}></WomanCardShow>)
            }

            </Suspense>
        </div>
    );
};

export default WomanCard;