'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowUpRight, DollarSign, Link as LinkIcon, Activity, Plus } from 'lucide-react';
import { motion, Variants } from 'framer-motion';

// Mock data to demonstrate the dashboard MVP
const MOCK_STATS = {
  totalRevenue: 1250.00,
  activeLinks: 4,
  successRate: 98,
};

const MOCK_LINKS = [
  { id: '1', amount: 50, desc: 'Consulting Hour', clicks: 12, sales: 4 },
  { id: '2', amount: 15, desc: 'Digital Guide', clicks: 84, sales: 22 },
  { id: '3', amount: 100, desc: 'Premium Membership', clicks: 5, sales: 1 },
];

const MOCK_TRANSACTIONS = [
  { id: 'tx-12b', amount: 50, currency: 'USDC', status: 'completed', date: '2 mins ago', hash: '0x3fa...892' },
  { id: 'tx-99c', amount: 15, currency: 'BTC', status: 'completed', date: '1 hour ago', hash: '0xa11...33d' },
  { id: 'tx-45a', amount: 15, currency: 'USDC', status: 'completed', date: '3 hours ago', hash: '0x88c...b21' },
  { id: 'tx-88f', amount: 100, currency: 'USDC', status: 'completed', date: '1 day ago', hash: '0x22d...11a' },
];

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

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8"
      >
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Merchant Dashboard</h1>
          <p className="text-slate-400">Manage your payment links and track revenue.</p>
        </div>
        <Link 
          href="/create" 
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-all shadow-lg active:scale-95 shadow-blue-500/25 hover:shadow-blue-500/40"
        >
          <Plus size={18} />
          New Link
        </Link>
      </motion.div>

      {/* Stats Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
      >
        <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md shadow-xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-emerald-500/20 text-emerald-400 p-3 rounded-xl border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
              <DollarSign size={24} />
            </div>
            <h3 className="text-slate-400 font-medium">Total Revenue</h3>
          </div>
          <div className="text-4xl font-bold text-white">${MOCK_STATS.totalRevenue.toFixed(2)}</div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md shadow-xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-blue-500/20 text-blue-400 p-3 rounded-xl border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
              <LinkIcon size={24} />
            </div>
            <h3 className="text-slate-400 font-medium">Active Links</h3>
          </div>
          <div className="text-4xl font-bold text-white">{MOCK_STATS.activeLinks}</div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md shadow-xl relative overflow-hidden group sm:col-span-2 lg:col-span-1">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-purple-500/20 text-purple-400 p-3 rounded-xl border border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
              <Activity size={24} />
            </div>
            <h3 className="text-slate-400 font-medium">Success Rate</h3>
          </div>
          <div className="text-4xl font-bold text-white">{MOCK_STATS.successRate}%</div>
        </motion.div>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {/* Recent Transactions */}
        <motion.div variants={itemVariants} className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md overflow-hidden flex flex-col shadow-xl">
          <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/20">
            <h2 className="text-xl font-bold text-white">Recent Transactions</h2>
            <button className="text-blue-400 text-sm hover:text-blue-300 font-medium pb-0.5 border-b border-transparent hover:border-blue-400 transition-colors">
              View All
            </button>
          </div>
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[500px]">
              <thead>
                <tr className="bg-black/10 text-slate-400 text-sm">
                  <th className="p-4 font-medium pl-6">Transaction</th>
                  <th className="p-4 font-medium">Amount</th>
                  <th className="p-4 font-medium">Asset</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 pr-6"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {MOCK_TRANSACTIONS.map((tx) => (
                  <tr key={tx.id} className="hover:bg-white/5 transition-colors group">
                    <td className="p-4 pl-6 text-slate-300 font-mono text-sm group-hover:text-blue-200 transition-colors">{tx.hash}</td>
                    <td className="p-4 text-white font-bold">${tx.amount.toFixed(2)}</td>
                    <td className="p-4 text-slate-400">{tx.currency}</td>
                    <td className="p-4">
                      <span className="bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full text-xs font-medium border border-emerald-500/20 whitespace-nowrap">
                        {tx.status}
                      </span>
                    </td>
                    <td className="p-4 text-slate-500 text-sm whitespace-nowrap">{tx.date}</td>
                    <td className="p-4 pr-6 text-right">
                      <button className="text-slate-400 hover:text-white p-1 bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
                        <ArrowUpRight size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Top Payment Links */}
        <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md flex flex-col shadow-xl overflow-hidden">
          <div className="p-6 border-b border-white/10 bg-black/20">
            <h2 className="text-xl font-bold text-white">Top Links</h2>
          </div>
          <div className="space-y-4 flex-1 p-6">
            {MOCK_LINKS.map((link) => (
              <div key={link.id} className="bg-black/40 border border-white/5 rounded-2xl p-4 hover:border-white/10 hover:bg-white/5 transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-white font-medium group-hover:text-blue-400 transition-colors">{link.desc}</h4>
                  <span className="text-emerald-400 font-bold">${link.amount}</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1.5"><Activity size={14} className="text-slate-400" /> {link.clicks} clicks</span>
                  <span className="flex items-center gap-1.5"><DollarSign size={14} className="text-slate-400" /> {link.sales} sales</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
