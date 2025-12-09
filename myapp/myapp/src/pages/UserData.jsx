import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './UserData.css'; // You can create this for styling

function UserData() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [editFormData, setEditFormData] = useState({
        fname: '',
        lname: '',
        mobilenumber: '',
        email: '',
        password: '',
        gender: ''
    });
    const navigate = useNavigate();

    useEffect(() => {
        // Check if user is admin before allowing access
        const user = JSON.parse(localStorage.getItem('user') || 'null');
        if (!user || user.role !== 'admin') {
            alert('Access denied. Admin privileges required.');
            navigate('/');
            return;
        }
        fetchUserData();
    }, [navigate]);

    const fetchUserData = async () => {
        try {
            const response = await fetch('http://localhost:9000/userData');
            if (!response.ok) {
                throw new Error('Failed to fetch user data');
            }
            const data = await response.json();
            setUsers(data);
            setLoading(false);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    const handleDelete = async (userId) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                const response = await fetch(`http://localhost:9000/deleteUser/${userId}`, {
                    method: 'DELETE'
                });
                if (!response.ok) {
                    throw new Error('Failed to delete user');
                }
                // Refresh the user list after deletion
                fetchUserData();
            } catch (err) {
                setError(err.message);
            }
        }
    };

    const handleEdit = (user) => {
        setEditingId(user.userid);
        setEditFormData({
            fname: user.fname,
            lname: user.lname,
            mobilenumber: user.Mobilenumber,
            email: user.email,
            password: '', // Password should be handled carefully in a real app
            gender: user.gender
        });
    };

    const handleEditFormChange = (e) => {
        const { name, value } = e.target;
        setEditFormData({
            ...editFormData,
            [name]: value
        });
    };

    const handleUpdate = async (userId) => {
        try {
            const response = await fetch(`http://localhost:9000/updateUser/${userId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(editFormData)
            });
            if (!response.ok) {
                throw new Error('Failed to update user');
            }
            // Refresh the user list after update
            fetchUserData();
            setEditingId(null);
        } catch (err) {
            setError(err.message);
        }
    };

    const handleCancelEdit = () => {
        setEditingId(null);
    };

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    if (error) {
        return <div className="error">Error: {error}</div>;
    }

    return (
        <div className="user-data-container">
            <h2>User Management</h2>
            <table className="user-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Mobile</th>
                        <th>Email</th>
                        <th>Gender</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.userid}>
                            {editingId === user.userid ? (
                                <>
                                    <td>{user.userid}</td>
                                    <td>
                                        <input
                                            type="text"
                                            name="fname"
                                            value={editFormData.fname}
                                            onChange={handleEditFormChange}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="text"
                                            name="lname"
                                            value={editFormData.lname}
                                            onChange={handleEditFormChange}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="text"
                                            name="mobilenumber"
                                            value={editFormData.mobilenumber}
                                            onChange={handleEditFormChange}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="email"
                                            name="email"
                                            value={editFormData.email}
                                            onChange={handleEditFormChange}
                                        />
                                    </td>
                                    <td>
                                        <select
                                            name="gender"
                                            value={editFormData.gender}
                                            onChange={handleEditFormChange}
                                        >
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                        </select>
                                    </td>
                                    <td>
                                        <button onClick={() => handleUpdate(user.userid)}>Save</button>
                                        <button onClick={handleCancelEdit}>Cancel</button>
                                    </td>
                                </>
                            ) : (
                                <>
                                    <td>{user.userid}</td>
                                    <td>{user.fname}</td>
                                    <td>{user.lname}</td>
                                    <td>{user.Mobilenumber}</td>
                                    <td>{user.email}</td>
                                    <td>{user.gender}</td>
                                    <td>
                                        <button onClick={() => handleEdit(user)}>Edit</button>
                                        <button onClick={() => handleDelete(user.userid)}>Delete</button>
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default UserData;