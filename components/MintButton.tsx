"use client";

import { useWriteContract, useWaitForTransactionReceipt, useAccount } from "wagmi";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "@/lib/contract";

type MintState = "idle" | "confirming" | "minting" | "success" | "error";

export default function MintButton() {
  const { isConnected } = useAccount();

  const {
    data: hash,
    error: writeError,
    isPending: isWritePending,
    writeContract,
  } = useWriteContract();

  const {
    isLoading: isConfirming,
    isSuccess: isConfirmed,
    error: receiptError,
  } = useWaitForTransactionReceipt({ hash });

  /* ── Derive display state ── */
  let mintState: MintState = "idle";
  if (isWritePending) mintState = "confirming";
  else if (isConfirming) mintState = "minting";
  else if (isConfirmed) mintState = "success";
  else if (writeError || receiptError) mintState = "error";

  const handleMint = () => {
    writeContract({
      address: CONTRACT_ADDRESS as `0x${string}`,
      abi: CONTRACT_ABI,
      functionName: "mintCertificate",
    });
  };

  /* ── Error message parsing ── */
  const getErrorMessage = () => {
    const error = writeError || receiptError;
    if (!error) return "An unknown error occurred.";
    const msg = error.message || "";
    if (msg.includes("AlreadyCertified")) {
      return "This wallet already holds a certificate!";
    }
    if (msg.includes("User rejected") || msg.includes("user rejected")) {
      return "Transaction was rejected in your wallet.";
    }
    return "Transaction failed. Please try again.";
  };

  /* ── Not connected ── */
  if (!isConnected) {
    return (
      <div className="mint-section">
        <p className="mint-notice">
          Connect your wallet to mint your certificate.
        </p>
      </div>
    );
  }

  /* ── Success ── */
  if (mintState === "success" && hash) {
    return (
      <div className="mint-section quiz-fade-in">
        <div className="mint-success">
          <div className="mint-success__icon">🎉</div>
          <h3 className="mint-success__title">Certificate Minted!</h3>
          <p className="mint-success__text">
            Your Proof of Knowledge has been permanently recorded on the Monad
            blockchain.
          </p>
          <a
            href={`https://testnet.monadscan.com/tx/${hash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mint-success__link"
            id="view-tx-link"
          >
            View Transaction on Monadscan
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </div>
      </div>
    );
  }

  /* ── Error ── */
  if (mintState === "error") {
    return (
      <div className="mint-section quiz-fade-in">
        <div className="mint-error">
          <p className="mint-error__text">{getErrorMessage()}</p>
          <button
            onClick={handleMint}
            className="btn btn--primary"
            id="retry-mint-btn"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  /* ── Idle / Loading ── */
  return (
    <div className="mint-section">
      <button
        onClick={handleMint}
        disabled={mintState !== "idle"}
        className="btn btn--mint btn--lg"
        id="mint-certificate-btn"
      >
        {mintState === "confirming" && (
          <>
            <span className="btn-spinner" />
            Confirm in Wallet...
          </>
        )}
        {mintState === "minting" && (
          <>
            <span className="btn-spinner" />
            Minting on Monad...
          </>
        )}
        {mintState === "idle" && (
          <>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
            Mint Certificate on Monad
          </>
        )}
      </button>
    </div>
  );
}
