// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/access/Ownable.sol";

contract VeriChainRegistry is Ownable {
    // ===== Issuer Registry =====
    struct Issuer {
        string name;
        bool verified;
        uint256 trustScore;
    }
    mapping(address => Issuer) public issuers;
    address[] public verifiedIssuers;
    event IssuerApproved(address indexed issuer, string name, uint256 trustScore);
    event IssuerRemoved(address indexed issuer);

    // ===== Identity Registry =====
    struct Identity {
        string vcnId;
        address wallet;
        bool active;
    }
    mapping(address => Identity) public identities;
    mapping(string => address) public vcnToAddress;
    event IdentityCreated(address indexed wallet, string vcnId);
    event IdentityDeactivated(address indexed wallet);

    // ===== Credential Registry =====
    struct Credential {
        string credentialHash;
        string metadataCID;
        address owner;
        address issuer;
        bool revoked;
        uint256 timestamp;
    }
    mapping(string => Credential) public credentials;
    string[] public credentialIds;
    mapping(address => string[]) private ownerCredentials;
    mapping(address => string[]) private issuerCredentials;
    event CredentialIssued(string indexed id, string credentialHash, address indexed owner, address indexed issuer, uint256 timestamp);
    event CredentialRevoked(string indexed id, address indexed revokedBy);

    constructor() Ownable(msg.sender) {}

    // ===== Issuer Functions =====
    function approveIssuer(address wallet, string calldata name, uint256 trustScore) public onlyOwner {
        require(wallet != address(0), "Invalid wallet");
        require(!issuers[wallet].verified, "Already verified");
        issuers[wallet] = Issuer(name, true, trustScore);
        verifiedIssuers.push(wallet);
        emit IssuerApproved(wallet, name, trustScore);
    }

    function removeIssuer(address wallet) public onlyOwner {
        require(issuers[wallet].verified, "Not verified");
        issuers[wallet].verified = false;
        emit IssuerRemoved(wallet);
    }

    function isIssuerVerified(address wallet) public view returns (bool) {
        return issuers[wallet].verified;
    }

    function getIssuer(address wallet) public view returns (Issuer memory) {
        return issuers[wallet];
    }

    function getVerifiedIssuers() public view returns (address[] memory) {
        return verifiedIssuers;
    }

    // ===== Identity Functions =====
    function createIdentity(string calldata vcnId) public {
        require(bytes(vcnId).length > 0, "VCN ID empty");
        require(!identities[msg.sender].active, "Already exists");
        require(vcnToAddress[vcnId] == address(0), "VCN ID taken");
        identities[msg.sender] = Identity(vcnId, msg.sender, true);
        vcnToAddress[vcnId] = msg.sender;
        emit IdentityCreated(msg.sender, vcnId);
    }

    function deactivateIdentity() public {
        require(identities[msg.sender].active, "No active identity");
        string memory vcnId = identities[msg.sender].vcnId;
        identities[msg.sender].active = false;
        vcnToAddress[vcnId] = address(0);
        emit IdentityDeactivated(msg.sender);
    }

    function getIdentity(address wallet) public view returns (Identity memory) {
        return identities[wallet];
    }

    function getWalletByVcnId(string calldata vcnId) public view returns (address) {
        return vcnToAddress[vcnId];
    }

    function isIdentityActive(address wallet) public view returns (bool) {
        return identities[wallet].active;
    }

    // ===== Credential Functions =====
    function issueCredential(string memory id, string memory credentialHash, string memory metadataCID, address owner) public {
        require(bytes(id).length > 0, "ID empty");
        require(bytes(credentialHash).length > 0, "Hash empty");
        require(owner != address(0), "Invalid owner");
        require(issuers[msg.sender].verified, "Not a verified issuer");
        require(bytes(credentials[id].credentialHash).length == 0, "ID exists");
        credentials[id] = Credential(credentialHash, metadataCID, owner, msg.sender, false, block.timestamp);
        credentialIds.push(id);
        ownerCredentials[owner].push(id);
        issuerCredentials[msg.sender].push(id);
        emit CredentialIssued(id, credentialHash, owner, msg.sender, block.timestamp);
    }

    function verifyCredential(string memory id) public view returns (bool valid, bool revoked, Credential memory) {
        require(bytes(credentials[id].credentialHash).length > 0, "Not found");
        Credential storage c = credentials[id];
        return (!c.revoked, c.revoked, c);
    }

    function revokeCredential(string memory id) public {
        require(bytes(credentials[id].credentialHash).length > 0, "Not found");
        require(credentials[id].issuer == msg.sender, "Only issuer can revoke");
        require(!credentials[id].revoked, "Already revoked");
        credentials[id].revoked = true;
        emit CredentialRevoked(id, msg.sender);
    }

    function getCredentialsByOwner(address owner) public view returns (string[] memory) {
        return ownerCredentials[owner];
    }

    function getCredentialsByIssuer(address issuer) public view returns (string[] memory) {
        return issuerCredentials[issuer];
    }

    function getCredentialCount() public view returns (uint256) {
        return credentialIds.length;
    }
}
