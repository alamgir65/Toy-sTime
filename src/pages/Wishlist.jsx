
import React from 'react';
import Navbar from '../components/Navbar';
import { getItemFromWishlist } from '../utilities/wishlistHandler';
import { Link, useLoaderData } from 'react-router';
import WishlistTable from '../components/WishlistTable';
import Footer from '../components/Footer';

const Wishlist = () => {
    const data = useLoaderData();
    const wishlist = getItemFromWishlist();
    const wishlistInt = wishlist.map(id => parseInt(id));
    const wishlistedItems = data.filter(item => wishlistInt.includes(item.toyId));

    return (
        <div>
            <header>
                <Navbar></Navbar>
            </header>
            <main>
                {
                    wishlistedItems.length > 0 ? <div>
                        <h1 className='text-2xl text-accent mt-10 font-bold text-center my-5'>My Wishlist</h1>
                        <div>
                            <WishlistTable wishlist={wishlistedItems}></WishlistTable>
                        </div>
                    </div> : <div className='text-center my-5'>
                        <h1 className='text-xl font-semibold text-center my-10'>Nothing found in wishlist</h1>
                        <Link to={'/'} className='btn btn-primary text-white'>Continue shopping</Link>
                    </div>
                }
            </main>
            <Footer></Footer>
        </div>
    );
};

export default Wishlist;