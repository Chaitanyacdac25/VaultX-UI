import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaLock, FaPhone, FaCalendarAlt, FaMapMarkedAlt, FaCity, FaGlobeAsia, FaHashtag } from 'react-icons/fa';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AppNavbar from '../components/AppNavbar';
import Footer from '../components/Footer';

const RegisterPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phoneNumber: '',
    dateOfBirth: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  const [errors, setErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState('');

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (!/^\d{10}$/.test(formData.phoneNumber)) newErrors.phoneNumber = 'Valid 10-digit phone number required';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!/^\d{6}$/.test(formData.pincode)) newErrors.pincode = 'Valid 6-digit pincode required';
    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      try {
        await axios.post('http://localhost:8080/api/auth/register', {
          ...formData,
          phoneno: formData.phoneNumber, // backend expects 'phoneno'
        });
        navigate('/login');
      } catch (error) {
        setErrorMessage('Registration failed. Try again.');
      }
    }
  };

  const renderInput = (label, name, icon, type = 'text', placeholder = '') => (
    <div className="mb-4">
      <label className="block mb-1 font-medium">{label}</label>
      <div className="flex items-center border rounded-lg p-2 focus-within:ring-2 focus-within:ring-blue-500">
        <span className="text-gray-500 mr-2">{icon}</span>
        <input
          type={type}
          name={name}
          value={formData[name]}
          onChange={handleChange}
          placeholder={placeholder}
          className="flex-1 outline-none bg-transparent"
        />
      </div>
      {errors[name] && <p className="text-red-500 text-sm mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <>
      <AppNavbar />
      <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center px-4 py-10">
        <div className="bg-white shadow-xl rounded-2xl w-full max-w-2xl p-8">
          <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">Open a New Account</h2>

          {errorMessage && <p className="text-red-600 mb-4 text-center">{errorMessage}</p>}

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {renderInput('First Name', 'firstName', <FaUser />)}
              {renderInput('Last Name', 'lastName', <FaUser />)}
              {renderInput('Email', 'email', <FaEnvelope />, 'email')}
              {renderInput('Password', 'password', <FaLock />, 'password')}
              {renderInput('Phone Number', 'phoneNumber', <FaPhone />, 'text', '10-digit')}
              {renderInput('Date of Birth', 'dateOfBirth', <FaCalendarAlt />, 'date')}
              {renderInput('Address', 'address', <FaMapMarkedAlt />)}
              {renderInput('City', 'city', <FaCity />)}
              {renderInput('State', 'state', <FaGlobeAsia />)}
              {renderInput('Pincode', 'pincode', <FaHashtag />, 'text', '6-digit')}
            </div>

            <button
              type="submit"
              className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition duration-300 font-semibold"
            >
              Register Account
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default RegisterPage;
