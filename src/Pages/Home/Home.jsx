import React from 'react';
import Banner from '../../Component/Banner/Banner';
import Timer from '../../Component/Timer/Timer';
import HomeApp from '../../Component/HomeApp/HomeApp';
import { useLoaderData } from 'react-router';
import Button from '../../Component/Button/Button';

const Home = () => {
    
    const data = useLoaderData()
      console. log(data);
    return (
        <div className=' bg-gray-100 ' >
           <Banner></Banner>
           <Timer></Timer>
           <HomeApp data={data}></HomeApp>
           <Button></Button>
        </div>
    );
};

export default Home;