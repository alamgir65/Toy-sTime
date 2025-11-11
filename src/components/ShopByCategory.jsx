import { useEffect, useState } from 'react';
import { FaEye, FaStar } from 'react-icons/fa';
import { NavLink, useLoaderData, useParams } from 'react-router';
import { IoMdPricetags } from "react-icons/io";
import Toy from './Toy';


const ShopByCategory = () => {
    const [toys, setToys] = useState();
    const data = useLoaderData();
    const { id } = useParams();

    useEffect(() => {
        const categoryToys = data.filter(toy => toy.categoryId == id);
        setToys(categoryToys);
    }, [data, id]);
    
    return (
        <div className='p-2'>
            <h2 className='text-xl font-semibold p-3'>Total <span className='text-primary'>{toys?.length} items</span> found.</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3  gap-y-2'>
                {
                    toys?.map(toy => <Toy key={toy.toyId} toy={toy}></Toy>)
                }
            </div>
        </div>
    );
};

export default ShopByCategory;