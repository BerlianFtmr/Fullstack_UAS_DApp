import React, { useState, useEffect } from 'react';

const TransactionList = ({ account, donations = [] }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const fetchTransactions = async () => {
    setLoading(true);
    setError(null);

    try {
      let url = `${API_URL}/api/transactions`;

      // Filter by connected account if available
      if (account) {
        url += `?from=${account}`;
      }

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch transactions');
      }

      setTransactions(data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [account]);

  // Format functions
  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatHash = (hash) => {
    if (!hash) return '';
    return `${hash.slice(0, 10)}...${hash.slice(-8)}`;
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return date.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Combine API transactions and contract donations
  const allTransactions = [...donations, ...transactions];

  if (loading && donations.length === 0) {
    return <div className="transaction-list loading">Loading transactions...</div>;
  }

  if (error && donations.length === 0) {
    return (
      <div className="transaction-list error">
        <p>Error: {error}</p>
        <button onClick={fetchTransactions} className="retry-btn">Retry</button>
      </div>
    );
  }

  if (allTransactions.length === 0) {
    return <div className="transaction-list empty">No transactions found</div>;
  }

  return (
    <div className="transaction-list">
      <h3>Transactions</h3>
      <div className="transactions-grid">
        {allTransactions.map((tx, index) => (
          <div key={`${tx.id}-${index}`} className="transaction-card">
            <div className="card-header">
              <span className="tx-hash" title={tx.hash}>{formatHash(tx.hash)}</span>
              <span className={`status status-${tx.status}`}>{tx.status}</span>
            </div>

            <div className="card-body">
              <div className="tx-row">
                <span className="label">From:</span>
                <span className="value" title={tx.from}>{formatAddress(tx.from)}</span>
              </div>

              <div className="tx-row">
                <span className="label">To:</span>
                <span className="value" title={tx.to}>{formatAddress(tx.to)}</span>
              </div>

              <div className="tx-row">
                <span className="label">Amount:</span>
                <span className="value amount">{parseFloat(tx.amount).toFixed(4)} ETH</span>
              </div>

              <div className="tx-row">
                <span className="label">Time:</span>
                <span className="value">{formatDate(tx.timestamp)}</span>
              </div>

              {tx.message && (
                <div className="tx-row">
                  <span className="label">Message:</span>
                  <span className="value message">{tx.message}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;
