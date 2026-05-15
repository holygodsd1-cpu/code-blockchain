import hre from "hardhat";

async function main() {
  const [walletClient] = await hre.viem.getWalletClients();
  const publicClient = await hre.viem.getPublicClient();

  const artifact = await hre.artifacts.readArtifact("EventManager");

  const hash = await walletClient.deployContract({
    abi: artifact.abi,
    bytecode: artifact.bytecode,
    args: [],
  });

  console.log("⏳ Deploy tx:", hash);

  const receipt = await publicClient.waitForTransactionReceipt({ hash });
  console.log("✅ Contract deployed at:", receipt.contractAddress);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
