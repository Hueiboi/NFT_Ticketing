// This is a script for deploying your contracts. You can adapt it to deploy
// yours, or create new ones.

const path = require("path");

async function main() {
  // This is just a convenience check
  if (network.name === "hardhat") {
    console.warn(
      "You are trying to deploy a contract to the Hardhat Network, which" +
        "gets automatically created and destroyed every time. Use the Hardhat" +
        " option '--network localhost'"
    );
  }

  // ethers is available in the global scope
  const [deployer] = await ethers.getSigners();
  if (!deployer) {
    throw new Error("Chưa đặt SEPOLIA_PRIVATE_KEY cho ví deploy trong terminal này.");
  }
  if (network.name === "sepolia") {
    const { chainId } = await ethers.provider.getNetwork();
    if (chainId !== 11155111) {
      throw new Error("RPC không trỏ tới Sepolia (11155111).");
    }
    const deployerAddress = await deployer.getAddress();
    if (deployerAddress.toLowerCase() === "0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266") {
      throw new Error(
        "Đang dùng tài khoản mẫu Hardhat 0xf39F…2266 có private key công khai. " +
        "Hãy dùng ví test riêng và nhận Sepolia ETH vào ví đó trước khi deploy."
      );
    }
    const balance = await deployer.getBalance();
    console.log("Network: Sepolia (11155111)");
    console.log("Deployer:", deployerAddress);
    console.log("Balance:", ethers.utils.formatEther(balance), "Sepolia ETH");
    if (balance.isZero()) {
      throw new Error("Ví deploy chưa có Sepolia ETH. Nhận ETH test từ faucet trước khi deploy.");
    }
  }
  console.log(
    "Deploying the contracts with the account:",
    await deployer.getAddress()
  );

  // Deploy and save EventCreator contract 
  const EventCreator = await ethers.getContractFactory("EventCreator");
  const eventCreator = await EventCreator.deploy();
  await eventCreator.deployed();
  console.log("EventCreator address:", eventCreator.address);
  if (network.name === "sepolia") {
    console.log("Render: REACT_APP_EVENT_CREATOR_ADDRESS=" + eventCreator.address);
    console.log("Explorer: https://sepolia.etherscan.io/address/" + eventCreator.address);
  }

  // We also save the contract's artifacts and address in the frontend directory
  saveFrontendFiles(eventCreator);
}

function saveFrontendFiles(eventCreator) {
  const fs = require("fs");
  const contractsDir = path.join(__dirname, "..", "frontend", "src", "contracts");

  if (!fs.existsSync(contractsDir)) {
    fs.mkdirSync(contractsDir);
  }

  fs.writeFileSync(
    path.join(contractsDir, "contract-address.json"),
    JSON.stringify({ EventCreator: eventCreator.address }, undefined, 2)
  );

  const EventCreatorArtifact = artifacts.readArtifactSync("EventCreator");
  const EventArtifact = artifacts.readArtifactSync("Event");

  fs.writeFileSync(
    path.join(contractsDir, "EventCreator.json"),
    JSON.stringify(EventCreatorArtifact, null, 2)
  );
  fs.writeFileSync(
    path.join(contractsDir, "Event.json"),
    JSON.stringify(EventArtifact, null, 2)
  );
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
