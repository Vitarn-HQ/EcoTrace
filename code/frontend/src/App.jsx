import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Leaf, Globe, Truck, Factory, TreePine, TrendingDown, AlertCircle, CheckCircle, ArrowRight, BarChart3, Package } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [carbonData, setCarbonData] = useState([])
  const [supplyChain, setSupplyChain] = useState([])

  useEffect(() => {
    const generateCarbonData = () => {
      const data = []
      for (let i = 0; i < 12; i++) {
        data.push({
          month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
          emissions: Math.floor(Math.random() * 500 + 800),
          reduction: Math.floor(Math.random() * 100 + 50),
          target: 700
        })
      }
      setCarbonData(data)
    }

    const generateSupplyChain = () => {
      const chain = [
        { stage: 'Raw Materials', location: 'Brazil', emissions: 245, transport: 'Ship', distance: '8,500 km' },
        { stage: 'Manufacturing', location: 'China', emissions: 380, transport: 'Rail', distance: '1,200 km' },
        { stage: 'Assembly', location: 'Vietnam', emissions: 156, transport: 'Truck', distance: '350 km' },
        { stage: 'Distribution', location: 'Singapore', emissions: 89, transport: 'Ship', distance: '2,400 km' },
        { stage: 'Retail', location: 'USA', emissions: 67, transport: 'Truck', distance: '800 km' }
      ]
      setSupplyChain(chain)
    }

    generateCarbonData()
    generateSupplyChain()
  }, [])

  const glassCard = {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '20px'
  }

  const pieData = [
    { name: 'Transport', value: 45, color: '#22c55e' },
    { name: 'Manufacturing', value: 30, color: '#3b82f6' },
    { name: 'Materials', value: 15, color: '#f59e0b' },
    { name: 'Packaging', value: 10, color: '#ef4444' }
  ]

  return (
    <div className="min-h-screen p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gradient-to-br from-green-500 to-teal-600">
              <Leaf className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-teal-500 bg-clip-text text-transparent">
                EcoTrace
              </h1>
              <p className="text-gray-400 text-sm">Supply Chain Carbon Transparency Tracker</p>
            </div>
          </div>
          <div className="flex gap-2">
            {['dashboard', 'supplychain', 'reports'].map(tab => (
              <motion.button
                key={tab}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg capitalize transition-all ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-green-500 to-teal-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {tab}
              </motion.button>
            ))}
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { label: 'Total Emissions', value: '2,847 tCO2e', icon: Globe, color: 'green' },
                  { label: 'Carbon Offset', value: '1,245 tCO2e', icon: TreePine, color: 'teal' },
                  { label: 'Reduction Rate', value: '-18.4%', icon: TrendingDown, color: 'blue' },
                  { label: 'Supply Chain Score', value: 'A-', icon: CheckCircle, color: 'yellow' }
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ scale: 1.05 }}
                    style={glassCard}
                    className="p-6"
                  >
                    <stat.icon className={`w-6 h-6 text-${stat.color}-400 mb-3`} />
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-gray-400 text-sm">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div style={glassCard} className="p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-green-400" />
                    Emissions Trend (12 Months)
                  </h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={carbonData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="month" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip
                        contentStyle={{ background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                      />
                      <Area type="monotone" dataKey="emissions" stroke="#22c55e" fill="#22c55e" fillOpacity={0.3} name="Emissions" />
                      <Line type="monotone" dataKey="target" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" name="Target" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div style={glassCard} className="p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Package className="w-5 h-5 text-green-400" />
                    Emissions by Category
                  </h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex justify-center gap-4 mt-4">
                    {pieData.map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-sm text-gray-400">{item.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div style={glassCard} className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-green-400" />
                  Sustainability Alerts
                </h2>
                <div className="space-y-3">
                  {[
                    { type: 'warning', message: 'Transport emissions exceeded target by 12% in Q3', time: '2 days ago' },
                    { type: 'success', message: 'New supplier with 25% lower carbon footprint onboarded', time: '1 week ago' },
                    { type: 'info', message: 'Carbon offset credits purchased: 500 tCO2e', time: '2 weeks ago' },
                    { type: 'warning', message: 'Packaging waste reduction milestone missed', time: '3 weeks ago' }
                  ].map((alert, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className={`p-4 rounded-xl border flex items-center gap-4 ${
                        alert.type === 'warning' ? 'bg-yellow-500/10 border-yellow-500/30' :
                        alert.type === 'success' ? 'bg-green-500/10 border-green-500/30' :
                        'bg-blue-500/10 border-blue-500/30'
                      }`}
                    >
                      {alert.type === 'warning' && <AlertCircle className="w-5 h-5 text-yellow-400" />}
                      {alert.type === 'success' && <CheckCircle className="w-5 h-5 text-green-400" />}
                      {alert.type === 'info' && <Globe className="w-5 h-5 text-blue-400" />}
                      <div className="flex-1">
                        <p className="font-medium">{alert.message}</p>
                        <p className="text-gray-400 text-sm">{alert.time}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'supplychain' && (
            <motion.div
              key="supplychain"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={glassCard}
              className="p-6"
            >
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Truck className="w-5 h-5 text-green-400" />
                Supply Chain Journey
              </h2>
              <div className="space-y-4">
                {supplyChain.map((stage, i) => (
                  <div key={i} className="relative">
                    <div className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
                          {i === 0 && <Package className="w-6 h-6 text-white" />}
                          {i === 1 && <Factory className="w-6 h-6 text-white" />}
                          {i === 2 && <Truck className="w-6 h-6 text-white" />}
                          {i === 3 && <Globe className="w-6 h-6 text-white" />}
                          {i === 4 && <Leaf className="w-6 h-6 text-white" />}
                        </div>
                        {i < supplyChain.length - 1 && (
                          <div className="w-0.5 h-16 bg-gradient-to-b from-green-500 to-teal-600 my-2" />
                        )}
                      </div>
                      <div className="flex-1 p-4 rounded-xl bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-lg">{stage.stage}</h3>
                          <span className="text-green-400 font-bold">{stage.emissions} tCO2e</span>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-gray-400">Location</p>
                            <p className="font-medium">{stage.location}</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Transport</p>
                            <p className="font-medium">{stage.transport}</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Distance</p>
                            <p className="font-medium">{stage.distance}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'reports' && (
            <motion.div
              key="reports"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={glassCard}
              className="p-6"
            >
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-green-400" />
                Sustainability Reports
              </h2>
              <div className="space-y-4">
                {[
                  { name: 'Q4 2024 Carbon Report', date: 'Dec 31, 2024', status: 'completed', size: '2.4 MB' },
                  { name: 'Supply Chain Audit 2024', date: 'Nov 15, 2024', status: 'completed', size: '5.1 MB' },
                  { name: 'ESG Compliance Report', date: 'Oct 30, 2024', status: 'completed', size: '3.8 MB' },
                  { name: 'Carbon Reduction Plan 2025', date: 'Sep 15, 2024', status: 'in_progress', size: '1.2 MB' }
                ].map((report, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-green-500/20">
                        <Leaf className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="font-semibold">{report.name}</p>
                        <p className="text-gray-400 text-sm">{report.date} • {report.size}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        report.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                        'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {report.status === 'completed' ? 'Completed' : 'In Progress'}
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10"
                      >
                        <ArrowRight className="w-5 h-5 text-gray-400" />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

export default App
