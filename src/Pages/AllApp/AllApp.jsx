import React from 'react';
import AppAll from '../../Component/AppAll/AppAll';
import { useLoaderData } from 'react-router';

const AllApp = () => {
    const data = useLoaderData()
    console. log(data);
    return (
        <div>
            <AppAll data={data}></AppAll>
        </div>
    );
};

export default AllApp;