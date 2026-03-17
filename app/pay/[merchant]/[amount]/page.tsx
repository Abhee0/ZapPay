'use client';

import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Wallet, CheckCircle2, Shield, Loader2, Link as LinkIcon } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { starkzap, PaymentOptions } from '@/lib/starkzap';
import { motion, AnimatePresence } from 'framer-motion';

export default function PaymentPage() {
  const params = useParams();
  const merchant = decodeURIComponent(params.merchant as string);
  const amount = decodeURIComponent(params.amount as string);
  
  const [wallet, setWallet] = useState<{ address: string } | null>(null);
  const [walletLoading, setWalletLoading] = useState(true);
  
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success'>('idle');
  const [txHash, setTxHash] = useState('');
  
  const [paymentUrl, setPaymentUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setPaymentUrl(window.location.href);
    }
    
    async function initWallet() {
      try {
        const newWallet = await starkzap.createInvisibleWallet();
        setWallet(newWallet);
      } catch (err) {
        console.error("Failed to create invisible wallet", err);
      } finally {
        setWalletLoading(false);
      }
    }
    initWallet();
  }, []);

  const handlePayment = async (currency: 'BTC' | 'USDC') => {
    setPaymentStatus('processing');
    
    try {
      const options: PaymentOptions = {
        amount: parseFloat(amount),
        currency,
        recipient: merchant
      };
      
      const result = await starkzap.processGaslessPayment(options);
      
      if (result.status === 'success') {
        setTxHash(result.txHash);
        setPaymentStatus('success');
      }
    } catch (error) {
      console.error(error);
      setPaymentStatus('idle');
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 py-8 sm:py-12 relative overflow-hidden min-h-[calc(100vh-80px)]">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950 -z-10" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="w-full max-w-md relative z-10">
        <AnimatePresence mode="wait">
          {paymentStatus === 'success' ? (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl text-center shadow-2xl"
            >
              <motion.div 
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
                className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full mx-auto flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(16,185,129,0.3)] border border-emerald-500/20"
              >
                <CheckCircle2 size={40} />
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="text-3xl font-bold text-white mb-2"
              >
                Payment Sent!
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                className="text-slate-400 mb-8"
              >
                Successfully paid {merchant}
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                className="bg-black/40 rounded-2xl p-5 mb-8 text-left border border-white/5 overflow-hidden shadow-inner backdrop-blur-sm"
              >
                <p className="text-xs font-mono text-slate-500 mb-1 uppercase tracking-wider">Transaction Hash</p>
                <p className="text-sm text-blue-400 truncate hover:text-blue-300 transition-colors cursor-pointer" title={txHash}>{txHash}</p>
                
                <div className="h-px bg-white/10 my-4"></div>
                
                <p className="text-xs font-mono text-slate-500 mb-1 uppercase tracking-wider">Amount Paid</p>
                <p className="text-2xl text-white font-medium">${amount}</p>
              </motion.div>
              
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                <Link href="/" className="block w-full bg-white/10 hover:bg-white/20 text-white font-medium py-4 rounded-2xl transition-all active:scale-[0.98] border border-white/5 text-center">
                  Return Home
                </Link>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div 
              key="payment"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl shadow-2xl"
            >
              <div className="p-6 sm:p-8 text-center border-b border-white/10 bg-gradient-to-br from-blue-900/40 to-purple-900/40 relative overflow-hidden">
                {/* Decorative background shapes */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-500/20 blur-[50px] rounded-full" />
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-500/20 blur-[50px] rounded-full" />
                
                <h2 className="text-slate-400 font-medium mb-2 text-xs sm:text-sm uppercase tracking-widest relative z-10">Payment request from</h2>
                <h1 className="text-xl sm:text-2xl font-bold text-white mb-6 relative z-10">@{merchant}</h1>
                
                <div className="text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 drop-shadow-lg relative z-10">
                  ${amount}
                </div>
              </div>
              
              <div className="p-6 sm:p-8 space-y-6 sm:space-y-8">
                {/* Invisible Wallet Status */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-4 bg-blue-500/10 border border-blue-500/20 p-4 rounded-2xl transition-all"
                >
                  <div className="bg-blue-500/20 p-2.5 rounded-xl text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.2)]">
                    <Shield size={20} />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <h4 className="text-sm font-medium text-white">Invisible Wallet</h4>
                    <AnimatePresence mode="wait">
                      {walletLoading ? (
                        <motion.p 
                          key="loading"
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                          className="text-xs text-blue-400 flex items-center gap-1.5 mt-1 font-mono"
                        >
                          <Loader2 size={12} className="animate-spin" /> Provisioning...
                        </motion.p>
                      ) : (
                        <motion.p 
                          key="ready"
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                          className="text-xs text-slate-400 mt-1 truncate font-mono" title={wallet?.address}
                        >
                          Ready: <span className="text-emerald-400">{wallet?.address.substring(0, 12)}...</span>
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>

                {/* QR Code */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-col items-center justify-center p-6 bg-black/40 border border-white/10 rounded-3xl mx-auto w-fit shadow-inner"
                >
                  <div className="bg-white p-3 sm:p-4 rounded-2xl shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                     {paymentUrl ? <QRCodeSVG value={paymentUrl} size={160} /> : <div className="w-[160px] h-[160px] bg-slate-200 animate-pulse rounded-xl" />}
                  </div>
                  <p className="text-slate-400 text-xs mt-4 font-bold uppercase tracking-widest text-center">Scan to Pay</p>
                </motion.div>

                {/* Payment Actions */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="space-y-3 pt-2"
                >
                  <button
                    onClick={() => handlePayment('USDC')}
                    disabled={walletLoading || paymentStatus !== 'idle'}
                    className="group relative w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-medium py-4 rounded-2xl transition-all shadow-lg active:scale-[0.98] flex items-center justify-center gap-2 overflow-hidden border border-white/10"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                    {paymentStatus === 'processing' ? (
                      <><Loader2 size={20} className="animate-spin" /> Processing Gasless Payment...</>
                    ) : (
                      <>Pay with USDC <span className="text-blue-200 text-xs tracking-wider bg-black/20 px-2 py-0.5 rounded ml-2 shadow-inner border border-blue-400/20">Zero Gas</span></>
                    )}
                  </button>
                  
                  <button
                    onClick={() => handlePayment('BTC')}
                    disabled={walletLoading || paymentStatus !== 'idle'}
                    className="w-full bg-white/5 hover:bg-white/10 disabled:opacity-50 border border-white/10 text-white font-medium py-3.5 sm:py-4 rounded-2xl transition-all active:scale-[0.98]"
                  >
                    Pay with BTC
                  </button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
