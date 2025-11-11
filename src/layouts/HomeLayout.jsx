import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router';
import HomePage from '../pages/HomePage';
import Footer from '../components/Footer';

const HomeLayout = () => {
    return (
        <div>
            <header>
                <Navbar></Navbar>
            </header>
            <main className=''>
                <HomePage></HomePage>
            </main>
            <Footer></Footer>
        </div>
    );
};

export default HomeLayout;