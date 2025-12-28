// import React, { useEffect, useState } from 'react';
// import { Container, Alert, Button, Card, Row, Col, Spinner } from 'react-bootstrap';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import CustomerLayout from '../../layouts/CustomerLayout';

// const CustomerDashboard = () => {
//   const [kycStatus, setKycStatus] = useState(null); // null, "PENDING", "APPROVED", etc.
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const fetchKycStatus = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       const response = await axios.get('http://localhost:8080/api/customer/self', {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       setKycStatus(response.data.status); // assuming backend returns: { status: "PENDING", ... }
//     } catch (err) {
//       if (err.response && err.response.status === 404) {
//         // No KYC found
//         setKycStatus(null);
//       } else {
//         setError('Failed to fetch KYC status');
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchKycStatus();
//   }, []);

//   const handleApplyKYC = () => {
//     navigate('/customer/apply-kyc'); // make sure this route exists
//   };

//   if (loading) {
//     return (
//       <CustomerLayout>
//         <Container className="py-5 text-center">
//           <Spinner animation="border" />
//         </Container>
//       </CustomerLayout>
//     );
//   }

//   return (
//     <CustomerLayout>
//       <Container className="py-4">
//         <h2 className="mb-4 text-center">Welcome to Your Dashboard</h2>

//         {/* KYC Alert Section */}
//         {kycStatus === null && (
//           <Alert variant="warning" className="text-center fw-bold fs-5">
//             🚨 Your KYC is Pending! Please apply to activate full banking services.
//             <div className="mt-3">
//               <Button variant="primary" onClick={handleApplyKYC}>
//                 Apply for KYC
//               </Button>
//             </div>
//           </Alert>
//         )}

//         {kycStatus === 'PENDING' && (
//           <Alert variant="info" className="text-center fw-bold fs-5">
//             🕒 Your KYC is under review. Please wait for approval.
//           </Alert>
//         )}

//         {kycStatus === 'APPROVED' && (
//           <Alert variant="success" className="text-center fw-bold fs-5">
//             ✅ Your KYC is approved. You have full access to banking services.
//           </Alert>
//         )}

//         {error && (
//           <Alert variant="danger" className="text-center fw-bold fs-5">
//             ❌ {error}
//           </Alert>
//         )}

//         {/* Dashboard Cards */}
//         <Row>
//           <Col md={6}>
//             <Card className="mb-4 shadow-sm">
//               <Card.Body>
//                 <Card.Title>👤 Profile</Card.Title>
//                 <Card.Text>
//                   View your KYC status and basic profile information.
//                 </Card.Text>
//               </Card.Body>
//             </Card>
//           </Col>

//           <Col md={6}>
//             <Card className="mb-4 shadow-sm">
//               <Card.Body>
//                 <Card.Title>🏦 Account Info</Card.Title>
//                 <Card.Text>
//                   Check your account number, IFSC code, and available balance.
//                 </Card.Text>
//               </Card.Body>
//             </Card>
//           </Col>
//         </Row>

//         <Row>
//           <Col md={4}>
//             <Card className="mb-4 shadow-sm">
//               <Card.Body>
//                 <Card.Title>💸 Deposit</Card.Title>
//                 <Card.Text>Deposit money into your account safely and easily.</Card.Text>
//               </Card.Body>
//             </Card>
//           </Col>

//           <Col md={4}>
//             <Card className="mb-4 shadow-sm">
//               <Card.Body>
//                 <Card.Title>🏧 Withdraw</Card.Title>
//                 <Card.Text>Withdraw funds securely from your account.</Card.Text>
//               </Card.Body>
//             </Card>
//           </Col>

//           <Col md={4}>
//             <Card className="mb-4 shadow-sm">
//               <Card.Body>
//                 <Card.Title>🔁 Transfer</Card.Title>
//                 <Card.Text>Transfer money to another customer via email ID.</Card.Text>
//               </Card.Body>
//             </Card>
//           </Col>
//         </Row>
//       </Container>
//     </CustomerLayout>
//   );
// };

// export default CustomerDashboard;




import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Alert, Button, Card, Col, Container, Row, Spinner } from 'react-bootstrap';
import CustomerLayout from '../../layouts/CustomerLayout';
import { useNavigate } from 'react-router-dom';

const CustomerDashboard = () => {
  const [kyc, setKyc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const navigate = useNavigate();

  const token = localStorage.getItem('token'); // ⛔️ Make sure token is stored after login

  useEffect(() => {
    const fetchKycStatus = async () => {
      try {
        const res = await axios.get('http://localhost:8080/api/customer/self', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setKyc(res.data);
      } catch (err) {
        if (err.response && err.response.status === 404) {
          setKyc(null); // No KYC found yet
        } else {
          console.error(err);
          setError(true);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchKycStatus();
  }, [token]);

  const handleApplyKYC = () => {
   navigate('/customer/apply-kyc'); // route to KYC application form
  };

  return (
    <CustomerLayout>
      <Container className="py-4">
        <h2 className="mb-4 text-center">Welcome to Your Dashboard</h2>

        {loading ? (
          <div className="text-center">
            <Spinner animation="border" />
          </div>
        ) : error ? (
          <Alert variant="danger">Something went wrong while loading your KYC status.</Alert>
        ) : (
          <>
            {!kyc ? (
              <Alert variant="warning" className="text-center fw-bold fs-5">
                🚨 You have not applied for KYC yet!
                <div className="mt-3">
                  <Button variant="primary" onClick={handleApplyKYC}>
                    Apply for KYC
                  </Button>
                </div>
              </Alert>
            ) : kyc.status === 'PENDING' || kyc.status === 'CLERK_VERIFIED' ? (
              <Alert variant="warning" className="text-center fw-bold fs-5">
                ⏳ Your KYC is under review. Please wait for approval.
              </Alert>
            ) : kyc.status === 'APPROVED' ? (
              <Alert variant="success" className="text-center fw-bold fs-5">
                ✅ Your KYC is approved! Your account is fully active.
              </Alert>
            ) : kyc.status === 'REJECTED' ? (
              <Alert variant="danger" className="text-center fw-bold fs-5">
                ❌ Your KYC was rejected. Reason: {kyc.remarks || 'Not specified'}.
                <div className="mt-3">
                  <Button variant="primary" onClick={handleApplyKYC}>
                    Reapply KYC
                  </Button>
                </div>
              </Alert>
            ) : null}
          </>
        )}

        <Row className="mt-4">
          <Col md={6}>
            <Card className="mb-4 shadow-sm">
              <Card.Body>
                <Card.Title>👤 Profile</Card.Title>
                <Card.Text>
                  View your KYC status and basic profile information.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="mb-4 shadow-sm">
              <Card.Body>
                <Card.Title>🏦 Account Info</Card.Title>
                <Card.Text>
                  Check your account number, IFSC code, and available balance.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row>
          <Col md={4}>
            <Card className="mb-4 shadow-sm">
              <Card.Body>
                <Card.Title>💸 Deposit</Card.Title>
                <Card.Text>
                  Deposit money into your account safely and easily.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="mb-4 shadow-sm">
              <Card.Body>
                <Card.Title>🏧 Withdraw</Card.Title>
                <Card.Text>
                  Withdraw funds securely from your account.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="mb-4 shadow-sm">
              <Card.Body>
                <Card.Title>🔁 Transfer</Card.Title>
                <Card.Text>
                  Transfer money to another customer via email ID.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </CustomerLayout>
  );
};

export default CustomerDashboard;
