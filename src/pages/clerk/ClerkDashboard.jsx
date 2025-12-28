import React from 'react';
import ClerkLayout from '../../layouts/ClerkLayout';
import { Card, Container } from 'react-bootstrap';

const ClerkDashboard = () => {
  return (
    <ClerkLayout>
      <Container fluid>
        <h3 className="mb-4">Welcome, Clerk 👋</h3>
        
        <Card>
          <Card.Body>
            <Card.Title>KYC Processing Overview</Card.Title>
            <Card.Text>
              From here, you can:
              <ul>
                <li>Review and process pending KYC applications</li>
                <li>Initiate live video verification for identity confirmation</li>
              </ul>
            </Card.Text>
          </Card.Body>
        </Card>
      </Container>
    </ClerkLayout>
  );
};

export default ClerkDashboard;
