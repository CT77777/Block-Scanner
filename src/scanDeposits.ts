import { ethers } from "ethers";
import dotenv from "dotenv";

dotenv.config();

const RPC_URL = process.env.RPC_URL;
if (!RPC_URL) {
    throw new Error("RPC_URL not found in .env");
}
const provider = new ethers.JsonRpcProvider(RPC_URL);

const depositAddress = process.env.DEPOSIT_ADDRESS?.toLowerCase();
console.log("Watching for deposits to:", depositAddress);

async function scanBlockForDeposits(blockNumber: number) {
    try {
        const block = await provider.getBlock(blockNumber, true);
        if (!block) {
            throw new Error("Block not found");
        }

        // loop transactions of the block
        for (const transactionHash of block.transactions) {
            const transactionResponse = await provider.getTransaction(transactionHash);
            if (!transactionResponse) {
                throw new Error("Transaction response not found");
            }

            if (transactionResponse.to?.toLowerCase() === depositAddress) {
                console.log("Deposit found!", transactionResponse);
                console.log(transactionResponse.value);
            }
        }
    } catch (error) {
        console.error("Error scanning block:", error);
    }
}

provider.on("block", scanBlockForDeposits);

console.log("Scanning for deposits...");

process.on("SIGINT", () => {
    console.log("\nShutting down gracefully...");
    provider.off("block", scanBlockForDeposits);
    process.exit(0);
});