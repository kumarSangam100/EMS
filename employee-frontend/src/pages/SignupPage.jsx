import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthService from '../services/AuthService';
import { toast } from 'react-toastify';
import { Eye, EyeOff } from 'lucide-react';

const SignupPage = () => {
    const [formData, setFormData] = useState({ fullName: '', email: '', password: '', confirmPassword: '', role: 'Employee' });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const validate = () => {
        if (formData.fullName.length < 3) return 'Full name must be at least 3 characters.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return 'Invalid email format.';
        if (formData.password.length < 8) return 'Password must be at least 8 characters.';
        if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])/.test(formData.password)) {
            return 'Password must contain uppercase, lowercase, number, and special character.';
        }
        if (formData.password !== formData.confirmPassword) return 'Passwords do not match.';
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const error = validate();
        if (error) {
            toast.error(error);
            return;
        }

        try {
            await AuthService.register(formData);
            toast.success('Registration successful! Please log in.');
            navigate('/login');
        } catch (err) {
            toast.error(err.response?.data || 'Registration failed');
        }
    };

    return (
        <div className="container mt-5 mb-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-5">
                    <div className="card shadow-sm">
                        <div className="card-body p-4">
                            <h2 className="text-center mb-4">Sign Up</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label>Full Name</label>
                                    <input type="text" name="fullName" required className="form-control" value={formData.fullName} onChange={handleChange} />
                                </div>
                                <div className="mb-3">
                                    <label>Email</label>
                                    <input type="email" name="email" required className="form-control" value={formData.email} onChange={handleChange} />
                                </div>
                                <div className="mb-3">
                                    <label>Password</label>
                                    <div className="input-group">
                                        <input type={showPassword ? "text" : "password"} name="password" required className="form-control" value={formData.password} onChange={handleChange} />
                                        <button type="button" className="btn btn-outline-secondary" onClick={() => setShowPassword(!showPassword)}>
                                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>
                                    <small className="form-text text-muted">Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char.</small>
                                </div>
                                <div className="mb-3">
                                    <label>Confirm Password</label>
                                    <div className="input-group">
                                        <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword" required className="form-control" value={formData.confirmPassword} onChange={handleChange} />
                                        <button type="button" className="btn btn-outline-secondary" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                                            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label>Role</label>
                                    <select name="role" className="form-select" value={formData.role} onChange={handleChange} required>
                                        <option value="Employee">Employee</option>
                                        <option value="HR">HR</option>
                                    </select>
                                </div>
                                <button type="submit" className="btn btn-primary w-100 mb-3">Register</button>
                                <div className="text-center">
                                    Already have an account? <Link to="/login">Login</Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignupPage;
