// // src/pages/Admin/Dashboard.jsx
// import AdminLayout from '../../layouts/AdminLayout';
// import React from 'react';

// const AdminDashboard = () => {
//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     window.location.href = '/login';
//   };

//   return (
//     <AdminLayout onLogout={handleLogout}>
//       <h2>Welcome, Admin</h2>
//       <p>This is your dashboard.</p>
//     </AdminLayout>
//   );
// };

// export default AdminDashboard;

// src/pages/Admin/Dashboard.jsx
import AdminLayout from '../../layouts/AdminLayout';
import { Card } from 'react-bootstrap';

const AdminDashboard = () => {
  return (
    <AdminLayout>
      <h3>Welcome, Admin 👑</h3>
      <Card className="mt-3">
        <Card.Body>
          <Card.Title>Admin Control Panel</Card.Title>
          <Card.Text>
            Manage Clerks, Managers, Customers, and view audit logs.
          </Card.Text>
        </Card.Body>
      </Card>
    </AdminLayout>
  );
};

export default AdminDashboard;
