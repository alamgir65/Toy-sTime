import React, { use, useEffect, useState } from 'react';
import Toy from '../components/Toy';

const dataPromise = fetch('/toys.json').then(res => res.json());

const PopularToys = () => {
    const [populars, setPopulars] = useState([]);
    const data = use(dataPromise);

    useEffect(() => {
        const sortedData = [...data].sort((a, b) => b.rating - a.rating);
        const popularData = sortedData.slice(0, 6);
        setPopulars(popularData);
    }, [data])

    return (
        <div>
            <h1 className='text-3xl font-bold text-center'>Our Popular Toys</h1>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-center gap-6 mt-5 py-8 mx-auto bg-pink-100 px-5 rounded-lg'>
                {
                    populars.map(toy => <Toy key={toy.toyId} flag={true} toy={toy}></Toy>)
                }
            </div>
        </div>
    );
};

export default PopularToys;