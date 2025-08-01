import React, { useState } from 'react';
import axios from 'axios';

const AuthModal = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({name: '', email: '', password:''});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]:e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');

    const url = isLogin ? 'http://localhost:5000/api/auth/login' : 'http://localhost:5000/api/auth/signup';

    try{
      const response = await axios.post(url, formData);

      setSuccess(isLogin ? 'Logged in successfully!': 'Signup successful!');
      
      if(response.data.token){
        localStorage.setItem('token', response.data.token);
      }
      
      setFormData({name:'', email:'', password:''});

      setTimeout(()=>{
        onClose();
      }, 1500);

    }catch(err){
      const msg = err.response?.data?.message || 'Something went wrong';
      setError(msg)
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-gray-900 text-white w-[90%] max-w-md p-6 rounded-lg relative shadow-lg">
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-2 right-2 text-lime-400 text-xl font-bold">&times;</button>

        {/* Toggle Tabs */}
        <div className="flex justify-center mb-6">
          <button
            onClick={() => setIsLogin(true)}
            className={`px-4 py-2 font-bold ${isLogin ? 'text-lime-400 border-b-2 border-lime-400' : 'text-gray-400'}`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`px-4 py-2 font-bold ${!isLogin ? 'text-lime-400 border-b-2 border-lime-400' : 'text-gray-400'}`}
          >
            Signup
          </button>
        </div>

        {/* Login Form */}
        {isLogin ? (
          <form className="flex flex-col gap-4">
            <input type="email" placeholder="Email" className="p-2 rounded bg-black text-white border border-gray-600" />
            <input type="password" placeholder="Password" className="p-2 rounded bg-black text-white border border-gray-600" />
            <button type="submit" className="bg-lime-400 text-black font-bold py-2 rounded hover:bg-lime-500 transition">Login</button>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input type="text" placeholder="Name" value={formData.name} onChange={handleChange} className="p-2 rounded bg-black text-white border border-gray-600" />
            <input type="email" placeholder="Email" value={formData.email} onChange={handleChange} className="p-2 rounded bg-black text-white border border-gray-600" />
            <input type="password" placeholder="Password" value={formData.password} onChange={handleChange} className="p-2 rounded bg-black text-white border border-gray-600" />
            <button type="submit" className="bg-lime-400 text-black font-bold py-2 rounded hover:bg-lime-500 transition">{isLogin ? 'Login' : 'Signup'}</button>
            {error && <p className='text-red-400 text-sm text0center'>{error}</p>}
            {success && <p className='text-green-400 text-sm text-center'>{success}</p>}
          </form>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
