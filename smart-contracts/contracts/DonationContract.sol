// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title DonationContract
 * @dev Contract untuk melacak donasi
 */
contract DonationContract {
    struct Donation {
        address donor;
        uint256 amount;
        uint256 timestamp;
        string message;
        bool isConfirmed;
    }

    Donation[] public donations;
    uint256 public totalAmount;
    uint256 public donationCount;

    event DonationAdded(
        uint256 indexed donationId,
        address indexed donor,
        uint256 amount,
        uint256 timestamp,
        string message
    );

    /**
     * @dev Tambahkan donasi baru dengan payment ETH
     * @param _message Pesan dari donatur
     */
    function donate(string memory _message) public payable {
        require(msg.value > 0, "Amount must be greater than 0");

        donations.push(Donation({
            donor: msg.sender,
            amount: msg.value,
            timestamp: block.timestamp,
            message: _message,
            isConfirmed: true
        }));

        totalAmount += msg.value;
        donationCount++;

        emit DonationAdded(
            donationCount - 1,
            msg.sender,
            msg.value,
            block.timestamp,
            _message
        );
    }

    /**
     * @dev Dapatkan jumlah donasi
     */
    function getDonationCount() public view returns (uint256) {
        return donationCount;
    }

    /**
     * @dev Dapatkan donasi berdasarkan index
     * @param _index Index donasi
     */
    function getDonation(uint256 _index) public view returns (
        address donor,
        uint256 amount,
        uint256 timestamp,
        string memory message,
        bool isConfirmed
    ) {
        require(_index < donationCount, "Index out of bounds");
        Donation memory donation = donations[_index];
        return (donation.donor, donation.amount, donation.timestamp, donation.message, donation.isConfirmed);
    }

    /**
     * @dev Dapatkan semua donasi
     */
    function getAllDonations() public view returns (Donation[] memory) {
        return donations;
    }

    /**
     * @dev Dapatkan total ETH yang terkumpul
     */
    function getTotalAmount() public view returns (uint256) {
        return totalAmount;
    }

    /**
     * @dev Menerima ETH tanpa memanggil function
     */
    receive() external payable {
        totalAmount += msg.value;
    }

    /**
     * @dev Fallback function
     */
    fallback() external payable {}
}
