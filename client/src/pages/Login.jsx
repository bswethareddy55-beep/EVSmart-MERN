
import React, { useState } from 'react';
import styles from './login.module.css';
import { NavLink, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../api/axiosInstance';

const Login = () => {

    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        useremail: "",
        userpswd: ""
    });

    function handleChange(e) {
        const { name, value } = e.target;

        setLoginData({
            ...loginData,
            [name]: value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            const response = await API.post(
                "/users/login",
                loginData
            );

            sessionStorage.setItem(
                "loginDetails",
                JSON.stringify(response.data.user)
            );

            toast.success("Login Successful");

            navigate("/dashboard");

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Login Failed"
            );

            console.log(error);
        }
    }

    return (
        <div className={styles.loginContainer}>
            <div className={styles.loginCard}>

                <div className={styles.loginIcon}>
                    <span>👤</span>
                </div>

                <h2>Welcome Back!</h2>

                <p className={styles.loginSubtitle}>
                    Login to continue your journey
                </p>

                <form onSubmit={handleSubmit}>

                    <div className={styles.inputGroup}>
                        <label>Email Address</label>

                        <input
                            type="email"
                            name="useremail"
                            placeholder="Enter your email"
                            value={loginData.useremail}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label>Password</label>

                        <input
                            type="password"
                            name="userpswd"
                            placeholder="Enter your password"
                            value={loginData.userpswd}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className={styles.loginOptions}>
                        <label className={styles.remember}>
                            <input type="checkbox" />
                            <span>Remember Me</span>
                        </label>

                        <a href="/forgot-password">
                            Forgot Password?
                        </a>
                    </div>

                    <button
                        type="submit"
                        className={styles.loginBtn}
                    >
                        Login
                    </button>

                </form>

                <p className={styles.registerLink}>
                    Don't have an account?

                    <NavLink
                        to="/register"
                        className={styles.registerAnimation}
                    >
                        Register
                    </NavLink>
                </p>

            </div>
        </div>
    );
};

export default Login;
