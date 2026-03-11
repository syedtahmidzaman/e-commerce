import React, { Suspense } from 'react';
import AllApp from '../AllApp/AllApp';

const HomeApp = ({data}) => {
    return (
        <div className='grid grid-cols-4 gap-5'>
            <Suspense fallback= {<span> Loading..... </span>}>
          {
           data.map((data) =><AllApp key={data.id} data={data}></AllApp>
            )
          }
            </Suspense>
        </div>
    );
}; 

export default HomeApp;