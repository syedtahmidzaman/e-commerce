import React,{ Suspense } from 'react';
import ShowAll from '../ShowAll/ShowAll';

const AppAll = ({data}) => {
    return (
        <div>
            <div className='grid grid-cols-4 gap-5'>
            <Suspense fallback= {<span> Loading..... </span>}>
          {
           data.map((data) =><ShowAll key={data.id} data={data}></ShowAll>
            )
          }
            </Suspense>
        </div>
        </div>
    );
};

export default AppAll;

