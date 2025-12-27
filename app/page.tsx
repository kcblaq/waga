"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import Web3 from "web3";

export default function Home() {
  const [connected, setConnected] = useState(false);
  const [account, setAccount] = useState<string | null>(null);
  const [networkId, setNetworkId] = useState<number | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
  const [ensName, setEnsName] = useState<string | null>(null);
  const [eth, setEth] = useState<any | null>(null);
  const [defaultChain, setDefaultChain] = useState<string | null>(null);


  const walletConnect = async () => {
    if (typeof window !== "undefined" && (window as any).ethereum) {
      try {
        const web3 = new Web3((window as any).ethereum);
        await (window as any).ethereum.request({
          method: "eth_requestAccounts",
        });

        const accounts = await web3.eth.getAccounts();
        const chainId = await web3.eth.getChainId();
        const bal = await web3.eth.getBalance(accounts[0]);
        const chain = await web3.eth.config.defaultChain;
        setDefaultChain(chain || null);

        // Convert balance from Wei to ETH
        const ethBalance = web3.utils.fromWei(bal, "ether");

        // ENS lookup (only works on mainnet, may fail on other chains)
        let ens = null;
        try {
          if (chainId === BigInt(1)) {
            const lookedUpENS = await web3.eth.ens.getName(accounts[0]);
            ens = lookedUpENS || null;
          }
        } catch (err) {
          console.warn("ENS lookup failed:", err);
        }

        setAccount(accounts[0]);
        setNetworkId(Number(chainId));
        setBalance(ethBalance);
        setEnsName(ens);
        setConnected(true);
        setEth(web3.eth);
      } catch (error) {
        console.error(error);
      }
    } else {
      alert("Please install MetaMask to connect your wallet.");
    }
  };

  const disconnectWallet = () => {
    setConnected(false);
    setAccount(null);
    setNetworkId(null);
    setBalance(null);
    setEnsName(null);
  };

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black">
      <div className="flex justify-end w-full bg-gray-100 mb-4 border-b p-4 shadow-sm hover:shadow-md transition">
        <Button
          onClick={!connected ? walletConnect : disconnectWallet}
          className="bg-blue-900 float-end cursor-pointer hover:bg-blue-700 text-white font-bold py-2 px-4 rounded flex items-center gap-2"
        >
          {connected ? "Disconnect Wallet" : "Connect Wallet"}
        </Button>
      </div>

      {connected && (
        <div className="my-auto">
          <div className="flex justify-center items-center mx-auto">
            <Card className="shadow-sm hover:shadow-md transition w-full max-w-md">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  Wallet & Basic Info
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="whitespace-nowrap">Wallet ID</span>
                  <span className="text-sm text-muted-foreground truncate max-w-50 text-right">
                    {account || "Not connected"}
                  </span>
                </div>

                <Separator />
                <div className="flex items-center justify-between">
                  <span>Network</span>
                  <span className="text-sm text-muted-foreground">
                    {networkId || "Unknown"}
                  </span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span>Default Chain</span>
                  <span className="text-sm text-muted-foreground">
                    {defaultChain || "Unknown"}
                  </span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span>Balance</span>
                  <span className="text-sm text-muted-foreground">
                    {balance ? `${balance} ETH` : "0"}
                  </span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span>ENS Lookup</span>
                  <span className="text-sm text-muted-foreground">
                    {ensName || "No ENS name"}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
      {
        !connected && (<div className="grow flex items-center justify-center">
          <h2 className="text-2xl text-gray-600">
            Please connect your wallet to view details.
          </h2>
        </div>
        )
      }
    </div>
  );
}
