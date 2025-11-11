import React from 'react';
import TableRow from './TableRow';

const WishlistTable = ({wishlist}) => {
    return (
        <div className='w-11/12 mx-auto my-5'>
            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>
                                No.
                            </th>
                            <th>Product</th>
                            <th>Unit Price</th>
                            <th>Stock Status</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            wishlist.map((item,index) => <TableRow key={index} item={item} index={index}></TableRow>)
                        }
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default WishlistTable;