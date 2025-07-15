import React, { useEffect } from 'react';
import { lendData } from '@/data/dashboard/lend';
import { useLendStore } from '@/store/LendStore';
import Image from 'next/image';
import charges from '@/assets/dashboard/header/charges.png';
import net from '@/assets/dashboard/header/net.png';
import gross from '@/assets/dashboard/header/gross.png';

const EarningsSimulator = () => {
  const {
    modalOpen,
    setModalOpen,
    amount,
    setAmount,
    selectedVaultIndex,
    setSelectedVaultIndex,
    simulateClicked,
    setSimulateClicked,
  } = useLendStore();

  useEffect(() => {
    document.body.style.overflow = modalOpen ? 'hidden' : 'auto';
  }, [modalOpen]);

  const selectedVault = lendData[selectedVaultIndex];

  const simulateEarnings = (amount: number) => {
    const apy = parseFloat(selectedVault.fixedApy);
    const duration = 90;
    const feePercent = 1.5;

    const gross = (amount * apy * duration) / (100 * 365);
    const fee = (gross * feePercent) / 100;
    const net = gross - fee;

    return {
      gross: gross.toFixed(2),
      fee: fee.toFixed(2),
      net: net.toFixed(2),
    };
  };

  const earnings = simulateEarnings(amount!);

  const handleClose = () => {
    setModalOpen(false);
    setAmount(0);
    setSelectedVaultIndex(0);
    setSimulateClicked(false);
  };

  const handleBack = () => {
    setAmount(0);
    setSimulateClicked(false);
  };

  return (
    <>
      {modalOpen && (
        <div
          className="fixed inset-0 z-30 flex items-center justify-center bg-[var(--background)]/95 backdrop-blur-md"
          onClick={handleClose}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full flex flex-col gap-6 md:max-w-md max-w-[90%] mx-auto bg-white/10 p-6 rounded-xl border border-gray-700 shadow-lg fixed top-1/5 left-1/2 -translate-x-1/2 -translate-y-1/5 transform transition-all ease-in-out duration-700 scale-[1] z-50"
          >
            <h2 className="text-lg font-semibold text-white text-center">
              Simulate My Earnings
            </h2>

            {!simulateClicked ? (
              <div className="flex flex-col gap-4">
                <label className="text-sm text-white">Select Vault</label>
                <select
                  value={selectedVaultIndex}
                  onChange={(e) => {
                    setSelectedVaultIndex(Number(e.target.value));
                    setAmount(0);
                  }}
                  className="w-full px-3 py-3 rounded-xl bg-[var(--background)] appearance-none border border-gray-700 text-white text-sm focus:outline-none focus:border-[var(--primary)]"
                >
                  {lendData.map((vault, index) => (
                    <option key={index} value={index}>
                      {vault.collateralAsset.name} ({vault.collateralAsset.symbol})
                    </option>
                  ))}
                </select>

                <label className="text-sm text-white">
                  Enter Amount (in {selectedVault.collateralAsset.symbol})
                </label>
                <input
                  type="number"
                  value={amount!}
                  onChange={(e) => setAmount(Number(e.target.value))}
                placeholder="e.g. 1000"
              className="outline-none w-full border px-3 py-3 font-medium rounded-xl transition text-sm text-white placeholder:text-gray-400 focus:border-[var(--primary)] bg-[var(--background)] border-gray-700"
            />

            <button
              onClick={() => setSimulateClicked(true)}
              className="w-full py-3 rounded-xl bg-[var(--primary)] text-white font-semibold hover:bg-opacity-90 transition cursor-pointer"
            >
              Simulate
            </button>
          </div>
        ) : (
          <>
            <div className="text-sm text-white space-y-1 relative">
            <p className="text-base mb-2">See projected return after 90 days, with fee breakdown:</p>
            <div className="overflow-hidden rounded-xl bg-white/10 border border-gray-700">
                <table className="min-w-full divide-y divide-[var(--background)]">
                    <tbody className="divide-y divide-[var(--background)]">
                    <tr className="hover:bg-[var(--primary)]/10 transition">
                        <td className="p-4 text-sm text-left whitespace-nowrap">
                        <div className="flex items-center gap-2">
                            <Image
                            src={gross}
                            alt="gross earnings"
                            width={16}
                            height={16}
                            className="object-contain shrink-0 size-6 aspect-square"
                            />
                            <span><strong>Gross Earnings:</strong> ${earnings.gross}</span>
                        </div>
                        </td>
                    </tr>
                    <tr className="hover:bg-[var(--primary)]/10 transition">
                        <td className="p-4 text-sm text-left whitespace-nowrap">
                        <div className="flex items-center gap-2">
                            <Image
                            src={charges}
                            alt="platform fee"
                            width={16}
                            height={16}
                            className="object-contain shrink-0 size-6 aspect-square"
                            />
                            <span><strong>Platform Fee (1.5%):</strong> ${earnings.fee}</span>
                        </div>
                        </td>
                    </tr>
                    <tr className="hover:bg-[var(--primary)]/10 transition">
                        <td className="p-4 text-sm text-left whitespace-nowrap">
                        <div className="flex items-center gap-2">
                            <Image
                            src={net}
                            alt="net earnings"
                            width={16}
                            height={16}
                            className="object-contain shrink-0 size-6 aspect-square"
                            />
                            <span><strong>Net Earnings:</strong> ${earnings.net}</span>
                        </div>
                        </td>
                    </tr>
                    </tbody>
                </table>
                </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={handleBack}
                className="flex-1 w-full mt-4 py-3 rounded-xl bg-[var(--primary)] text-white font-semibold hover:bg-opacity-90 transition cursor-pointer"
              >
                Back
              </button>
              <button
                onClick={handleClose}
                className="flex-1 w-full mt-4 py-3 rounded-xl bg-[var(--primary)] text-white font-semibold hover:bg-opacity-90 transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )}
</>
)}

export default EarningsSimulator