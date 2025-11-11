import React from 'react';
import { removeItemFromWishlist } from '../utilities/wishlistHandler';

const TableRow = ({item,index}) => {
    const wishlistRemoveHandler = () => {
        removeItemFromWishlist(item.toyId);
    }
    return (
        <tr>
            <th>
                {index+1}
            </th>
            <td>
                <div className="flex items-center gap-3">
                    <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                            <img
                                src={item.pictureURL}
                                alt="Img" />
                        </div>
                    </div>
                    <div>
                        <div className="font-bold">{item.toyName}</div>
                        <div className="text-sm opacity-50">{item.subCategory}</div>
                    </div>
                </div>
            </td>
            <td>
                <h1 className='text-lg font-bold'>${item.price}</h1>
            </td>
            <td>
                {item.availableQuantity > 0 ? <span className='text-green-600 font-semibold'>In Stock</span> : <span className='text-red-600 font-semibold'>Out of Stock</span>}
            </td>
            <th>
                <button className={`btn btn-secondary ${item.availableQuantity <= 0 ? 'disabled' : ''} btn-xs`}>Add to Cart</button>
                <br />
                <button onClick={wishlistRemoveHandler} className='btn btn-primary btn-xs mt-2'>Remove</button>
            </th>
        </tr>
    );
};

export default TableRow;