// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/access/Ownable.sol";

contract IssuerRegistry is Ownable {
    struct Issuer {
        string name;
        bool verified;
        uint256 trustScore;
    }

    mapping(address => Issuer) public issuers;
    address[] public verifiedIssuers;

    event IssuerApproved(address indexed issuer, string name, uint256 trustScore);
    event IssuerRemoved(address indexed issuer);
    event TrustScoreUpdated(address indexed issuer, uint256 newScore);

    constructor() Ownable(msg.sender) {}

    function approveIssuer(
        address wallet,
        string calldata name,
        uint256 trustScore
    ) public onlyOwner {
        require(wallet != address(0), "Invalid wallet address");
        require(!issuers[wallet].verified, "Already verified");

        issuers[wallet] = Issuer(name, true, trustScore);
        verifiedIssuers.push(wallet);

        emit IssuerApproved(wallet, name, trustScore);
    }

    function removeIssuer(address wallet) public onlyOwner {
        require(issuers[wallet].verified, "Not a verified issuer");
        issuers[wallet].verified = false;
        emit IssuerRemoved(wallet);
    }

    function updateTrustScore(address wallet, uint256 newScore) public onlyOwner {
        require(issuers[wallet].verified, "Not a verified issuer");
        issuers[wallet].trustScore = newScore;
        emit TrustScoreUpdated(wallet, newScore);
    }

    function isVerified(address wallet) public view returns (bool) {
        return issuers[wallet].verified;
    }

    function getIssuer(address wallet) public view returns (Issuer memory) {
        return issuers[wallet];
    }

    function getVerifiedIssuers() public view returns (address[] memory) {
        return verifiedIssuers;
    }
}
