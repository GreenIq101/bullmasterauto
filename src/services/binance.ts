import CryptoJS from 'crypto-js';

const API_KEY = 'atoRv4ya8p2yvLxyv4zHO8mI44VppLcVoPmMkMtPZDF69qO1ihydIlNEnL2WQKwO'; // TODO: Replace with your API key
const API_SECRET = 'JewCAwwu7lZCrnLxeQ4N8MdLJDZXxPv0qdY956Urw0z84Hqbil2g1UcIIFdIk65H'; // TODO: Replace with your secret
const BASE_URL = 'https://api.binance.com';

export interface Asset {
  asset: string;
  free: string;
  locked: string;
}

const signRequest = (queryString: string): string => {
  return CryptoJS.HmacSHA256(queryString, API_SECRET).toString();
};

const makeRequest = async (endpoint: string, params: Record<string, string> = {}): Promise<any> => {
  const timestamp = Date.now();
  const queryString = new URLSearchParams({ ...params, timestamp: timestamp.toString() }).toString();
  const signature = signRequest(queryString);
  const url = `${BASE_URL}${endpoint}?${queryString}&signature=${signature}`;

  const response = await fetch(url, {
    headers: {
      'X-MBX-APIKEY': API_KEY,
    },
  });

  if (!response.ok) {
    throw new Error(`Binance API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
};

export const getAccountBalance = async (): Promise<Asset[]> => {
  try {
    const data = await makeRequest('/api/v3/account');
    return data.balances.filter((balance: Asset) => parseFloat(balance.free) > 0 || parseFloat(balance.locked) > 0);
  } catch (error) {
    console.error('Error fetching balance:', error);
    throw error;
  }
};

export const getTotalBalance = async (): Promise<number> => {
  try {
    const balances = await getAccountBalance();
    // For simplicity, assume USDT equivalent, but in reality, need prices
    // This is a placeholder
    return balances.reduce((total, asset) => total + parseFloat(asset.free), 0);
  } catch (error) {
    console.error('Error fetching total balance:', error);
    throw error;
  }
};