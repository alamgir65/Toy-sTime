import React, { use } from 'react';
import { NavLink } from 'react-router';

const categoryPromise = fetch('/categories.json').then(res => res.json());

const Categories = () => {
    const categories = use(categoryPromise);
    return (
        <div className='space-y-2 mt-5'>
            {
                categories.map(category => <NavLink to={`/category/${category.categoryId}`} key={category.categoryId} className='btn w-full '>{category.categoryName}</NavLink>)
            }
        </div>
    );
};

export default Categories;