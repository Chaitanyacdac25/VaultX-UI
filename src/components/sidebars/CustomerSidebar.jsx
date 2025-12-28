


import { NavLink } from 'react-router-dom';
import {
  FaTachometerAlt, FaFileAlt, FaVideo, FaMoneyBill, FaArrowDown, FaArrowUp, FaExchangeAlt, FaRegFilePdf
} from 'react-icons/fa';

const CustomerSidebar = () => {
  const linkClasses = "flex items-center gap-3 px-4 py-2 rounded hover:bg-blue-100 transition text-sm";

  return (
    <div className="h-screen w-64 bg-blue-800 text-white flex flex-col p-4 shadow-lg sticky top-0">
      <div className="text-2xl font-bold text-center mb-6">VaultX Customer</div>

      <nav className="flex-1 space-y-1">
        <NavLink to="/customer" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaTachometerAlt /> Dashboard
        </NavLink>

        {/* <NavLink to="/customer/apply-kyc" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaFileAlt /> Apply KYC
        </NavLink> */}

        <NavLink to="/customer/video-kyc" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaVideo /> Video KYC
        </NavLink>

        <NavLink to="/customer/account-info" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaMoneyBill /> Account Info
        </NavLink>

        <NavLink to="/customer/deposit" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaArrowDown /> Deposit
        </NavLink>

        <NavLink to="/customer/withdraw" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaArrowUp /> Withdraw
        </NavLink>

        <NavLink to="/customer/transfer" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaExchangeAlt /> Transfer Funds
        </NavLink>
        
         <NavLink to="/customer/transactions" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaExchangeAlt /> Transaction History
        </NavLink>


        {/* <NavLink to="/customer/video-kyc" className={({ isActive }) => `${linkClasses} ${isActive ? 'bg-blue-700' : ''}`}>
          <FaRegFilePdf /> video
        </NavLink> */}
      </nav>
    </div>
  );
};

export default CustomerSidebar;
