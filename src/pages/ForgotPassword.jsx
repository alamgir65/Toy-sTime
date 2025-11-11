import { sendPasswordResetEmail } from 'firebase/auth';
import React, { useEffect } from 'react';
import { auth } from '../firebase/firebase.init';
import { ToastContainer, toast } from 'react-toastify';

const ForgotPassword = () => {
    const notify = () => toast("Check your Email");

    const forgotHandler = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        
        sendPasswordResetEmail(auth, email)
            .then(() => {
                notify();
                setTimeout(() => {
                    window.open("https://mail.google.com", "_blank");
                }, 2000);
            })
            .catch(err => {
                
            })
    }
    useEffect(() => {
        document.title = "ToyTime's - FOrgot Password";
    }, [])
    return (
        <div className='flex justify-center mt-10'>
            <div className="card bg-base-100 w-full max-w-md shrink-0 shadow-2xl py-5">
                <h2 className="text-2xl font-bold text-center">Send Reset Email</h2>
                <div className="card-body">
                    <form onSubmit={forgotHandler}>
                        <fieldset className="fieldset">
                            <label className="label">Email</label>
                            <input name='email' type="email" className="input w-full" placeholder="Email" />
                            <ToastContainer />
                            <button type='submit' className="btn btn-secondary mt-4">Send Reset Email</button>
                        </fieldset>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;