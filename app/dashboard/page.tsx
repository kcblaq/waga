// app/components/WalletFeatures.tsx
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function WalletFeatures() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Wallet Features Overview
      </h1>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Phase 1 */}
        <Card className="shadow-sm hover:shadow-md transition">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">
              Phase 1: Wallet & Basic Info
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span>Wallet Connection</span>
              <span className="text-sm text-muted-foreground">
                MetaMask, WalletConnect
              </span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span>Network Switcher</span>
              <span className="text-sm text-muted-foreground">
                Mainnet / Testnets
              </span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span>Balance Display</span>
              <span className="text-sm text-muted-foreground">
                Native & ERC-20 tokens
              </span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span>ENS Lookup</span>
              <span className="text-sm text-muted-foreground">
                Show ENS name if available
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Phase 2 */}
        <Card className="shadow-sm hover:shadow-md transition">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">
              Phase 2: Token Operations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span>Send Native Token</span>
              <span className="text-sm text-muted-foreground">
                ETH / MATIC transfer
              </span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span>ERC-20 Transfers</span>
              <span className="text-sm text-muted-foreground">
                Send any ERC-20 token
              </span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span>Token Approvals</span>
              <span className="text-sm text-muted-foreground">
                Approve spending for DEX
              </span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span>Add Token to Wallet</span>
              <span className="text-sm text-muted-foreground">
                Prompt MetaMask to add token
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
