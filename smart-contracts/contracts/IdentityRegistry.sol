// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract IdentityRegistry {
    struct Identity {
        string vcnId;
        address wallet;
        bool active;
    }

    mapping(address => Identity) public identities;
    mapping(string => address) public vcnToAddress;

    event IdentityCreated(address indexed wallet, string vcnId);
    event IdentityDeactivated(address indexed wallet);

    function createIdentity(string calldata vcnId) public {
        require(bytes(vcnId).length > 0, "VCN ID cannot be empty");
        require(!identities[msg.sender].active, "Identity already exists");
        require(vcnToAddress[vcnId] == address(0), "VCN ID already registered");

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

    function isActive(address wallet) public view returns (bool) {
        return identities[wallet].active;
    }
}
