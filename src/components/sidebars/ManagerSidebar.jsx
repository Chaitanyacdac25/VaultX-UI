// // src/components/Sidebar/ManagerSidebar.jsx
// import { Nav } from 'react-bootstrap';
// import { Link } from 'react-router-dom';

// const ManagerSidebar = () => (
//   <Nav className="flex-column bg-light p-3" style={{ height: '100vh', width: '250px' }}>
//     <Nav.Link as={Link} to="/manager">Dashboard</Nav.Link>
//     <Nav.Link as={Link} to="/manager/review-kycs">Pending KYC Reviews</Nav.Link>
//     <Nav.Link as={Link} to="/manager/approved-kycs">Approved KYCs</Nav.Link>
//     <Nav.Link as={Link} to="/manager/rejected-kycs">Rejected KYCs</Nav.Link>
//     <Nav.Link as={Link} to="/manager/review/:applicationId">Rejected KYCPage</Nav.Link>
    

//   </Nav>
// );

// export default ManagerSidebar;


import { NavLink } from 'react-router-dom';
import {
  FaTachometerAlt, FaHourglassHalf, FaCheckCircle, FaTimesCircle, FaEye
} from 'react-icons/fa';

const ManagerSidebar = () => {
  const linkClasses = "flex items-center gap-3 px-4 py-2 rounded hover:bg-blue-100 transition text-sm";

  return (
    <div className="h-screen w-64 bg-blue-800 text-white flex flex-col p-4 shadow-lg sticky top-0">
      <div className="text-2xl font-bold text-center mb-6">VaultX Manager</div>

      <nav className="flex-1 space-y-1">
        <NavLink to="/manager" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaTachometerAlt /> Dashboard
        </NavLink>

        <NavLink to="/manager/review-kycs" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaHourglassHalf /> Pending Reviews
        </NavLink>

        <NavLink to="/manager/approved-kycs" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaCheckCircle /> Approved KYCs
        </NavLink>

        <NavLink to="/manager/rejected-kycs" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaTimesCircle /> Rejected KYCs
        </NavLink>

        <NavLink to="/manager/review-kyc/:id" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaEye /> Review Application
        </NavLink>
      </nav>
    </div>
  );
};

export default ManagerSidebar;
