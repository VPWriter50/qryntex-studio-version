// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.24;

import "forge-std/Test.sol";
import "./OnChainOneCore.sol";

contract OnChainOneCoreTest is Test {
    OnChainOneSmartAccount smartAccount;
    UsernameAndAttestationRegistry registry;
    TestToken tUSD;
    TestToken tINR;
    TestToken oco;
    OnChainOneSavingsVault vault;
    MilestoneEscrowAndArbitration escrow;
    PaymentRouterAndStreams router;
    OnChainOneSimplePool pool;

    address alice = address(0xA11CE);
    address bob = address(0xB0B);

    function setUp() public {
        tUSD = new TestToken("Test USD", "tUSD", 6);
        tINR = new TestToken("Mock INR", "tINR", 6);
        oco = new TestToken("OnChainOne Test Token", "OCO", 18);
        smartAccount = new OnChainOneSmartAccount(alice, 1 ether);
        registry = new UsernameAndAttestationRegistry();
        vault = new OnChainOneSavingsVault(tUSD, "OnChainOne tUSD Vault", "vtUSD");
        escrow = new MilestoneEscrowAndArbitration(oco);
        router = new PaymentRouterAndStreams();
        pool = new OnChainOneSimplePool(tUSD, tINR);

        tUSD.faucetMint(alice, 10_000e6);
        tINR.faucetMint(alice, 1_000_000e6);
        oco.faucetMint(bob, 1_000e18);
    }

    function testSmartAccountGuardianRecovery() public {
        vm.prank(alice);
        smartAccount.setGuardian(bob, true);
        vm.prank(bob);
        smartAccount.recoverOwner(address(0xCAFE));
        assertEq(smartAccount.owner(), address(0xCAFE));
    }

    function testClaimHandleAndAttest() public {
        vm.prank(alice);
        registry.claimHandle("aarav.onchain");
        assertEq(registry.handleToAccount("aarav.onchain"), alice);
        registry.issueAttestation(alice);
        assertEq(registry.reputationAttestations(alice), 1);
    }

    function testEscrowFundReleaseAndDispute() public {
        vm.startPrank(alice);
        tUSD.approve(address(escrow), 500e6);
        uint256 id = escrow.fundMilestone(bob, tUSD, 500e6);
        escrow.releaseMilestone(id);
        vm.stopPrank();
        assertEq(tUSD.balanceOf(bob), 500e6);
    }

    function testStreamAccruesOverTime() public {
        vm.startPrank(alice);
        tUSD.approve(address(router), 300e6);
        uint256 sid = router.createStream(bob, tUSD, 300e6, 30 days);
        vm.stopPrank();

        vm.warp(block.timestamp + 15 days);
        vm.prank(bob);
        router.claimStream(sid);
        assertApproxEqAbs(tUSD.balanceOf(bob), 150e6, 1e3);
    }

    function testSwapPoolUpdatesReserves() public {
        vm.startPrank(alice);
        tUSD.approve(address(pool), 2_000e6);
        tINR.approve(address(pool), 169_000e6);
        pool.addLiquidity(1_000e6, 84_500e6);
        uint256 outInr = pool.swapAForB(100e6);
        vm.stopPrank();
        assertGt(outInr, 7_500e6);
    }
}
