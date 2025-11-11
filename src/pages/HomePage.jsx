import React, { useEffect } from 'react';
import ShopByCategory from '../components/ShopByCategory';
import Categories from '../components/Categories';
import { Outlet, useNavigate, useNavigation } from 'react-router';
import PopularToys from './PopularToys';
import UniqueAppeal from '../components/UniqueAppeal';
import SwiperSlider from '../components/SwiperSlider';
import Loading from './Loading';

const HomePage = () => {

    const {state} = useNavigation();

    useEffect(()=>{
        document.title = "ToyTime's - Home";
    },[])
    return (
        <div>
            <section>
                <SwiperSlider></SwiperSlider>
            </section>
            <section className=' px-5 mx-auto py-5 bg-base-300'>
                <div>
                    <h1 className='text-2xl font-bold text-center mb-5'>Shop By Category</h1>
                    <main className='grid grid-cols-1 sm:grid-cols-12 gap-2'>
                        <aside className='col-span-3 p-3 bg-white rounded-lg'>
                            <h2 className='text-xl font-bold'>Categories</h2>
                            <Categories></Categories>
                        </aside>
                        <aside className='col-span-9 rounded-lg'>
                            {state=="loading"?<Loading></Loading> : <Outlet></Outlet>}
                        </aside>
                    </main>
                </div>
            </section>
            <section className='py-5 my-5 w-11/12 mx-auto'>
                <PopularToys></PopularToys>
            </section>
            <section className='w-11/12 mx-auto bg-white'>
                <UniqueAppeal></UniqueAppeal>
            </section>
        </div>
    );
};

export default HomePage;