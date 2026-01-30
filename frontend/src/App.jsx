import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import WalletConnect from './components/WalletConnect.jsx';
import BalanceDisplay from './components/BalanceDisplay.jsx';
import TransactionList from './components/TransactionList.jsx';
import CONTRACT_ABI from './contracts/abi.json';
import './App.css';

function App() {
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState(null);
  const [chainId, setChainId] = useState(null);
  const [donations, setDonations] = useState([]);
  const [totalDonated, setTotalDonated] = useState('0');

  const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS;

  const handleAccountChange = (acc) => {
    setAccount(acc);
    if (acc) {
      loadContractData();
    }
  };

  const handleBalanceChange = (bal) => {
    setBalance(bal);
  };

  const handleChainIdChange = (id) => {
    setChainId(id);
  };

  // Load data dari smart contract
  const loadContractData = async () => {
    if (!window.ethereum || !CONTRACT_ADDRESS) return;

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        CONTRACT_ABI,
        provider
      );

      // Get semua donasi
      const allDonations = await contract.getAllDonations();

      const formattedDonations = allDonations.map((d, index) => ({
        id: index,
        hash: `0x${index.toString(16).padStart(64, '0')}`,
        from: d.donor,
        to: CONTRACT_ADDRESS,
        amount: ethers.formatEther(d.amount),
        timestamp: new Date(Number(d.timestamp) * 1000).toISOString(),
        blockNumber: null,
        status: d.isConfirmed ? 'confirmed' : 'pending',
        message: d.message
      }));

      setDonations(formattedDonations.reverse());

      // Get total amount
      const total = await contract.getTotalAmount();
      setTotalDonated(ethers.formatEther(total));
    } catch (error) {
      console.error('Error loading contract data:', error);
    }
  };

  // Load data on mount if contract exists
  useEffect(() => {
    if (CONTRACT_ADDRESS) {
      loadContractData();
    }
  }, [CONTRACT_ADDRESS]);

  // Donate ke smart contract
  const handleDonate = async (amount, message) => {
    if (!window.ethereum || !account || !CONTRACT_ADDRESS) {
      alert('Please connect wallet first');
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        CONTRACT_ABI,
        signer
      );

      const amountWei = ethers.parseEther(amount.toString());

      const tx = await contract.donate(message || 'Thank you!', {
        value: amountWei
      });

      console.log('Transaction submitted:', tx.hash);

      // Wait for transaction
      await tx.wait();

      console.log('Transaction confirmed!');
      alert('Donation successful!');

      // Reload data
      loadContractData();
    } catch (error) {
      console.error('Error donating:', error);
      alert('Error donating: ' + error.message);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>🔗 Web3 dApp UAS</h1>
          <p>Blockchain Donation Tracker</p>
        </div>
        <WalletConnect
          onAccountChange={handleAccountChange}
          onBalanceChange={handleBalanceChange}
          onChainIdChange={handleChainIdChange}
        />
      </header>

      <main className="app-main">
        <BalanceDisplay balance={balance} chainId={chainId} />

        {CONTRACT_ADDRESS && (
          <div className="contract-section">
            <div className="contract-stats">
              <h3>Smart Contract Stats</h3>
              <div className="stat-row">
                <span>Total Donated:</span>
                <span className="amount">{parseFloat(totalDonated).toFixed(4)} ETH</span>
              </div>
              <div className="stat-row">
                <span>Total Donations:</span>
                <span>{donations.length}</span>
              </div>
              <div className="stat-row">
                <span className="label">Contract:</span>
                <span className="value contract-address" title={CONTRACT_ADDRESS}>
                  {CONTRACT_ADDRESS.slice(0, 6)}...{CONTRACT_ADDRESS.slice(-4)}
                </span>
              </div>
            </div>

            {account && chainId === 11155111 && (
              <div className="donate-form">
                <h3>Make a Donation</h3>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const amount = e.target.amount.value;
                  const message = e.target.message.value;
                  handleDonate(amount, message);
                  e.target.reset();
                }}>
                  <input
                    type="number"
                    name="amount"
                    placeholder="Amount in ETH"
                    step="0.0001"
                    min="0.0001"
                    required
                  />
                  <input
                    type="text"
                    name="message"
                    placeholder="Message (optional)"
                    maxLength={100}
                  />
                  <button type="submit">Donate</button>
                </form>
              </div>
            )}

            {account && chainId !== 11155111 && (
              <div className="network-warning-form">
                <p>⚠️ Please switch to Sepolia testnet to make a donation</p>
              </div>
            )}
          </div>
        )}

        <TransactionList account={account} donations={donations} />
      </main>

      <footer className="app-footer">
        <p>Web3 dApp UAS © 2024 | Built with React + Ethers.js</p>
      </footer>
    </div>
  );
}

export default App;
