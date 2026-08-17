import React, { useState } from 'react';
import {
  Heart,
  CheckCircle2,
  Lock,
  CreditCard,
  Building,
  Sparkles,
  Gift
} from 'lucide-react';
import { GivingCampaign } from '../types';

interface GivingModalProps {
  isOpen: boolean;
  onClose: () => void;
  campaigns: GivingCampaign[];
  onDonateSuccess: (amount: number, campaignId: string) => void;
}

export const GivingModal: React.FC<GivingModalProps> = ({
  isOpen,
  onClose,
  campaigns,
  onDonateSuccess
}) => {
  const [selectedAmount, setSelectedAmount] = useState<number>(250);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>(campaigns[0]?.id || 'camp-1');
  const [donorName, setDonorName] = useState<string>('Eleanor Sterling');
  const [isAnonymous, setIsAnonymous] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  if (!isOpen) return null;

  const currentAmount = customAmount ? parseFloat(customAmount) || 0 : selectedAmount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentAmount <= 0) return;
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSubmitted(true);
      onDonateSuccess(currentAmount, selectedCampaignId);
    }, 1000);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in">
      <div className="bg-[#0c1611] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#183024] overflow-hidden relative text-white">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#162a20]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-emerald-950 text-emerald-400 flex items-center justify-center border border-emerald-800/40">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-white">Make a Gift</h3>
              <p className="text-xs text-emerald-200/70">Heritage Link Annual Giving Fund</p>
            </div>
          </div>
          <button
            onClick={handleReset}
            className="text-emerald-400/60 hover:text-emerald-200 p-1 text-sm font-medium cursor-pointer"
          >
            ✕
          </button>
        </div>

        {isSubmitted ? (
          <div className="py-8 text-center space-y-4 animate-in zoom-in-95">
            <div className="w-14 h-14 bg-emerald-950 text-emerald-400 rounded-full mx-auto flex items-center justify-center border border-emerald-700/50 shadow-inner">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-serif text-2xl font-bold text-white">
              Thank You for Your Generosity!
            </h4>
            <p className="text-xs text-emerald-200/80 max-w-sm mx-auto leading-relaxed">
              Your gift of <strong>${currentAmount.toLocaleString()}</strong> will directly impact student bursaries, faculty research, and campus infrastructure.
            </p>
            <div className="p-4 bg-[#08100c] border border-[#1b3629] rounded-xl text-left text-xs space-y-1.5 max-w-sm mx-auto">
              <div className="flex justify-between">
                <span className="text-emerald-400/70">Receipt Ref:</span>
                <span className="font-mono text-emerald-200">HL-{Math.floor(100000 + Math.random() * 900000)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-emerald-400/70">Designation:</span>
                <span className="font-medium text-white">{campaigns.find(c => c.id === selectedCampaignId)?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-emerald-400/70">Recognition:</span>
                <span className="text-white">{isAnonymous ? 'Anonymous Donor' : donorName}</span>
              </div>
            </div>
            <div className="pt-2">
              <button
                onClick={handleReset}
                className="px-6 py-2.5 bg-emerald-500 text-black text-xs font-bold rounded-lg hover:bg-emerald-400 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="py-5 space-y-5">
            {/* Designation Campaign */}
            <div>
              <label className="block text-xs font-semibold text-emerald-300 mb-1.5">
                Select Initiative / Campaign
              </label>
              <select
                value={selectedCampaignId}
                onChange={(e) => setSelectedCampaignId(e.target.value)}
                className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3.5 py-2 text-xs text-white focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              >
                {campaigns.map((c) => (
                  <option key={c.id} value={c.id} className="bg-[#0c1611] text-white">
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Donation Amount Chips */}
            <div>
              <label className="block text-xs font-semibold text-emerald-300 mb-2">
                Gift Amount (USD)
              </label>
              <div className="grid grid-cols-4 gap-2 mb-2.5">
                {[50, 100, 250, 500].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setSelectedAmount(amt);
                      setCustomAmount('');
                    }}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                      selectedAmount === amt && !customAmount
                        ? 'bg-emerald-500 text-black border-emerald-400 font-bold shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                        : 'bg-[#08100c] text-emerald-200 border-[#1b3629] hover:bg-[#13281e]'
                    }`}
                  >
                    ${amt}
                  </button>
                ))}
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-emerald-400">$</span>
                <input
                  type="number"
                  placeholder="Or enter custom amount"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg pl-7 pr-3 py-2 text-xs text-white placeholder-emerald-500/40 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Donor Recognition Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-emerald-300 mb-1">
                  Donor Name on Roll
                </label>
                <input
                  type="text"
                  value={donorName}
                  disabled={isAnonymous}
                  onChange={(e) => setDonorName(e.target.value)}
                  className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-xs text-white disabled:opacity-40"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-emerald-300 mb-1">
                  Class Affiliation
                </label>
                <input
                  type="text"
                  defaultValue="Class of 2012"
                  className="w-full bg-[#08100c] border border-[#1b3629] rounded-lg px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="anon-check"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="w-4 h-4 rounded text-emerald-500 bg-[#08100c] border-[#1b3629] focus:ring-0 cursor-pointer"
              />
              <label htmlFor="anon-check" className="text-xs text-emerald-200/80 cursor-pointer select-none">
                Make this gift anonymous on the annual honor roll
              </label>
            </div>

            {/* Payment Guarantee Note */}
            <div className="p-3 rounded-lg bg-[#08100c] border border-[#1b3629] flex items-center gap-2.5 text-[11px] text-emerald-300/80">
              <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Tax-deductible 501(c)(3) contribution processed securely via institutional gateway.</span>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#162a20]">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-emerald-300/70 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isProcessing || currentAmount <= 0}
                className="px-6 py-2.5 bg-emerald-500 text-black text-xs font-bold rounded-lg hover:bg-emerald-400 disabled:opacity-50 shadow-[0_0_15px_rgba(16,185,129,0.3)] cursor-pointer"
              >
                {isProcessing ? 'Processing Gift...' : `Complete Gift of $${currentAmount || 0}`}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
