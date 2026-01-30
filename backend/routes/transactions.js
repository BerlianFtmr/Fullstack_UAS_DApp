const express = require('express');
const router = express.Router();

// Dummy transaction data
const transactions = [
  {
    id: 1,
    hash: '0x1a2b3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890',
    from: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb12',
    to: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
    amount: '0.5',
    timestamp: '2024-01-15T10:30:00Z',
    blockNumber: 1234567,
    status: 'confirmed',
    message: 'Donation for project A'
  },
  {
    id: 2,
    hash: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
    from: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
    to: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb12',
    amount: '1.2',
    timestamp: '2024-01-15T11:45:00Z',
    blockNumber: 1234578,
    status: 'confirmed',
    message: 'Payment for services'
  },
  {
    id: 3,
    hash: '0x567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef12',
    from: '0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed',
    to: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb12',
    amount: '0.05',
    timestamp: '2024-01-15T14:20:00Z',
    blockNumber: 1234590,
    status: 'pending',
    message: 'Micro donation'
  },
  {
    id: 4,
    hash: '0xfedcba0987654321fedcba0987654321fedcba0987654321fedcba0987654321',
    from: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb12',
    to: '0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed',
    amount: '2.0',
    timestamp: '2024-01-15T16:00:00Z',
    blockNumber: 1234605,
    status: 'confirmed',
    message: 'Project funding'
  },
  {
    id: 5,
    hash: '0x9876543210fedcba9876543210fedcba9876543210fedcba9876543210fedcba',
    from: '0x3f5CE5FBFe3E9af3971dD833D26bA9b5C936f0bE12',
    to: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb12',
    amount: '0.75',
    timestamp: '2024-01-15T18:30:00Z',
    blockNumber: 1234620,
    status: 'confirmed',
    message: 'Community contribution'
  }
];

// @desc    Get all transactions
// @route   GET /api/transactions
// @access  Public
router.get('/', async (req, res) => {
  try {
    // Query parameters untuk filter
    const { status, from, to, limit } = req.query;

    let filtered = [...transactions];

    // Filter by status
    if (status) {
      filtered = filtered.filter(tx => tx.status === status);
    }

    // Filter by from address
    if (from) {
      filtered = filtered.filter(tx =>
        tx.from.toLowerCase() === from.toLowerCase()
      );
    }

    // Filter by to address
    if (to) {
      filtered = filtered.filter(tx =>
        tx.to.toLowerCase() === to.toLowerCase()
      );
    }

    // Limit results
    if (limit) {
      filtered = filtered.slice(0, parseInt(limit));
    }

    // Sort by timestamp (newest first)
    filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    res.status(200).json({
      success: true,
      count: filtered.length,
      data: filtered
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @desc    Get transaction statistics
// @route   GET /api/transactions/stats/summary
// @access  Public
router.get('/stats/summary', async (req, res) => {
  try {
    const totalTransactions = transactions.length;
    const confirmedTransactions = transactions.filter(tx => tx.status === 'confirmed').length;
    const pendingTransactions = transactions.filter(tx => tx.status === 'pending').length;

    // Total amount in ETH
    const totalAmount = transactions
      .filter(tx => tx.status === 'confirmed')
      .reduce((sum, tx) => sum + parseFloat(tx.amount), 0);

    // Average transaction amount
    const avgAmount = confirmedTransactions > 0
      ? totalAmount / confirmedTransactions
      : 0;

    res.status(200).json({
      success: true,
      data: {
        totalTransactions,
        confirmedTransactions,
        pendingTransactions,
        totalAmount: totalAmount.toFixed(4),
        averageAmount: avgAmount.toFixed(4)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @desc    Get transaction by hash
// @route   GET /api/transactions/hash/:hash
// @access  Public
router.get('/hash/:hash', async (req, res) => {
  try {
    const transaction = transactions.find(
      tx => tx.hash.toLowerCase() === req.params.hash.toLowerCase()
    );

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: `Transaction with hash ${req.params.hash} not found`
      });
    }

    res.status(200).json({
      success: true,
      data: transaction
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @desc    Get single transaction
// @route   GET /api/transactions/:id
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const transaction = transactions.find(
      tx => tx.id === parseInt(req.params.id)
    );

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: `Transaction with id ${req.params.id} not found`
      });
    }

    res.status(200).json({
      success: true,
      data: transaction
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @desc    Create new transaction (dummy)
// @route   POST /api/transactions
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { from, to, amount, message } = req.body;

    // Validasi input
    if (!from || !to || !amount) {
      return res.status(400).json({
        success: false,
        message: 'Please provide from, to, and amount fields'
      });
    }

    // Validasi address format (basic)
    const addressRegex = /^0x[a-fA-F0-9]{40}$/;
    if (!addressRegex.test(from) || !addressRegex.test(to)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Ethereum address format'
      });
    }

    // Buat transaction baru
    const newTransaction = {
      id: transactions.length + 1,
      hash: `0x${Math.random().toString(16).substr(2, 64)}`,
      from,
      to,
      amount: amount.toString(),
      timestamp: new Date().toISOString(),
      blockNumber: null,
      status: 'pending',
      message: message || ''
    };

    transactions.unshift(newTransaction);

    res.status(201).json({
      success: true,
      message: 'Transaction created successfully',
      data: newTransaction
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
