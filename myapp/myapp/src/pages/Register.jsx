import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Register.css';
import Citylist from './Citylist';

function Register() {
    const navigate = useNavigate();

    let [formdata, setformdata] = useState({
        fname: "",
        lname: "",
        mobilenumber: "",
        email: "",
        password: "",
        gender: "",
        city: "",
        role: "user",
    });
    
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        let newErrors = {};
        if (!formdata.fname) newErrors.fname = "First name is required";
        if (!formdata.lname) newErrors.lname = "Last name is required";
        if (!formdata.mobilenumber || !/^\d{10}$/.test(formdata.mobilenumber)) 
            newErrors.mobilenumber = "Valid phone number is required";
        if (!formdata.email || !/\S+@\S+\.\S+/.test(formdata.email)) 
            newErrors.email = "Valid email is required";
        if (!formdata.password) newErrors.password = "Password is required";
        if (!formdata.gender) newErrors.gender = "Gender is required";
        if (!formdata.role) newErrors.role = "User type is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const formDataHandler = (e) => {
        let { name, value } = e.target;
        setformdata(existing => ({
            ...existing,
            [name]: value
        }));
    }

    const submitHandler = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        let response = await fetch("http://localhost:9000/register", {
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formdata)
        });

        let result = await response.json();

        if (!response.ok) {
            alert(result.message || "Registration failed");
            return;
        }

        alert(result.message || "Registration successful");
        navigate('/login');
    };

    return (
        <div className="register-container mt-5">
            <div className="register-card mt-5">
                <h2 className="register-title">Register</h2>
                <form onSubmit={submitHandler} className="register-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="fname">First Name</label>
                            <input
                                type="text"
                                id="fname"
                                name="fname"
                                value={formdata.fname}
                                onChange={formDataHandler}
                                className={`form-control ${errors.fname ? 'is-invalid' : ''}`}
                            />
                            {errors.fname && <div className="invalid-feedback">{errors.fname}</div>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="lname">Last Name</label>
                            <input
                                type="text"
                                id="lname"
                                name="lname"
                                value={formdata.lname}
                                onChange={formDataHandler}
                                className={`form-control ${errors.lname ? 'is-invalid' : ''}`}
                            />
                            {errors.lname && <div className="invalid-feedback">{errors.lname}</div>}
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="mobilenumber">Phone Number</label>
                        <input
                            type="text"
                            id="mobilenumber"
                            name="mobilenumber"
                            value={formdata.mobilenumber}
                            onChange={formDataHandler}
                            className={`form-control ${errors.mobilenumber ? 'is-invalid' : ''}`}
                        />
                        {errors.mobilenumber && <div className="invalid-feedback">{errors.mobilenumber}</div>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formdata.email}
                            onChange={formDataHandler}
                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        />
                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formdata.password}
                            onChange={formDataHandler}
                            className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                        />
                        {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                    </div>

                    <div className="form-group">
                        <label>Gender</label>
                        <select
                            name="gender"
                            value={formdata.gender}
                            onChange={formDataHandler}
                            className={`form-select ${errors.gender ? 'is-invalid' : ''}`}
                        >
                            <option value="">Select gender</option>
                            <option value="1">Male</option>
                            <option value="2">Female</option>
                        </select>
                        {errors.gender && <div className="invalid-feedback">{errors.gender}</div>}
                    </div>

                    <div className="form-group">
                        <label>User Type</label>
                        <select
                            name="role"
                            value={formdata.role}
                            onChange={formDataHandler}
                            className="form-select"
                        >
                            <option value="user">Customer</option>
                            <option value="farmer">Farmer</option>
                        </select>
                    </div>

                    <div className='mb-3 position-relative '>
                    
                    <div className="form-group">
                        <label htmlFor="citylist">city</label>
                        <Citylist/>
   
                    
                    </div>
 

   </div>
                    <button type="submit" className="register-button">Register</button>
                </form>
            </div>
        </div>
    );
}

export default Register;