import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { Eye, EyeOff } from 'lucide-react';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('Employee');
    const [showPassword, setShowPassword] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password, role);
            toast.success('Logged in successfully!');
            navigate('/dashboard');
        } catch (error) {
            toast.error('Invalid credentials');
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-4">
                    <div className="card shadow-sm">
                        <div className="card-body p-4">
                            <h2 className="text-center mb-4">Login</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label>Email</label>
                                    <input type="email" required className="form-control" value={email} onChange={e => setEmail(e.target.value)} />
                                </div>
                                <div className="mb-3">
                                    <label>Password</label>
                                    <div className="input-group">
                                        <input type={showPassword ? "text" : "password"} required className="form-control" value={password} onChange={e => setPassword(e.target.value)} />
                                        <button type="button" className="btn btn-outline-secondary" onClick={() => setShowPassword(!showPassword)}>
                                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label>Login As</label>
                                    <select className="form-select" value={role} onChange={e => setRole(e.target.value)} required>
                                        <option value="Employee">Employee</option>
                                        <option value="HR">HR</option>
                                    </select>
                                </div>
                                <button type="submit" className="btn btn-primary w-100 mb-3">Login</button>
                                <div className="text-center">
                                    Don't have an account? <Link to="/signup">Sign up</Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
