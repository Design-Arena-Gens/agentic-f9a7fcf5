'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Database, Zap, Plus, Check, Globe, Lock, Unlock, RefreshCw, Sparkles } from 'lucide-react'

type Provider = {
  id: string
  name: string
  logo: string
  connected: boolean
  color: string
  syncEnabled: boolean
}

type KnowledgeItem = {
  id: string
  content: string
  source: string
  timestamp: string
  synced: string[]
}

export default function Home() {
  const [providers, setProviders] = useState<Provider[]>([
    { id: 'openai', name: 'OpenAI', logo: '🤖', connected: false, color: '#10a37f', syncEnabled: false },
    { id: 'anthropic', name: 'Anthropic', logo: '🧠', connected: true, color: '#d97757', syncEnabled: true },
    { id: 'google', name: 'Google AI', logo: '🔵', connected: false, color: '#4285f4', syncEnabled: false },
    { id: 'cohere', name: 'Cohere', logo: '🪐', connected: false, color: '#ff6b6b', syncEnabled: false },
    { id: 'huggingface', name: 'HuggingFace', logo: '🤗', connected: false, color: '#fbbf24', syncEnabled: false },
    { id: 'replicate', name: 'Replicate', logo: '⚡', connected: false, color: '#8b5cf6', syncEnabled: false },
  ])

  const [knowledge, setKnowledge] = useState<KnowledgeItem[]>([
    {
      id: '1',
      content: 'User prefers concise responses without preamble',
      source: 'anthropic',
      timestamp: '2 hours ago',
      synced: ['anthropic']
    },
    {
      id: '2',
      content: 'Project uses Next.js 14 with TypeScript',
      source: 'openai',
      timestamp: '5 hours ago',
      synced: ['anthropic', 'openai']
    },
    {
      id: '3',
      content: 'Breakthrough: Implemented unified knowledge sync protocol',
      source: 'anthropic',
      timestamp: 'Just now',
      synced: ['anthropic']
    }
  ])

  const [newKnowledge, setNewKnowledge] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [activeView, setActiveView] = useState<'overview' | 'providers' | 'knowledge'>('overview')

  const toggleProvider = (id: string) => {
    setProviders(prev => prev.map(p =>
      p.id === id ? { ...p, connected: !p.connected, syncEnabled: !p.connected ? false : p.syncEnabled } : p
    ))
  }

  const toggleSync = (id: string) => {
    setProviders(prev => prev.map(p =>
      p.id === id ? { ...p, syncEnabled: !p.syncEnabled } : p
    ))
  }

  const addKnowledge = () => {
    if (!newKnowledge.trim()) return

    const connectedProviders = providers.filter(p => p.connected && p.syncEnabled).map(p => p.id)
    const newItem: KnowledgeItem = {
      id: Date.now().toString(),
      content: newKnowledge,
      source: connectedProviders[0] || 'manual',
      timestamp: 'Just now',
      synced: connectedProviders
    }

    setKnowledge(prev => [newItem, ...prev])
    setNewKnowledge('')
    setShowAddForm(false)
  }

  const syncKnowledge = (itemId: string) => {
    const connectedProviders = providers.filter(p => p.connected && p.syncEnabled).map(p => p.id)
    setKnowledge(prev => prev.map(item =>
      item.id === itemId ? { ...item, synced: connectedProviders } : item
    ))
  }

  const connectedCount = providers.filter(p => p.connected).length
  const syncedCount = providers.filter(p => p.syncEnabled).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white p-4 md:p-8">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.header
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-12 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="text-5xl"
            >
              🧠
            </motion.div>
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              LLM Control Center
            </h1>
          </div>
          <p className="text-gray-400 text-lg">Unified knowledge base for all your AI agents</p>
          <p className="text-sm text-purple-400 mt-2">Lock it in once, access everywhere. Breakthroughs happen here, available there.</p>
        </motion.header>

        {/* View Toggle */}
        <div className="flex justify-center gap-4 mb-8">
          {(['overview', 'providers', 'knowledge'] as const).map((view) => (
            <motion.button
              key={view}
              onClick={() => setActiveView(view)}
              className={`px-6 py-3 rounded-xl font-semibold capitalize transition-all ${
                activeView === view
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/50'
                  : 'bg-slate-800/50 text-gray-400 hover:bg-slate-700/50'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {view}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Overview */}
          {activeView === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid md:grid-cols-3 gap-6 mb-12"
            >
              <motion.div
                className="gradient-border rounded-2xl p-6 backdrop-blur-sm"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <Globe className="w-8 h-8 text-blue-400" />
                  <h3 className="text-xl font-semibold">Connected</h3>
                </div>
                <p className="text-4xl font-bold text-blue-400">{connectedCount}/{providers.length}</p>
                <p className="text-gray-400 text-sm mt-2">Active providers</p>
              </motion.div>

              <motion.div
                className="gradient-border rounded-2xl p-6 backdrop-blur-sm"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <RefreshCw className="w-8 h-8 text-purple-400" />
                  <h3 className="text-xl font-semibold">Synced</h3>
                </div>
                <p className="text-4xl font-bold text-purple-400">{syncedCount}</p>
                <p className="text-gray-400 text-sm mt-2">2-way sync enabled</p>
              </motion.div>

              <motion.div
                className="gradient-border rounded-2xl p-6 backdrop-blur-sm"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <Database className="w-8 h-8 text-pink-400" />
                  <h3 className="text-xl font-semibold">Knowledge</h3>
                </div>
                <p className="text-4xl font-bold text-pink-400">{knowledge.length}</p>
                <p className="text-gray-400 text-sm mt-2">Locked-in items</p>
              </motion.div>
            </motion.div>
          )}

          {/* Providers View */}
          {activeView === 'providers' && (
            <motion.div
              key="providers"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-12"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold flex items-center gap-3">
                  <Brain className="text-purple-400" />
                  AI Providers
                </h2>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {providers.map((provider, index) => (
                  <motion.div
                    key={provider.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className={`gradient-border rounded-2xl p-6 backdrop-blur-sm transition-all ${
                      provider.connected ? 'ring-2 ring-offset-2 ring-offset-slate-950' : ''
                    }`}
                    style={{ '--ring-color': provider.connected ? provider.color : 'transparent' } as React.CSSProperties}
                    whileHover={{ y: -5 }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-4xl">{provider.logo}</span>
                        <div>
                          <h3 className="font-semibold text-lg">{provider.name}</h3>
                          <p className="text-xs text-gray-400">{provider.id}</p>
                        </div>
                      </div>
                      {provider.connected && <Zap className="text-yellow-400 w-5 h-5 animate-pulse" />}
                    </div>

                    <div className="space-y-3">
                      <motion.button
                        onClick={() => toggleProvider(provider.id)}
                        className={`w-full py-3 rounded-xl font-semibold transition-all ${
                          provider.connected
                            ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                            : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {provider.connected ? (
                          <span className="flex items-center justify-center gap-2">
                            <Check className="w-4 h-4" /> Connected
                          </span>
                        ) : (
                          <span className="flex items-center justify-center gap-2">
                            <Plus className="w-4 h-4" /> Connect
                          </span>
                        )}
                      </motion.button>

                      {provider.connected && (
                        <motion.button
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          onClick={() => toggleSync(provider.id)}
                          className={`w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                            provider.syncEnabled
                              ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white'
                              : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                          }`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {provider.syncEnabled ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                          {provider.syncEnabled ? '2-Way Sync ON' : 'Enable Sync'}
                        </motion.button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Knowledge Base View */}
          {activeView === 'knowledge' && (
            <motion.div
              key="knowledge"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold flex items-center gap-3">
                  <Database className="text-purple-400" />
                  Knowledge Base
                </h2>
                <motion.button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 shadow-lg shadow-purple-500/50"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Plus className="w-5 h-5" /> Lock In Knowledge
                </motion.button>
              </div>

              <AnimatePresence>
                {showAddForm && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="gradient-border rounded-2xl p-6 backdrop-blur-sm mb-6"
                  >
                    <textarea
                      value={newKnowledge}
                      onChange={(e) => setNewKnowledge(e.target.value)}
                      placeholder="Enter knowledge to lock in across all connected providers..."
                      className="w-full bg-slate-800/50 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[100px]"
                    />
                    <div className="flex gap-3 mt-4">
                      <motion.button
                        onClick={addKnowledge}
                        className="bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-2 rounded-lg font-semibold flex-1"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Lock In
                      </motion.button>
                      <motion.button
                        onClick={() => setShowAddForm(false)}
                        className="bg-slate-700 px-6 py-2 rounded-lg font-semibold"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Cancel
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-4">
                {knowledge.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="gradient-border rounded-2xl p-6 backdrop-blur-sm"
                    whileHover={{ x: 5 }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <p className="text-lg mb-2">{item.content}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-400">
                          <span>Source: {providers.find(p => p.id === item.source)?.name || 'Manual'}</span>
                          <span>•</span>
                          <span>{item.timestamp}</span>
                        </div>
                      </div>
                      <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-400">Synced to:</span>
                        <div className="flex gap-1">
                          {item.synced.map(syncId => {
                            const provider = providers.find(p => p.id === syncId)
                            return provider ? (
                              <span key={syncId} className="text-lg" title={provider.name}>
                                {provider.logo}
                              </span>
                            ) : null
                          })}
                        </div>
                        <span className="text-xs text-gray-500">({item.synced.length}/{connectedCount})</span>
                      </div>

                      {item.synced.length < syncedCount && (
                        <motion.button
                          onClick={() => syncKnowledge(item.id)}
                          className="bg-purple-500/20 hover:bg-purple-500/30 px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <RefreshCw className="w-4 h-4" /> Sync All
                        </motion.button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16 text-gray-500 text-sm"
        >
          <p>No more repeating yourself. Lock it in once, access everywhere. 🚀</p>
        </motion.footer>
      </div>
    </div>
  )
}
