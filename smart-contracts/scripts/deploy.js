const hre = require("hardhat");

async function main() {
  console.log("Deploying DonationContract...");

  const DonationContract = await hre.ethers.getContractFactory("DonationContract");
  const contract = await DonationContract.deploy();

  await contract.waitForDeployment();

  const address = await contract.getAddress();

  console.log("DonationContract deployed to:", address);

  // Simpan address untuk digunakan di frontend
  console.log("\nAdd this to your frontend .env:");
  console.log(`VITE_CONTRACT_ADDRESS=${address}`);

  return address;
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
