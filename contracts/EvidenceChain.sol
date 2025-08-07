// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract EvidenceChain {
    enum Role {
        None,
        Admin,
        Forensic,
        Police
    }

    struct Evidence {
        uint id;
        string fileHash;
        string fileName;    // original file name
        string fileType;
        uint timestamp;
        address uploadedBy;
        string savedName;   // saved file name with timestamp
    }

    address public contractOwner;
    uint public evidenceCount;

    mapping(address => Role) public roles;
    mapping(uint => Evidence) public evidences;

    modifier onlyAdmin() {
        require(roles[msg.sender] == Role.Admin, "Only Admin allowed");
        _;
    }

    modifier onlyAuthorized() {
        require(
            roles[msg.sender] == Role.Admin ||
            roles[msg.sender] == Role.Forensic ||
            roles[msg.sender] == Role.Police,
            "Not authorized"
        );
        _;
    }

    constructor() {
        contractOwner = msg.sender;
        roles[msg.sender] = Role.Admin;
    }

    function assignRole(address user, Role _role) external onlyAdmin {
        require(user != address(0), "Invalid address");
        roles[user] = _role;
    }

    function addEvidence(
        string memory fileHash,
        string memory fileName,
        string memory fileType,
        string memory savedName
    ) public onlyAuthorized {
        evidenceCount++;
        evidences[evidenceCount] = Evidence({
            id: evidenceCount,
            fileHash: fileHash,
            fileName: fileName,
            fileType: fileType,
            timestamp: block.timestamp,
            uploadedBy: msg.sender,
            savedName: savedName
        });
    }

    function getEvidence(
        uint id
    )
        public
        view
        returns (
            string memory fileHash,
            string memory fileName,
            string memory fileType,
            uint timestamp,
            address uploadedBy,
            string memory savedName
        )
    {
        Evidence memory e = evidences[id];
        return (
            e.fileHash,
            e.fileName,
            e.fileType,
            e.timestamp,
            e.uploadedBy,
            e.savedName
        );
    }

    function getRole(address user) public view returns (Role) {
        return roles[user];
    }
}
