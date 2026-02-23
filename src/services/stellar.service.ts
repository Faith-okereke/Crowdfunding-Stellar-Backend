// src/services/stellar.service.ts
import * as StellarSdk from '@stellar/stellar-sdk';
import dotenv from 'dotenv';

dotenv.config();

// Initialize the Horizon server for Testnet
const server = new StellarSdk.Horizon.Server("https://horizon-testnet.stellar.org");

/**
 * Fetches details for a specific Stellar account
 * @param publicKey The public key of the DAO or Project
 */
export const getAccountDetails = async (publicKey: string) => {
  try {
    const account = await server.loadAccount(publicKey);
    return account;
  } catch (error) {
    console.error("Error fetching Stellar account:", error);
    throw new Error("Could not retrieve account details from Stellar Network.");
  }
};

export { server };