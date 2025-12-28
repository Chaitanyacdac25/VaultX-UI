

import { NavLink } from 'react-router-dom';
import { FaTachometerAlt, FaUserPlus, FaUsers, FaUserTie, FaSignOutAlt, FaList } from 'react-icons/fa';

const AdminSidebar = () => {
  const linkClasses = "flex items-center gap-3 px-4 py-2 rounded hover:bg-blue-100 transition text-sm";

  return (
    <div className="h-screen w-64 bg-blue-700 text-yellow flex flex-col p-4 shadow-lg sticky top-0">
      <div className="text-2xl font-bold text-center mb-6">VaultX Admin</div>

      <nav className="flex-1 space-y-1">
        <NavLink to="/admin" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaTachometerAlt /> Dashboard
        </NavLink>

        <NavLink to="/admin/users" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaUsers /> Employee Management
        </NavLink>

        <NavLink to="/admin/view-customers" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaUsers /> View Customers
        </NavLink>

         <NavLink to="/admin/active-accounts" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaUsers /> ActiveAccounts
        </NavLink>
        
        

        <NavLink to="/admin/audit-logs" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaList /> Audit Logs
        </NavLink>

       
      </nav>

      <div>
        <NavLink to="/logout" className="flex items-center gap-3 px-4 py-2 mt-4 bg-red-600 rounded hover:bg-red-700 transition text-sm">
          <FaSignOutAlt /> Logout
        </NavLink>


        
      </div>
    </div>
  );
};

export default AdminSidebar;
