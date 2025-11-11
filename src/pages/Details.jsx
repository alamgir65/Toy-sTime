import React, { use, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { FaStar } from 'react-icons/fa';
import { NavLink, useParams } from 'react-router';

import { ToastContainer, toast } from 'react-toastify';
import { addItemToWishlist } from '../utilities/wishlistHandler';

const dataPromise = fetch('/toys.json').then(res => res.json());

const Details = () => {
    const data = use(dataPromise);
    const { id } = useParams();
    const toy = data.find(toy => toy.toyId == id);
    
    const { toyName, rating, availableQuantity, description, pictureURL, price, sellerName, sellerEmail, subCategory } = toy;
    const notify = () => toast("Your information recorded!");
    const notify2 = () => toast("Item added to wishlist!");
    const submitHandler = (e) => {
        e.preventDefault();
        notify();
        e.target.reset();
    }

    const wishlistHandler = () => {
        addItemToWishlist(id);
        notify2();
    }

    useEffect(() => {
        document.title = "ToyTime's - Details";
    }, [])

    return (
        <div>
            <header>
                <Navbar></Navbar>
            </header>
            <main className='flex flex-col sm:flex-row items-center w-11/12 mx-auto bg-base-200 p-5 gap-5'>
                <div>
                    <img src={pictureURL} alt="" />
                </div>
                <div className='space-y-2'>
                    <div>
                        <div className="flex items-center gap-1 text-orange-400">
                            {Array.from({ length: rating }).map((_, i) => (
                                <FaStar key={i} />
                            ))}
                            <span className="ml-2 text-gray-600">({rating})</span>
                        </div>
                    </div>
                    <h1 className='text-3xl font-bold'>{toyName}</h1>
                    <div>
                        <p className=''><span className='font-bold'>Description</span>: <span className='text-accent'>{description}</span>
                        </p>
                    </div>
                    <p className='text-lg font-bold'>Price: ${price}</p>
                    <p className='opacity-70'>Quantity : <span className='font-bold opacity-100'>{availableQuantity}</span></p>
                    <div className='flex justify-between opacity-70'>
                        <p>Seller Name : {sellerName}</p>
                        <p>Seller Email : {sellerEmail}</p>
                    </div>
                    <button className='btn'>{subCategory}</button>
                    <br />
                    <button onClick={wishlistHandler} className='btn btn-neutral my-5 rounded-4xl px-6'>Add to Wishlist</button>
                    <div>
                        <div className='flex justify-center'>
                            <div className="card bg-base-100 w-full max-w-md shrink-0 shadow-2xl mt-3">
                                <div className="card-body">
                                    <form onSubmit={submitHandler}>
                                        <fieldset className="fieldset">
                                            <input required name='name' type="name" className="input w-full" placeholder="Name" />
                                            <input required name='email' type="email" className="input w-full" placeholder="Email" />
                                            <ToastContainer />
                                            <button type='submit' className="btn btn-neutral mt-4">Try Now</button>
                                        </fieldset>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Details;