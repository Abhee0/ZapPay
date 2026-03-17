'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Link as LinkIcon, Copy, CheckCircle2 } from 'lucide-react';
import { supabase } from '@/lib/db';
import { motion, AnimatePresence } from 'framer-motion';

export default function CreatePaymentLink() {
  const router = useRouter();
  const [merchant, setMerchant] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Create a unique ID for the link
      const linkId = crypto.randomUUID();
      
      // Try to save to Supabase (will fail gracefully if not configured)
      await supabase.from('links').insert([
        { id: linkId, merchant, amount: parseFloat(amount), description }
      ]);

      // Generate the URL (in real app, this might just be the domain)
      const domain = typeof window !== 'undefined' ? window.location.origin : 'https://zap.link';
      const url = `${domain}/pay/${encodeURIComponent(merchant)}/${encodeURIComponent(amount)}`;
      
      setGeneratedLink(url);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 py-12 relative overflow-hidden">
      {/* Background blobs for modern effect */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 blur-[100px] rounded-full pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <motion.div 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-lg shadow-blue-500/20 border border-white/10"
          >
            <LinkIcon size={32} className="text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-white mb-2">Create Link</h1>
          <p className="text-slate-400">Generate a gasless payment link in seconds.</p>
        </div>

        <AnimatePresence mode="wait">
          {!generatedLink ? (
            <motion.form 
              key="form"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onSubmit={handleCreate} 
              className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl space-y-6"
            >
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2 ml-1">Merchant Handle</label>
                  <div className="relative group">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors">@</span>
                    <input
                      required
                      type="text"
                      value={merchant}
                      onChange={(e) => setMerchant(e.target.value)}
                      placeholder="satoshi"
                      className="w-full bg-black/40 border border-white/10 rounded-2xl py-3.5 pl-10 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all hover:bg-black/60"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2 ml-1">Amount (USD)</label>
                  <div className="relative group">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors">$</span>
                    <input
                      required
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="10.00"
                      className="w-full bg-black/40 border border-white/10 rounded-2xl py-3.5 pl-10 pr-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all hover:bg-black/60"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2 ml-1">Description (Optional)</label>
                  <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Pizza slice 🍕"
                    className="w-full bg-black/40 border border-white/10 rounded-2xl py-3.5 px-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all hover:bg-black/60"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group relative w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-medium py-4 rounded-2xl transition-all shadow-lg shadow-blue-500/25 active:scale-[0.98] flex justify-center items-center overflow-hidden border border-white/5"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  'Generate Link'
                )}
              </button>
            </motion.form>
          ) : (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl text-center shadow-2xl"
            >
              <motion.div 
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full mx-auto flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(16,185,129,0.2)] border border-emerald-500/20"
              >
                <CheckCircle2 size={40} />
              </motion.div>
              <h2 className="text-2xl font-bold text-white mb-2">Link Generated!</h2>
              <p className="text-slate-400 mb-8">Ready to share and receive payments.</p>
              
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8">
                <input 
                  readOnly 
                  value={generatedLink}
                  className="flex-1 bg-black/40 border border-white/10 rounded-2xl py-4 px-4 text-slate-300 focus:outline-none w-full sm:w-auto text-sm"
                />
                <button 
                  onClick={copyToClipboard}
                  className="bg-white/10 hover:bg-white/20 w-full sm:w-auto p-4 rounded-2xl transition-colors text-white flex justify-center items-center gap-2 group border border-white/5"
                  title="Copy to clipboard"
                >
                  {copied ? (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-2 text-emerald-400">
                      <CheckCircle2 size={20} /> <span className="sm:hidden font-medium">Copied!</span>
                    </motion.div>
                  ) : (
                    <motion.div className="flex items-center gap-2 group-hover:scale-110 transition-transform">
                      <Copy size={20} /> <span className="sm:hidden font-medium">Copy Link</span>
                    </motion.div>
                  )}
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setGeneratedLink('')}
                  className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium py-3.5 rounded-2xl transition-all active:scale-[0.98]"
                >
                  Create Another
                </button>
                <button
                  onClick={() => router.push(`/pay/${merchant}/${amount}`)}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 border border-white/10 text-white font-medium py-3.5 rounded-2xl transition-all shadow-lg active:scale-[0.98]"
                >
                  Visit Link
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
