import React from "react";
import SectionHeader from "../../../components/SectionHeader/SectionHeader";
import CurrentTokens from "../../../components/TokenWalletComponents/CurrentTokens";
import TokenActivity from "../../../components/TokenWalletComponents/TokenActivity";

export default function TokenWalletPage() {
  return (
    <section className="mb-20">
      <SectionHeader
        title="Token Wallet"
        description="View your current token balance, expiry, and recent activity."
      />

      <CurrentTokens />
      <TokenActivity />
    </section>
  );
}
