
import React, { useState, useEffect } from 'react';
import {
  Tabs, Tab, Form, Button, Alert,
  Row, Col, Card, Table, Spinner,
  Modal, Badge, InputGroup
} from 'react-bootstrap';
import AdminLayout from '../../layouts/AdminLayout';
import axios from 'axios';

const AdminUserManagement = () => {
  const initialForm = {
    firstName: '', lastName: '', email: '', password: '',
    phoneno: '', dateOfBirth: '', address: '', city: '', state: '', pincode: ''
  };

  const [form, setForm] = useState(initialForm);
  const [success, setSuccess] = useState('');
  const [clerks, setClerks] = useState([]);
  const [managers, setManagers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const [editModal, setEditModal] = useState({ show: false, role: '', data: {} });
  const [editForm, setEditForm] = useState(initialForm);

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleEditChange = (e) => setEditForm({ ...editForm, [e.target.name]: e.target.value });

  const validateFields = (data) => {
    const letterOnly = /^[A-Za-z ]+$/;
    const phoneRegex = /^\d{10}$/;
    const pincodeRegex = /^\d{6}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!letterOnly.test(data.firstName)) return 'First name must contain only letters.';
    if (!letterOnly.test(data.lastName)) return 'Last name must contain only letters.';
    if (!emailRegex.test(data.email)) return 'Invalid email address.';
    if (data.password.length < 6) return 'Password must be at least 6 characters.';
    if (!phoneRegex.test(data.phoneno)) return 'Phone must be 10 digits.';
    if (!letterOnly.test(data.city)) return 'City must contain only letters.';
    if (!letterOnly.test(data.state)) return 'State must contain only letters.';
    if (!pincodeRegex.test(data.pincode)) return 'Pincode must be 6 digits.';
    return null;
  };

  const fetchClerks = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:8080/api/admin/clerks', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setClerks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchManagers = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:8080/api/admin/managers', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setManagers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddUser = async (role) => {
    const errMsg = validateFields(form);
    if (errMsg) return alert(errMsg);

    try {
      const token = localStorage.getItem('token');
      const url = role === 'CLERK'
        ? 'http://localhost:8080/api/admin/clerk'
        : 'http://localhost:8080/api/admin/manager';

      await axios.post(url, form, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setSuccess(`${role} added successfully!`);
      setForm(initialForm);
      role === 'CLERK' ? fetchClerks() : fetchManagers();
    } catch (err) {
      alert(`Failed to add ${role.toLowerCase()}.`);
    }
  };

  const handleDelete = async (id, role) => {
    if (!window.confirm(`Are you sure you want to delete this ${role.toLowerCase()}?`)) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:8080/api/admin/${role.toLowerCase()}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      role === 'CLERK' ? fetchClerks() : fetchManagers();
    } catch (err) {
      alert(`Failed to delete ${role.toLowerCase()}.`);
    }
  };

  const openEditModal = (user, role) => {
    setEditForm(user);
    setEditModal({ show: true, role, data: user });
  };

  const handleEditSubmit = async () => {
    const errMsg = validateFields(editForm);
    if (errMsg) return alert(errMsg);

    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:8080/api/admin/${editModal.role.toLowerCase()}/${editModal.data.id}`, {
        ...editForm, role: editModal.role, password: ''
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEditModal({ ...editModal, show: false });
      editModal.role === 'CLERK' ? fetchClerks() : fetchManagers();
    } catch (err) {
      alert('Failed to update user.');
    }
  };

  useEffect(() => {
    fetchClerks();
    fetchManagers();
    setLoading(false);
  }, []);

  const renderForm = (role) => (
    <Form onSubmit={(e) => { e.preventDefault(); handleAddUser(role); }}>
      {/* same form as before */}
      <Row>
        <Col md={6}><Form.Group className="mb-3"><Form.Label>First Name</Form.Label><Form.Control name="firstName" value={form.firstName} onChange={handleFormChange} required /></Form.Group></Col>
        <Col md={6}><Form.Group className="mb-3"><Form.Label>Last Name</Form.Label><Form.Control name="lastName" value={form.lastName} onChange={handleFormChange} required /></Form.Group></Col>
      </Row>

      <Row>
        <Col md={6}><Form.Group className="mb-3"><Form.Label>Email</Form.Label><Form.Control type="email" name="email" value={form.email} onChange={handleFormChange} required /></Form.Group></Col>
        <Col md={6}><Form.Group className="mb-3"><Form.Label>Password</Form.Label><Form.Control type="password" name="password" value={form.password} onChange={handleFormChange} required /></Form.Group></Col>
      </Row>

      <Row>
        <Col md={6}><Form.Group className="mb-3"><Form.Label>Phone</Form.Label><Form.Control name="phoneno" value={form.phoneno} onChange={handleFormChange} required /></Form.Group></Col>
        <Col md={6}><Form.Group className="mb-3"><Form.Label>Date of Birth</Form.Label><Form.Control type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleFormChange} required /></Form.Group></Col>
      </Row>

      <Form.Group className="mb-3"><Form.Label>Address</Form.Label><Form.Control name="address" value={form.address} onChange={handleFormChange} required /></Form.Group>

      <Row>
        <Col md={4}><Form.Group className="mb-3"><Form.Label>City</Form.Label><Form.Control name="city" value={form.city} onChange={handleFormChange} required /></Form.Group></Col>
        <Col md={4}><Form.Group className="mb-3"><Form.Label>State</Form.Label><Form.Control name="state" value={form.state} onChange={handleFormChange} required /></Form.Group></Col>
        <Col md={4}><Form.Group className="mb-3"><Form.Label>Pincode</Form.Label><Form.Control name="pincode" value={form.pincode} onChange={handleFormChange} required /></Form.Group></Col>
      </Row>

      <Button type="submit" variant="primary">Add {role}</Button>
    </Form>
  );

  const renderTable = (data, role) => {
    const filtered = data.filter((u) =>
      u.firstName.toLowerCase().includes(search.toLowerCase()) ||
      u.lastName.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
      <>
        <InputGroup className="mb-3">
          <Form.Control placeholder="Search by name or email" value={search} onChange={(e) => setSearch(e.target.value)} />
        </InputGroup>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>#</th><th>Name</th><th>Email</th><th>Phone</th><th>Address</th><th>City</th><th>State</th><th>Pincode</th><th>Verified</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user, idx) => (
              <tr key={user.id}>
                <td>{idx + 1}</td>
                <td>{user.firstName} {user.lastName}</td>
                <td>{user.email}</td>
                <td>{user.phoneno}</td>
                <td>{user.address}</td>
                <td>{user.city}</td>
                <td>{user.state}</td>
                <td>{user.pincode}</td>
                <td>{user.verified ? <Badge bg="success">Yes</Badge> : <Badge bg="secondary">No</Badge>}</td>
                <td>
                  <Button size="sm" variant="outline-primary" onClick={() => openEditModal(user, role)}>Edit</Button>{' '}
                  <Button size="sm" variant="danger" onClick={() => handleDelete(user.id, role)}>Delete</Button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan="10" className="text-center text-muted">No {role.toLowerCase()}s found.</td></tr>
            )}
          </tbody>
        </Table>
      </>
    );
  };

  return (
    <AdminLayout>
      <Card className="p-4 shadow-sm">
        <h4 className="mb-4">👥 Admin User Management</h4>
        {success && <Alert variant="success">{success}</Alert>}
        <Tabs defaultActiveKey="addClerk" className="mb-3" fill>
          <Tab eventKey="addClerk" title="Add Clerk">{renderForm('CLERK')}</Tab>
          <Tab eventKey="addManager" title="Add Manager">{renderForm('MANAGER')}</Tab>
          <Tab eventKey="viewClerks" title="View Clerks">{loading ? <Spinner animation="border" /> : renderTable(clerks, 'CLERK')}</Tab>
          <Tab eventKey="viewManagers" title="View Managers">{loading ? <Spinner animation="border" /> : renderTable(managers, 'MANAGER')}</Tab>
        </Tabs>
      </Card>

      {/* Edit Modal */}
      <Modal show={editModal.show} onHide={() => setEditModal({ ...editModal, show: false })} centered>
        <Modal.Header closeButton><Modal.Title>Edit {editModal.role}</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form>
            {Object.entries(editForm).map(([key, value]) => (
              key !== 'id' && (
                <Form.Group className="mb-3" key={key}>
                  <Form.Label>{key.charAt(0).toUpperCase() + key.slice(1)}</Form.Label>
                  <Form.Control
                    type={key === 'dateOfBirth' ? 'date' : 'text'}
                    name={key}
                    value={value}
                    onChange={handleEditChange}
                  />
                </Form.Group>
              )
            ))}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setEditModal({ ...editModal, show: false })}>Cancel</Button>
          <Button variant="primary" onClick={handleEditSubmit}>Save Changes</Button>
        </Modal.Footer>
      </Modal>
    </AdminLayout>
  );
};

export default AdminUserManagement;
