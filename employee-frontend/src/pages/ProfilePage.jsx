import React from 'react';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
    const { user } = useAuth();

    if (!user) return null;

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow-sm">
                        <div className="card-body p-4 text-center">
                            <h2 className="mb-4">My Profile</h2>
                            <img src={`https://ui-avatars.com/api/?name=${user.fullName}&background=random&size=128`} className="rounded-circle mb-3" alt="Avatar" />
                            <h4>{user.fullName}</h4>
                            <p className="text-muted">{user.email}</p>
                            <span className="badge bg-info text-dark">{user.role}</span>
                            <hr />
                            <p className="mt-3 text-start">
                                To update your password or information, please contact HR administration.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
