import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const StudentLogin = () => {
  const [roll, setRoll] = useState('');
  const [dob, setDob] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.post('http://localhost:3000/api/login', {
        rollNumber: roll,
        Password: dob,
      });

      let rollno = JSON.stringify(roll);
      localStorage.setItem('studentRollNumber', rollno);

      if (response.status === 200) {
        if (localStorage.getItem('studentRollNumber')) {
          navigate(`/student-dashboard`);
        } else {
          navigate(`/`);
        }
      } else {
        setError('Invalid Roll Number or Password');
      }
    } catch (error) {
      setError('Invalid Roll Number or Password');
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-black text-white px-4">
      <div className="w-full max-w-sm sm:max-w-md bg-gray-800 p-6 sm:p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-purple-400 mb-6">
          🎓 Student Login
        </h2>

        {/* Roll Number Input */}
        <div className="mb-4">
          <label className="block text-sm mb-1 sm:mb-2">Roll Number</label>
          <input
            type="text"
            value={roll}
            onChange={(e) => setRoll(e.target.value)}
            placeholder="Enter Roll Number"
            className="w-full px-4 py-2 rounded bg-gray-700 border border-gray-600 text-white 
              focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm sm:text-base"
          />
        </div>

        {/* Password Input */}
        <div className="mb-6">
          <label className="block text-sm mb-1 sm:mb-2">Password</label>
          <input
            type="password"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            placeholder="Enter Password"
            className="w-full px-4 py-2 rounded bg-gray-700 border border-gray-600 text-white 
              focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm sm:text-base"
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 text-center text-red-400 text-xs sm:text-sm">
            {error}
          </div>
        )}

        {/* Login Button */}
        <button
          onClick={handleLogin}
          disabled={loading}
          className={`w-full py-2 sm:py-3 rounded font-semibold transition duration-300 text-sm sm:text-base ${
            loading
              ? 'bg-gray-600 cursor-not-allowed'
              : 'bg-purple-600 hover:bg-purple-800'
          }`}
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Logging in...
            </div>
          ) : (
            'Login'
          )}
        </button>
      </div>
    </div>
  );
};

export default StudentLogin;
