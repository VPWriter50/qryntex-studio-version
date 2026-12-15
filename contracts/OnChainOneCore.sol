// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.24;

/*
 * OnChainOne Shared Core — Reference Contract Blueprint (Base Sepolia Testnet Only)
 * Built on OpenZeppelin audited standards (ERC20, ERC4626, ReentrancyGuard, Ownable).
 * Nothing in this test suite holds real monetary value.
 */

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC4626.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/// @notice 1. Minimal ERC-4337 compatible Smart Account with Social Recovery Guardians
contract OnChainOneSmartAccount {
    address public owner;
    mapping(address => bool) public guardians;
    uint256 public guardianCount;
    uint256 public dailyLimitWei;

    event GuardianUpdated(address indexed guardian, bool enabled);
    event Executed(address indexed target, uint256 value, bytes data);

    constructor(address _owner, uint256 _dailyLimitWei) {
        owner = _owner;
        dailyLimitWei = _dailyLimitWei;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Only account owner");
        _;
    }

    function setGuardian(address guardian, bool enabled) external onlyOwner {
        if (enabled && !guardians[guardian]) guardianCount++;
        if (!enabled && guardians[guardian]) guardianCount--;
        guardians[guardian] = enabled;
        emit GuardianUpdated(guardian, enabled);
    }

    function recoverOwner(address newOwner) external {
        require(guardians[msg.sender], "Only guardian");
        require(newOwner != address(0), "Invalid owner");
        owner = newOwner;
    }

    function execute(address target, uint256 value, bytes calldata data) external onlyOwner returns (bytes memory) {
        (bool ok, bytes memory res) = target.call{value: value}(data);
        require(ok, "Execution failed");
        emit Executed(target, value, data);
        return res;
    }
}

/// @notice 2. Username & Attestation Registry
contract UsernameAndAttestationRegistry {
    mapping(string => address) public handleToAccount;
    mapping(address => string) public accountToHandle;
    mapping(address => uint256) public reputationAttestations;

    event HandleClaimed(string indexed handle, address indexed account);
    event AttestationIssued(address indexed subject, uint256 scoreCount);

    function claimHandle(string calldata handle) external {
        require(bytes(handle).length >= 3, "Handle too short");
        require(handleToAccount[handle] == address(0), "Handle taken");
        handleToAccount[handle] = msg.sender;
        accountToHandle[msg.sender] = handle;
        emit HandleClaimed(handle, msg.sender);
    }

    function issueAttestation(address subject) external {
        reputationAttestations[subject] += 1;
        emit AttestationIssued(subject, reputationAttestations[subject]);
    }
}

/// @notice 3. Test Stablecoin + Native Test Token (Test-only, Zero Value)
contract TestToken is ERC20, Ownable {
    uint8 private immutable _customDecimals;

    constructor(string memory name_, string memory symbol_, uint8 decimals_)
        ERC20(name_, symbol_)
        Ownable(msg.sender)
    {
        _customDecimals = decimals_;
    }

    function decimals() public view override returns (uint8) {
        return _customDecimals;
    }

    function faucetMint(address to, uint256 amount) external {
        _mint(to, amount);
    }
}

/// @notice 3b. ERC-4626 Savings Vault Wrapper
contract OnChainOneSavingsVault is ERC4626 {
    constructor(IERC20 asset_, string memory name_, string memory symbol_)
        ERC20(name_, symbol_)
        ERC4626(asset_)
    {}
}

