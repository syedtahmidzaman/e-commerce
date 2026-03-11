import React from 'react';
import { useLoaderData } from 'react-router';
import WomanCard from '../../Component/WomanCard/WomanCard';
const Woman = () => {
    const data = useLoaderData()
        console. log(data);
    return (
        <div>
            <WomanCard data={data}></WomanCard>
        </div>
    );
};

export default Woman;