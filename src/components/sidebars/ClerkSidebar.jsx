// import { Nav } from 'react-bootstrap';
// import { Link } from 'react-router-dom';

// const ClerkSidebar = () => (
//   <Nav className="flex-column bg-light p-3" style={{ height: '100vh', width: '250px' }}>
//     <Nav.Link as={Link} to="/clerk">Dashboard</Nav.Link>
//     <Nav.Link as={Link} to="/clerk/pending-kycs">Pending KYCs</Nav.Link>
//     <Nav.Link as={Link} to="/clerk/clerkvideo-kycs">VideoKYCs</Nav.Link> 
//     <Nav.Link as={Link} to="/clerk/verify/:applicationId">video</Nav.Link>
    
//   </Nav>
// );

// export default ClerkSidebar;


import { NavLink } from 'react-router-dom';
import { FaTachometerAlt, FaClock, FaVideo } from 'react-icons/fa';

const ClerkSidebar = () => {
  const linkClasses = "flex items-center gap-3 px-4 py-2 rounded hover:bg-blue-100 transition text-sm";

  return (
    <div className="h-screen w-64 bg-blue-800 text-white flex flex-col p-4 shadow-lg sticky top-0">
      <div className="text-2xl font-bold text-center mb-6">VaultX Clerk</div>

      <nav className="flex-1 space-y-1">
        <NavLink to="/clerk" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaTachometerAlt /> Dashboard
        </NavLink>

        <NavLink to="/clerk/pending-kycs" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaClock /> Pending KYCs
        </NavLink>

        <NavLink to="/clerk/kyc/:id" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaVideo /> Video KYCs
        </NavLink>

         <NavLink to="/clerk/verify/:applicationId" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaVideo /> Video
        </NavLink>
      </nav>
    </div>
  );
};

export default ClerkSidebar;
