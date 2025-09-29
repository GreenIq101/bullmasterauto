import { useAuth } from './contexts/AuthContext';
import Dashboard from './components/Dashboard';
import logo from './assets/Logo.png';

function App() {
  const { user, login, logout, loading } = useAuth();

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 crypto-bg">
        <div className="spinner-border text-crypto-green" role="status" style={{width: '3rem', height: '3rem'}}>
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 crypto-bg">
        <div className="crypto-card p-5 text-center" style={{maxWidth: '500px', width: '100%'}}>
          <div className="card-body">
            <div className="mb-4">
              <i className="fab fa-bitcoin text-crypto-green" style={{fontSize: '4rem'}}></i>
            </div>
            <h1 className="card-title h2 mb-4">Binance Crypto Dashboard</h1>
            <p className="card-text mb-4 text-secondary">Track your portfolio, monitor balances, and manage your crypto assets securely</p>
            <button
              onClick={login}
              className="btn btn-crypto btn-lg px-5 py-3 w-100"
            >
              <i className="fab fa-google me-2"></i>Connect with Google
            </button>
            <div className="mt-3">
              <small className="text-secondary">Secure authentication powered by Firebase</small>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 crypto-bg">
      <nav className="navbar navbar-expand-lg navbar-crypto">
        <div className="container-fluid">
          <a className="navbar-brand fw-bold text-white d-flex align-items-center" href="#">
            <img src={logo} alt="Logo" className="me-2" style={{height: '40px', width: 'auto'}} />
            <span className="d-none d-sm-inline">Binance Dashboard</span>
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <a className="nav-link text-white" href="#portfolio">Portfolio</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white" href="#assets">Assets</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white" href="#trading">Trading</a>
              </li>
            </ul>
            <div className="d-flex align-items-center">
              <img src={user.photoURL || ''} alt="Profile" className="rounded-circle me-3 border border-crypto-green" style={{width: '40px', height: '40px'}} />
              <div className="d-none d-md-block">
                <span className="text-white fw-semibold me-3">{user.displayName}</span>
              </div>
              <button
                onClick={logout}
                className="btn btn-outline-crypto-green text-crypto-green border-crypto-green"
              >
                <i className="fas fa-sign-out-alt me-1"></i>
                <span className="d-none d-md-inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main>
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
