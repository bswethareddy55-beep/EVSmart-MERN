
import React, { useState } from 'react';
import styles from './register.module.css';
import { NavLink, useNavigate } from 'react-router-dom';
import API from '../api/axiosInstance';
import { toast } from 'react-toastify';

const Register = () => {

    const [userData, setUserData] = useState({
        username: "",
        useremail: "",
        userpswd: "",
        contact: ""
    });

    const navigate = useNavigate();

    function handleChange(e) {
        const { name, value } = e.target;

        setUserData({
            ...userData,
            [name]: value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            const response = await API.post(
                "/users/register",
                userData
            );

            toast.success(response.data.message);

            setUserData({
                username: "",
                useremail: "",
                userpswd: "",
                contact: ""
            });

            navigate("/login");

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Registration Failed"
            );

            console.log(error);
        }
    }

    return (
        <div className={styles.registerContainer}>
            <div className={styles.registerCard}>

                <h2>Create Account</h2>

                <p className={styles.registerSubtitle}>
                    Register to get started with us!
                </p>

                <form onSubmit={handleSubmit}>

                    <div className={styles.inputGroup}>
                        <label>Username</label>
                        <input
                            type="text"
                            placeholder="Enter your username"
                            name="username"
                            value={userData.username}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            name="useremail"
                            value={userData.useremail}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            name="userpswd"
                            value={userData.userpswd}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label>Contact Number</label>
                        <input
                            type="tel"
                            placeholder="Enter your contact number"
                            name="contact"
                            value={userData.contact}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className={styles.registerBtn}
                    >
                        Register
                    </button>

                </form>

                <p className={styles.loginLink}>
                    Already have an account?
                    <NavLink to="/login">Login</NavLink>
                </p>

            </div>
        </div>
    );
};

export default Register;
