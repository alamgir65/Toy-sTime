import React from 'react';
import { FaEye, FaStar } from 'react-icons/fa';
import { Link, NavLink } from 'react-router';
import { IoMdPricetags } from "react-icons/io";
import img from '../assets/img1.webp'


const Toy = ({toy,flag=false}) => {
    const {toyName, rating, availableQuantity,description,pictureURL,toyId} = toy;
    return (
        <div className={`card bg-base-100 ${flag?'w-73 sm:w-85':'w-73'} shadow-sm p-3`}>
            <figure>
                <img
                    src={pictureURL}
                    alt="Shoes" />
            </figure>
            <div className=''>
                <h2 className="card-title my-2">{toyName}</h2>
                <p className='opacity-80'>
                    {
                        description.length>60 ? <> {description.slice(0,60)}.... </> : description
                    }
                </p>
                <div className='flex justify-between items-center'>
                    <p className='opacity-70 my-2'>Available Quantity: </p>
                    <p className='font-semibold'>{availableQuantity}</p>
                </div>
                <div className="flex justify-between items-center py-3 border-t border-base-200 mt-3">
                    {/* Rating */}
                    <div className="flex items-center gap-1 text-orange-400">
                        {Array.from({ length: rating}).map((_, i) => (
                            <FaStar key={i} />
                        ))}
                        <span className="ml-2 text-gray-600">{rating}</span>
                    </div>

                    <div className="flex items-center gap-2 text-primary">
                        <IoMdPricetags />
                        <span>${2364}</span>
                    </div>
                </div>
                <div className="card-actions justify-center">
                    <Link to={`/details/${toyId}`} className="btn btn-primary text-white">View Details</Link>
                </div>
            </div>
        </div>
    );
};

export default Toy;