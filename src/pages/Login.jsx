
import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Login.css';
import { toast } from 'react-toastify'; 

const API_BASE_URL = 'https://jamyyyyyy-production.up.railway.app';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    const tokenKey = 'userToken'; 

    try {
      const response = await axios.post(`${API_BASE_URL}/api/login`, { email, password });
      
      if (response.data.token) {
          localStorage.setItem(tokenKey, response.data.token);
          
          toast.success('تم تسجيل الدخول بنجاح! مرحبا بعودتك.'); 
          
          navigate('/success'); 
      } else {
          toast.error(response.data.message || 'فشل تسجيل الدخول. لم يتم استقبال التوكن.');
      }

    } catch (error) {
      const errorMessage = error.response?.data?.message || 'فشل تسجيل الدخول. تحقق من بياناتك.';
      toast.error(errorMessage);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="login-container"> 
      <div className="login-card">
        
        <h2 className="login-title">تسجيل الدخول</h2>
        <p className="login-subtitle">استمر في الإبداع والنشر.</p>

        <form onSubmit={handleLogin} className="login-form">
          
          <input type="email" placeholder="البريد الإلكتروني" value={email} onChange={(e) => setEmail(e.target.value)} required
            className="input-field"
          />
          
          <input type="password" placeholder="كلمة المرور" value={password} onChange={(e) => setPassword(e.target.value)} required
            className="input-field"
          />
          
          <button type="submit" disabled={isLoading}
            className={`login-button ${isLoading ? 'loading' : ''}`}
          >
            {isLoading ? 'جاري الدخول...' : 'دخول'}
          </button>
        </form>
        
        <p className="signup-link">
          ليس لديك حساب؟{' '}
          <Link to="/signup" className="link-text">
            سجل الآن
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;