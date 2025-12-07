import { ethers } from "ethers";
import dotenv from "dotenv";

dotenv.config();

// Initialize provider - replace with your RPC URL
const RPC_URL = process.env.RPC_URL;

async function main() {
    const provider = new ethers.JsonRpcProvider(RPC_URL);

    // Get latest block number
    const blockNumber = await provider.getBlockNumber();
    console.log(`📦 Latest block: ${blockNumber}`);

    // Get block details
    const block = await provider.getBlock(blockNumber, true);
    if (block) {
        console.log(`⏰ Block timestamp: ${new Date(block.timestamp * 1000).toISOString()}`);
        console.log(`📊 Transactions in block: ${block.transactions.length}`);
        console.log(`⛽ Gas used: ${block.gasUsed.toString()}`);
        console.log(block);
        console.log(block.transactions);
        console.log(block.prefetchedTransactions[0]);

    }
}

main().catch(console.error);
