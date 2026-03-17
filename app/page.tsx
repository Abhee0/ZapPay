'use client';

import Link from 'next/link';
import { ArrowRight, Wallet, Zap, Shield } from 'lucide-react';
import { motion, Variants } from 'framer-motion';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center pt-20 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Hero Section */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="text-center max-w-3xl mx-auto space-y-8 relative"
      >
        {/* Subtle glow effect behind the hero */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />

        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4 backdrop-blur-sm">
          <Zap size={14} className="fill-blue-400" />
          <span>Powered by Starkzap</span>
        </motion.div>
        
        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-400">
          Gasless Crypto <br className="hidden md:block" /> Payment Links
        </motion.h1>
        
        <motion.p variants={itemVariants} className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Create payment links in seconds. Your customers can pay with BTC or USDC instantly, with invisible wallets and zero gas fees.
        </motion.p>
        
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link 
            href="/create" 
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-8 py-4 rounded-full text-lg font-medium transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-95 border border-white/10"
          >
            Create Payment Link
            <ArrowRight size={20} />
          </Link>
          <Link 
            href="/dashboard" 
            className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-full text-lg font-medium transition-all hover:scale-[1.02] active:scale-95 backdrop-blur-sm"
          >
            Merchant Dashboard
          </Link>
        </motion.div>
      </motion.div>

      {/* Features Section */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="mt-32 grid md:grid-cols-3 gap-8 max-w-5xl mx-auto relative group/features"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-purple-500/5 blur-3xl -z-10 opacity-50" />
        
        <motion.div variants={itemVariants} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors backdrop-blur-md relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center mb-6 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            <Zap className="text-blue-400" size={28} />
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">Zero Gas Fees</h3>
          <p className="text-slate-400 leading-relaxed">Transactions are sponsored seamlessly using Starkzap, meaning your customers never pay for gas.</p>
        </motion.div>
        
        <motion.div variants={itemVariants} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors backdrop-blur-md relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-6 border border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <Wallet className="text-purple-400" size={28} />
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">Invisible Wallets</h3>
          <p className="text-slate-400 leading-relaxed">No seed phrases or extensions. Wallets are provisioned magically in the background when paying.</p>
        </motion.div>
        
        <motion.div variants={itemVariants} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors backdrop-blur-md relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 flex items-center justify-center mb-6 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <Shield className="text-emerald-400" size={28} />
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">USDC & BTC Ready</h3>
          <p className="text-slate-400 leading-relaxed">Accept the most popular crypto assets out of the box with instant settlement to your treasury.</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
