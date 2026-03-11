import React from 'react';
import { Outlet } from 'react-router';
import Footer from '../../Component/Footer/Footer';
import Navbar from '../../Component/Navbar/Navbar';

const roots = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default roots;