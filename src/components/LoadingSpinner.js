import { Spinner } from 'react-bootstrap';

const LoadingSpinner = () => (
  <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
    <div className="text-center">
      <Spinner animation="border" variant="primary" role="status" className="mb-3" style={{ width: '3rem', height: '3rem' }} />
      <p className="fs-5 fw-semibold text-muted">Loading...</p>
    </div>
  </div>
);

export default LoadingSpinner;
