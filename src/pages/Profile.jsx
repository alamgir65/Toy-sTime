import React, { use, useEffect, useState } from 'react';
import { AuthContext } from '../providers/AuthContext';
import { NavLink } from 'react-router';
import { IoEyeOffSharp, IoEyeSharp } from 'react-icons/io5';
import { updateProfile } from 'firebase/auth';

const Profile = () => {
    const { user } = use(AuthContext);
    const [success, setSuccess] = useState(false);
    const [showPass, setShowPass] = useState(false);

    const dummy = 'https://i.ibb.co.com/XxVsNkdY/dummy.jpg';

    const updateHandler = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const photo = e.target.photo.value;
        const profile = {
            displayName: name,
            photoURL: photo
        };

        setSuccess(false);
        updateProfile(user, profile)
            .then(() => {
                setSuccess(true);
                
            })
            .catch(err => {
                
            })
    }
    useEffect(() => {
        document.title = "ToyTime's - Profile";
    }, [])
    return (
        <div className='flex flex-col sm:flex-row justify-between w-11/12 mx-auto mt-5 items-center text-center'>
            <div className='flex-1'>
                <div className='w-1/2 mx-auto'>
                    <img className='rounded-[50%]' src={(user.photoURL) ? user.photoURL : dummy} alt="" />
                </div>
                <h1 className='text-2xl font-semibold my-3 mt-8'>Name : {user.displayName}</h1>
                <p>Email : {user.email}</p>
            </div>
            <div className='flex justify-center flex-1 items-center sm:min-h-screen mt-0 mt-10'>
                <div className="card bg-base-100 w-full max-w-lg shrink-0 shadow-2xl py-5">
                    <h2 className="text-lg sm:text-2xl font-bold text-center">Edit Your Information</h2>
                    <div className="card-body">
                        <form onSubmit={updateHandler}>
                            <fieldset className="fieldset">
                                <label className="label">Name</label>
                                <input name='name' type="text" className="input w-full" placeholder="Name" />
                                <label className="label">Photo Url</label>
                                <input name='photo' type="text" className="input w-full" placeholder="PhotoURL" />
                                <button type='submit' className="btn btn-neutral text-white mt-4">Update</button>

                                {
                                    success && <p className='text-green-500'>User created successfully.</p>
                                }
                            </fieldset>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;