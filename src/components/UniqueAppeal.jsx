import React from 'react';
import bigImg from '../assets/Rectangle_7.webp'
import girlImg from '../assets/cuttiee_girl.webp'
import choto1 from '../assets/choto1.avif'
import choto2 from '../assets/choto2.png'
import choto3 from '../assets/choto3.webp'

const UniqueAppeal = () => {
    return (
        <div>
            <div className='my-15'>
                <img className='w-full rounded-2xl' src={bigImg} alt="Banner" />
            </div>
            <div className='flex flex-col sm:flex-row gap-5 items-center mb-10'>
                <div className='flex-1 p-8'>
                    <img src={girlImg} alt="Cuttiee" />
                </div>
                <div className='flex-1'>
                    <h1 className='text-xl sm:text-3xl font-bold mb-9'>The Unique Appeal Of Toy Time Toys & Games</h1>
                    <div className='flex items-center gap-5'>
                        <div className='bg-base-300 rounded-lg p-5'>
                            <img src={choto1} alt="img" />
                        </div>
                        <div>
                            <h2 className='text-xl font-bold mb-2'>Exclusive Toy Collections</h2>
                            <p className='text-accent'>Enim diam vulputate ut pharetra. Adipiscing elit pellentesque habitant morbi tristique.</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-5 my-6'>
                        <div className='bg-base-300 rounded-lg p-5'>
                            <img src={choto2} alt="img" />
                        </div>
                        <div>
                            <h2 className='text-xl font-bold mb-2'>Extensive Toy Assortment</h2>
                            <p className='text-accent'>Viverra maecenas accumsan lacus vel. Sed viverra ipsum nunc aliquet bibendum enim.</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-5'>
                        <div className='bg-base-300 rounded-lg p-5'>
                            <img src={choto3} alt="img" />
                        </div>
                        <div>
                            <h2 className='text-xl font-bold mb-2'>Complimentary Shipping</h2>
                            <p className='text-accent'>Nibh praesent tristique magna sit amet.Lorem ipsum is simply dummy text printing typesetting industry.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UniqueAppeal;