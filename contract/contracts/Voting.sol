// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Voting {
    address public admin;
    uint256 public candidateCount;
    uint256 public voterCount;

    enum VotingStatus { Registering, Started, Ended }
    VotingStatus public currentStatus;

    struct Candidate {
        uint256 id;
        string name;
        string age;
        string imageURI;
        uint256 voteCount;
        address _address;
    }

    struct Voter {
        string name;
        address _address;
        uint256 voterID;
        bool isAllowed;
        bool hasVoted;
    }

    mapping(address => Candidate) public candidates;
    address[] public candidateAddress;

    mapping(address => Voter) public voters;
    address[] public voterAddress;

    event CandidateAdded(address indexed candidateAddress, string name, uint256 id);
    event VoterAuthorized(address indexed voterAddress, string name, uint256 id);
    event VoteCast(address indexed voter, address indexed candidate);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can call this");
        _;
    }

    modifier inStatus(VotingStatus _status) {
        require(currentStatus == _status, "Invalid voting status for this action");
        _;
    }

    constructor() {
        admin = msg.sender;
        currentStatus = VotingStatus.Registering;
    }

    function startVoting() public onlyAdmin inStatus(VotingStatus.Registering) {
        currentStatus = VotingStatus.Started;
    }

    function endVoting() public onlyAdmin inStatus(VotingStatus.Started) {
        currentStatus = VotingStatus.Ended;
    }

    function resetElection() public onlyAdmin {
        currentStatus = VotingStatus.Registering;
    }

    function addCandidate(
        address _address,
        string memory _name,
        string memory _age,
        string memory _imageURI
    ) public onlyAdmin inStatus(VotingStatus.Registering) {
        candidateCount++;
        candidates[_address] = Candidate(
            candidateCount,
            _name,
            _age,
            _imageURI,
            0,
            _address
        );
        candidateAddress.push(_address);
        emit CandidateAdded(_address, _name, candidateCount);
    }

    function authorizeVoter(
        address _address,
        string memory _name
    ) public onlyAdmin {
        voterCount++;
        voters[_address] = Voter(
            _name,
            _address,
            voterCount,
            true,
            false
        );
        voterAddress.push(_address);
        emit VoterAuthorized(_address, _name, voterCount);
    }

    function castVote(address _candidateAddress) public inStatus(VotingStatus.Started) {
        Voter storage voter = voters[msg.sender];
        require(voter.isAllowed, "You are not authorized to vote");
        require(!voter.hasVoted, "You have already voted");
        require(candidates[_candidateAddress].id != 0, "Candidate does not exist");

        voter.hasVoted = true;
        candidates[_candidateAddress].voteCount++;
        emit VoteCast(msg.sender, _candidateAddress);
    }

    function getCandidateList() public view returns (address[] memory) {
        return candidateAddress;
    }

    function getVoterList() public view returns (address[] memory) {
        return voterAddress;
    }

    function getAllCandidates() public view returns (Candidate[] memory) {
        Candidate[] memory items = new Candidate[](candidateAddress.length);
        for (uint i = 0; i < candidateAddress.length; i++) {
            Candidate storage currentItem = candidates[candidateAddress[i]];
            items[i] = currentItem;
            // Only admin can see vote counts
            if (msg.sender != admin) {
                items[i].voteCount = 0;
            }
        }
        return items;
    }

    function getAllVoters() public view returns (Voter[] memory) {
        Voter[] memory items = new Voter[](voterAddress.length);
        for (uint i = 0; i < voterAddress.length; i++) {
            items[i] = voters[voterAddress[i]];
        }
        return items;
    }
}