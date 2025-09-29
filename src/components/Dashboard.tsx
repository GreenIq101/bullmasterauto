import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getAccountBalance, getTotalBalance } from '../services/binance';
import type { Asset } from '../services/binance';

const Dashboard = () => {
  const { user } = useAuth();
  const [balances, setBalances] = useState<Asset[]>([]);
  const [totalBalance, setTotalBalance] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [balanceData, total] = await Promise.all([
          getAccountBalance(),
          getTotalBalance()
        ]);
        setBalances(balanceData);
        setTotalBalance(total);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getCryptoIcon = (symbol: string) => {
    const icons: { [key: string]: string } = {
      'BTC': 'fab fa-bitcoin',
      'ETH': 'fab fa-ethereum',
      'BNB': 'fas fa-coins',
      'USDT': 'fas fa-dollar-sign',
      'USDC': 'fas fa-dollar-sign',
      'BUSD': 'fas fa-dollar-sign',
      'ADA': 'fas fa-coins',
      'SOL': 'fas fa-coins',
      'DOT': 'fas fa-coins',
      'DOGE': 'fab fa-bitcoin',
      'SHIB': 'fas fa-paw',
      'MATIC': 'fas fa-hexagon-nodes',
      'AVAX': 'fas fa-snowflake',
      'LINK': 'fas fa-link',
      'UNI': 'fas fa-university',
      'ALGO': 'fas fa-robot',
      'VET': 'fas fa-bolt',
      'ICP': 'fas fa-cube',
      'FIL': 'fas fa-hdd',
      'TRX': 'fas fa-circle',
      'ETC': 'fab fa-ethereum',
      'XLM': 'fas fa-star',
      'THETA': 'fas fa-video',
      'HBAR': 'fas fa-wave-square',
      'NEAR': 'fas fa-mountain',
      'FLOW': 'fas fa-water',
      'MANA': 'fas fa-cube',
      'SAND': 'fas fa-cube',
      'AXS': 'fas fa-gamepad',
      'CHZ': 'fas fa-futbol',
      'ENJ': 'fas fa-diamond',
      'BAT': 'fas fa-battery-half',
      'ZRX': 'fas fa-exchange-alt',
      'OMG': 'fas fa-exclamation-triangle',
      'REP': 'fas fa-chart-line',
      'GNT': 'fas fa-robot',
      'STORJ': 'fas fa-hdd',
      'ANT': 'fas fa-network-wired',
      'MKR': 'fas fa-coins',
      'DAI': 'fas fa-dollar-sign',
      'SAI': 'fas fa-dollar-sign',
      'KNC': 'fas fa-exchange-alt',
      'ZIL': 'fas fa-circle',
      'ONT': 'fas fa-network-wired',
      'QTUM': 'fas fa-coins',
      'BTG': 'fab fa-bitcoin',
      'ZEC': 'fas fa-shield-alt',
      'DASH': 'fas fa-bolt',
      'XMR': 'fas fa-mask',
      'LSK': 'fas fa-cube',
      'WAVES': 'fas fa-wave-square',
      'STRAT': 'fas fa-layer-group',
      'ARK': 'fas fa-rocket',
      'XEM': 'fas fa-gem',
      'BTX': 'fab fa-bitcoin',
      'PIVX': 'fas fa-shield-alt',
      'XVG': 'fas fa-coins',
      'SC': 'fas fa-coins',
      'GRS': 'fab fa-bitcoin',
      'MONA': 'fas fa-coins',
      'VTC': 'fas fa-coins',
      'VIA': 'fas fa-coins',
      'GAME': 'fas fa-gamepad'
    };
    return icons[symbol] || 'fas fa-coins';
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{minHeight: '60vh'}}>
        <div className="text-center">
          <div className="spinner-border text-crypto-green mb-3" role="status" style={{width: '3rem', height: '3rem'}}>
            <span className="visually-hidden">Loading dashboard...</span>
          </div>
          <p className="text-secondary">Loading your crypto portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid px-4 py-4" style={{maxWidth: '1400px', margin: '0 auto'}}>
      <div className="row g-4">
        {/* User Profile Card - Desktop Sidebar */}
        <div className="col-xl-3 col-lg-4 d-none d-lg-block">
          <div className="crypto-card h-100 p-4 sticky-top" style={{top: '20px'}}>
            <div className="text-center mb-4">
              <img src={user?.photoURL || ''} alt="Profile" className="rounded-circle border border-crypto-green mb-3" style={{width: '80px', height: '80px'}} />
              <h5 className="text-white mb-1">{user?.displayName}</h5>
              <p className="text-secondary small mb-3">{user?.email}</p>
              <div className="d-flex justify-content-center gap-2 flex-wrap">
                <span className="badge bg-success">Verified</span>
                <span className="badge text-bg-primary">Premium</span>
              </div>
            </div>
            <hr className="border-secondary" />
            <div className="text-center">
              <small className="text-secondary">Member since</small>
              <p className="text-white mb-0">2024</p>
            </div>
          </div>
        </div>

        {/* Main Dashboard Content */}
        <div className="col-xl-9 col-lg-8">
          {/* Balance Overview */}
          <div className="balance-highlight mb-4">
            <div className="row align-items-center">
              <div className="col-lg-8 col-md-7">
                <h2 className="h4 mb-2">Total Portfolio Value</h2>
                <h1 className="display-4 fw-bold mb-0">${totalBalance.toFixed(2)}</h1>
                <div className="d-flex align-items-center mt-2">
                  <span className="badge bg-success me-2">+2.5%</span>
                  <small className="text-white-50">24h change</small>
                </div>
              </div>
              <div className="col-lg-4 col-md-5 text-center">
                <i className="fab fa-bitcoin" style={{fontSize: '5rem', opacity: 0.7}}></i>
              </div>
            </div>
          </div>

          {/* Mobile Profile Card - Show only on mobile/tablet */}
          <div className="d-lg-none mb-4">
            <div className="crypto-card p-3">
              <div className="row align-items-center">
                <div className="col-auto">
                  <img src={user?.photoURL || ''} alt="Profile" className="rounded-circle border border-crypto-green" style={{width: '60px', height: '60px'}} />
                </div>
                <div className="col">
                  <h6 className="text-white mb-1">{user?.displayName}</h6>
                  <p className="text-secondary small mb-2">{user?.email}</p>
                  <div className="d-flex gap-2">
                    <span className="badge bg-success">Verified</span>
                    <span className="badge text-bg-primary">Premium</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Assets Grid */}
          <div className="row g-3">
            <div className="col-12">
              <h3 className="text-white mb-3">
                <i className="fas fa-wallet me-2 text-crypto-green"></i>
                Your Assets
              </h3>
            </div>
            {balances.map((asset) => {
              const freeAmount = parseFloat(asset.free);
              const lockedAmount = parseFloat(asset.locked);
              const totalAmount = freeAmount + lockedAmount;
              const hasLocked = lockedAmount > 0;

              return (
                <div key={asset.asset} className="col-xl-3 col-lg-4 col-md-6 col-sm-12">
                  <div className={`crypto-card p-3 h-100 ${hasLocked ? 'asset-card-negative' : 'asset-card-positive'}`}>
                    <div className="d-flex align-items-center mb-3">
                      <i className={`${getCryptoIcon(asset.asset)} me-2 text-crypto-green`} style={{fontSize: '1.5rem'}}></i>
                      <h6 className="text-white mb-0 fw-bold">{asset.asset}</h6>
                    </div>

                    <div className="mb-2">
                      <small className="text-secondary">Total Balance</small>
                      <p className="text-white fw-bold mb-1">{totalAmount.toFixed(6)}</p>
                    </div>

                    <div className="row g-2">
                      <div className="col-6">
                        <small className="text-secondary d-block">Available</small>
                        <span className="text-crypto-green fw-semibold">{freeAmount.toFixed(6)}</span>
                      </div>
                      {hasLocked && (
                        <div className="col-6">
                          <small className="text-secondary d-block">Locked</small>
                          <span className="text-crypto-red fw-semibold">{lockedAmount.toFixed(6)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {balances.length === 0 && (
            <div className="text-center py-5">
              <i className="fas fa-inbox text-secondary" style={{fontSize: '3rem'}}></i>
              <h4 className="text-secondary mt-3">No Assets Found</h4>
              <p className="text-secondary">Your portfolio will appear here once you have crypto assets.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;