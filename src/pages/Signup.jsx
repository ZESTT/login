import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Login.css'; 
import { toast } from 'react-toastify'; 

const API_BASE_URL = 'https://jamyyyyyy-production.up.railway.app';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/api/signup`, {
        name,
        email,
        password,
      });

      if (response.data.message === "succes") {
        
        toast.success('تم إنشاء الحساب بنجاح! يمكنك الآن تسجيل الدخول.');
        
        navigate('/login'); 
      } else {
       
        toast.error(response.data.message || 'فشل التسجيل. حاول مرة أخرى.');
      }

    } catch (error) {
      const errorMessage = error.response?.data?.message || 'فشل الاتصال بالخادم.';
            toast.error(errorMessage);
      
      console.error(error);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="login-container"> 
      <div className="login-card">
        
        <h2 className="login-title">إنشاء حساب</h2>
        <p className="login-subtitle">ابدأ رحلتك في النشر معنا.</p>

        <form onSubmit={handleSignup} className="login-form">
          
          <input type="text" placeholder="الاسم الكامل" value={name} onChange={(e) => setName(e.target.value)} required
            className="input-field"
          />

          <input type="email" placeholder="البريد الإلكتروني" value={email} onChange={(e) => setEmail(e.target.value)} required
            className="input-field"
          />
          
          <input type="password" placeholder="كلمة المرور" value={password} onChange={(e) => setPassword(e.target.value)} required
            className="input-field"
          />
          
          <button type="submit" disabled={isLoading}
            className={`login-button ${isLoading ? 'loading' : ''}`}
          >
            {isLoading ? 'جاري التسجيل...' : 'تسجيل'}
          </button>
        </form>
        
        <p className="signup-link">
          لديك حساب بالفعل؟{' '}
          <Link to="/login" className="link-text">
            سجل الدخول
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;