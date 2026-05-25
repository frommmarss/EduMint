// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

/// @title EduMint - Proof of Knowledge Certificate
/// @notice Allows verified learners to mint an immutable on-chain achievement certificate
/// @dev Gas-optimized with custom errors and unchecked increments. Extensible for ERC-721 upgrade.
contract EduMint {
    // ──────────────────────────────────────────────
    //  Events
    // ──────────────────────────────────────────────

    /// @notice Emitted when a learner mints their certificate
    event CertificateMinted(address indexed learner, uint256 timestamp);

    // ──────────────────────────────────────────────
    //  Storage
    // ──────────────────────────────────────────────

    /// @notice Tracks whether an address has been certified
    mapping(address => bool) public verifiedLearners;

    /// @notice Records the timestamp of each certification
    mapping(address => uint256) public mintTimestamp;

    /// @notice Total number of certificates minted
    uint256 public totalCertificates;

    // ──────────────────────────────────────────────
    //  Errors
    // ──────────────────────────────────────────────

    /// @notice Thrown when a learner attempts to mint a second certificate
    error AlreadyCertified();

    // ──────────────────────────────────────────────
    //  External Functions
    // ──────────────────────────────────────────────

    /// @notice Mint a Proof of Knowledge certificate for the caller
    /// @dev Each address can only mint once. Uses unchecked increment for gas savings.
    function mintCertificate() external {
        if (verifiedLearners[msg.sender]) revert AlreadyCertified();

        verifiedLearners[msg.sender] = true;
        mintTimestamp[msg.sender] = block.timestamp;

        unchecked {
            totalCertificates++;
        }

        emit CertificateMinted(msg.sender, block.timestamp);
    }

    /// @notice Check if an address has been certified
    /// @param _learner The address to check
    /// @return True if the address holds a certificate
    function isVerified(address _learner) external view returns (bool) {
        return verifiedLearners[_learner];
    }
}
