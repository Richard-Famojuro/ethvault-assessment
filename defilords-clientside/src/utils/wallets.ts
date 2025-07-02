import { ethers } from "ethers";

export const connectWallet = async () => {
  const ethereum = (window as any).ethereum;

  if (!ethereum) {
    alert("MetaMask is not installed");
    return null;
  }

  const provider = new ethers.BrowserProvider(ethereum);
  const accounts = await provider.send("eth_requestAccounts", []);
  const signer = await provider.getSigner();
  const address = await signer.getAddress();

  return {
    provider,
    signer,
    address
  };
};
