import { ethers } from "hardhat";

async function main() {
  console.log("\n🎓 Deploying EduMint to Monad Testnet...\n");

  const [deployer] = await ethers.getSigners();
  console.log("  Deployer:", deployer.address);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("  Balance: ", ethers.formatEther(balance), "MON\n");

  const EduMint = await ethers.getContractFactory("EduMint");
  const eduMint = await EduMint.deploy();
  await eduMint.waitForDeployment();

  const address = await eduMint.getAddress();
  console.log("  ✅ EduMint deployed to:", address);
  console.log("  📋 Explorer: https://testnet.monadscan.com/address/" + address);
  console.log("\n  ⚠️  Update NEXT_PUBLIC_CONTRACT_ADDRESS in your .env.local with this address.\n");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
