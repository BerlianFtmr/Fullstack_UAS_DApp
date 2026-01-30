import React from 'react';

const BalanceDisplay = ({ balance, chainId }) => {
  const NETWORKS = {
    1: 'Ethereum',
    5: 'Goerli',
    11155111: 'Sepolia',
  };

  const networkName = NETWORKS[chainId] || 'Unknown';

  return (
    <div className="balance-display">
      <div className="balance-card">
        <div className="balance-row">
          <span className="label">Network:</span>
          <span className="value network">{networkName}</span>
        </div>

        {balance !== null && (
          <div className="balance-row">
            <span className="label">Balance:</span>
            <span className="value amount">{parseFloat(balance).toFixed(4)} ETH</span>
          </div>
        )}

        {balance === null && (
          <div className="balance-row">
            <span className="value empty">Connect wallet to view balance</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default BalanceDisplay;
