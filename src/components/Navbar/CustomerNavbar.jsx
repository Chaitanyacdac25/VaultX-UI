// import React from 'react';
// import { Navbar, Container, Nav } from 'react-bootstrap';
// import { useNavigate } from 'react-router-dom';

// const CustomerNavbar = () => {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem('jwt');
//     navigate('/');
//   };

//   return (
//     <Navbar bg="dark" variant="dark" expand="lg">
//       <Container fluid>
//         <Navbar.Brand>🏦 Customer Portal</Navbar.Brand>
//         <Navbar.Toggle aria-controls="customer-navbar" />
//         <Navbar.Collapse id="customer-navbar" className="justify-content-end">
//           <Nav>
//             <Nav.Link onClick={handleLogout}>Logout</Nav.Link>
//           </Nav>
//         </Navbar.Collapse>
//       </Container>
//     </Navbar>
//   );
// };

// export default CustomerNavbar;


import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CustomerNavbar = () => {
  const [user, setUser] = useState({ firstName: '', lastName: '', email: '' });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const firstName = localStorage.getItem('firstName') || '';
    const lastName = localStorage.getItem('lastName') || '';
    const email = localStorage.getItem('email') || '';
    setUser({ firstName, lastName, email });

    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('jwt');
    navigate('/');
  };

  return (
    <div className="bg-dark shadow px-6 py-4 flex justify-between items-center sticky top-0 z-40">
      <h1 className="text-xl font-semibold text-white">🏦 Customer Portal</h1>

      <div className="relative" ref={dropdownRef}>
        <button
          className="flex items-center gap-3 focus:outline-none"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold uppercase">
            {user.firstName?.charAt(0)}{user.lastName?.charAt(0)}
          </div>
        </button>

        {isDropdownOpen && (
          <div className="absolute right-0 mt-2 w-56 bg-white shadow-lg rounded-md overflow-hidden z-50">
            <div className="p-4 text-sm text-gray-700 border-b">
              <p className="font-semibold">{user.firstName} {user.lastName}</p>
              <p className="text-xs text-gray-500">{user.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-100 text-sm"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerNavbar;
