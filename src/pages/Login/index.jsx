import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useGlobalContext } from '../../context/GlobalProvider'; 
import { getYupSchema } from '../../utils/commonfunctions';
import { formConfig } from '../../components/forms/formConfig';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaUserShield, FaUserTie, FaUser, FaCalculator } from 'react-icons/fa';
import { Row, Col, Card, Button } from 'react-bootstrap';
import './Login.css';

export default function Login() {
  const navigate = useNavigate();
  const [loginError, setLoginError] = useState('');
  const [loading, setLoading] = useState(false); 
  const [showPassword, setShowPassword] = useState(false);
  const { setUserDetails } = useGlobalContext();
  
  useEffect(() => {
    let timer;
    if (loginError) {
      timer = setTimeout(() => {
        setLoginError('');
      }, 5000);
    }
    return () => clearTimeout(timer);
  }, [loginError]);

  const formFields = formConfig.login.fields;
  const schema = getYupSchema(formFields);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
        const fakeAuthToken = "dummyToken123";
        localStorage.setItem("authToken", fakeAuthToken);
        setUserDetails({ id: 1, name: "Amit Patel" }); // From User Image
        navigate("/dashboard");
    } catch (error) {
      setLoginError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const fillDemoAccount = (email) => {
    setValue('email', email);
    setValue('password', 'role123');
  }

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <Card className="rounded shadow-lg border-0 login-container">
        <Row className="g-0">
          {/* Left Side - Login Form */}
          <Col md={7} className="p-5 bg-white">
            
            {loginError && (
              <div className="alert alert-danger p-2 mb-3">
                {loginError}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-4">
                <label className="form-label fw-bold text-secondary mb-1">Email Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-white text-muted border-end-0">
                    <FaEnvelope />
                  </span>
                  <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                      <input
                        {...field}
                        className={`form-control border-start-0 ps-0 ${errors.email ? 'is-invalid' : ''}`}
                        type="email"
                        placeholder="your.email@company.com"
                      />
                    )}
                  />
                  {errors.email && (
                    <div className="invalid-feedback d-block mt-1">
                      {errors.email?.message}
                    </div>
                  )}
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label fw-bold text-secondary mb-1">Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-white text-muted border-end-0">
                    <FaLock />
                  </span>
                  <Controller
                    name="password"
                    control={control}
                    render={({ field }) => (
                      <input
                        {...field}
                        className={`form-control border-start-0 border-end-0 ps-0 ${errors.password ? 'is-invalid' : ''}`}
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                      />
                    )}
                  />
                  <span 
                    className="input-group-text bg-white text-muted border-start-0 cursor-pointer" 
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                  {errors.password && (
                    <div className="invalid-feedback d-block mt-1">
                      {errors.password?.message}
                    </div>
                  )}
                </div>
              </div>

              <Button 
                type="submit" 
                variant="primary" 
                className="w-100 py-2 mb-4 login-btn"
                disabled={loading}
              >
                {loading && <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>}
                Login
              </Button>

              <div className="mt-4 pt-3 border-top">
                <p className="text-center text-muted fw-bold mb-3 login-demo-title">Demo Accounts (For Testing)</p>
                <div className="d-flex justify-content-between gap-2 mb-3">
                  <Button variant="outline-primary" size="sm" className="d-flex align-items-center justify-content-center flex-grow-1 demo-btn-admin" onClick={() => fillDemoAccount('admin@company.com')}>
                    <FaUserShield className="me-2" /> Admin
                  </Button>
                  <Button variant="outline-info" size="sm" className="d-flex align-items-center justify-content-center flex-grow-1 demo-btn-manager" onClick={() => fillDemoAccount('manager@company.com')}>
                    <FaUserTie className="me-2" /> Manager
                  </Button>
                  <Button variant="outline-success" size="sm" className="d-flex align-items-center justify-content-center flex-grow-1 demo-btn-employee" onClick={() => fillDemoAccount('employee@company.com')}>
                    <FaUser className="me-2" /> Employee
                  </Button>
                </div>
                <div className="text-center text-muted login-demo-text">
                  <p className="mb-0"><strong>All passwords:</strong> role123</p>
                  <p className="mb-0">Example: admin@company.com / admin123</p>
                </div>
              </div>

            </form>
          </Col>

          {/* Right Side - Branding */}
          <Col md={5} className="d-none d-md-flex flex-column align-items-center justify-content-center text-white p-5 login-branding">
            <div className="text-center">
              <div className="bg-white text-primary rounded-3 d-inline-flex p-3 mb-3">
                <FaCalculator size={40} />
              </div>
              <h2 className="fw-bold mb-1">Asset Pro</h2>
              <h5 className="fw-light mb-4">Management System</h5>
              <p className="mt-5 text-white-50">Welcome back! Please login to your account.</p>
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
}