/// @notice 4. Milestone Escrow Engine with OCO Staked Arbitration
contract MilestoneEscrowAndArbitration is ReentrancyGuard {
    struct Milestone {
        address client;
        address freelancer;
        IERC20 token;
        uint256 amount;
        bool released;
        bool disputed;
    }

    uint256 public nextId;
    mapping(uint256 => Milestone) public milestones;
    mapping(address => uint256) public arbitratorStakeOco;
    IERC20 public immutable ocoToken;

    event MilestoneFunded(uint256 indexed id, address indexed client, address indexed freelancer, uint256 amount);
    event MilestoneReleased(uint256 indexed id, uint256 amount);
    event DisputeOpened(uint256 indexed id, address indexed initiator);

    constructor(IERC20 _ocoToken) {
        ocoToken = _ocoToken;
    }

    function stakeArbitrator(uint256 amount) external nonReentrant {
        require(ocoToken.transferFrom(msg.sender, address(this), amount), "Stake failed");
        arbitratorStakeOco[msg.sender] += amount;
    }

    function fundMilestone(address freelancer, IERC20 token, uint256 amount) external nonReentrant returns (uint256 id) {
        require(amount > 0, "Zero amount");
        require(token.transferFrom(msg.sender, address(this), amount), "Transfer failed");
        id = nextId++;
        milestones[id] = Milestone(msg.sender, freelancer, token, amount, false, false);
        emit MilestoneFunded(id, msg.sender, freelancer, amount);
    }

    function releaseMilestone(uint256 id) external nonReentrant {
        Milestone storage m = milestones[id];
        require(msg.sender == m.client, "Only client");
        require(!m.released && !m.disputed, "Invalid state");
        m.released = true;
        require(m.token.transfer(m.freelancer, m.amount), "Payout failed");
        emit MilestoneReleased(id, m.amount);
    }

    function openDispute(uint256 id) external {
        Milestone storage m = milestones[id];
        require(msg.sender == m.client || msg.sender == m.freelancer, "Not party");
        require(!m.released, "Already released");
        m.disputed = true;
        emit DisputeOpened(id, msg.sender);
    }
}

/// @notice 5. Payment Router (Batch Splits + Linear Per-Second Salary Streams)
contract PaymentRouterAndStreams is ReentrancyGuard {
    struct Stream {
        address sender;
        address recipient;
        IERC20 token;
        uint256 totalAmount;
        uint256 claimed;
        uint64 startTime;
        uint64 duration;
    }

    uint256 public nextStreamId;
    mapping(uint256 => Stream) public streams;

    function batchSplit(IERC20 token, address[] calldata recipients, uint256[] calldata amounts) external nonReentrant {
        require(recipients.length == amounts.length, "Length mismatch");
        for (uint256 i = 0; i < recipients.length; i++) {
            require(token.transferFrom(msg.sender, recipients[i], amounts[i]), "Split failed");
        }
    }

    function createStream(address recipient, IERC20 token, uint256 totalAmount, uint64 duration) external nonReentrant returns (uint256 id) {
        require(duration > 0 && totalAmount > 0, "Invalid stream");
        require(token.transferFrom(msg.sender, address(this), totalAmount), "Deposit failed");
        id = nextStreamId++;
        streams[id] = Stream(msg.sender, recipient, token, totalAmount, 0, uint64(block.timestamp), duration);
    }

    function claimable(uint256 id) public view returns (uint256) {
        Stream memory s = streams[id];
        if (block.timestamp <= s.startTime) return 0;
        uint256 elapsed = block.timestamp - s.startTime;
        uint256 vested = elapsed >= s.duration ? s.totalAmount : (s.totalAmount * elapsed) / s.duration;
        return vested - s.claimed;
    }

    function claimStream(uint256 id) external nonReentrant {
        Stream storage s = streams[id];
        require(msg.sender == s.recipient, "Only recipient");
        uint256 amt = claimable(id);
        require(amt > 0, "Nothing claimable");
        s.claimed += amt;
        require(s.token.transfer(s.recipient, amt), "Claim failed");
    }
}

/// @notice 6. Swap Pool (Constant Product Testnet Pool)
contract OnChainOneSimplePool is ReentrancyGuard {
    IERC20 public immutable tokenA;
    IERC20 public immutable tokenB;
    uint256 public reserveA;
    uint256 public reserveB;

    constructor(IERC20 _a, IERC20 _b) {
        tokenA = _a;
        tokenB = _b;
    }

    function addLiquidity(uint256 amountA, uint256 amountB) external nonReentrant {
        require(tokenA.transferFrom(msg.sender, address(this), amountA));
        require(tokenB.transferFrom(msg.sender, address(this), amountB));
        reserveA += amountA;
        reserveB += amountB;
    }

    function swapAForB(uint256 amountAIn) external nonReentrant returns (uint256 amountBOut) {
        require(amountAIn > 0 && reserveA > 0 && reserveB > 0, "Invalid pool");
        uint256 amountInWithFee = amountAIn * 9988; // 12 bps fee
        amountBOut = (amountInWithFee * reserveB) / (reserveA * 10000 + amountInWithFee);
        require(tokenA.transferFrom(msg.sender, address(this), amountAIn));
        require(tokenB.transfer(msg.sender, amountBOut));
        reserveA += amountAIn;
        reserveB -= amountBOut;
    }
}
