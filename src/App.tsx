import { useState } from 'react'
import type { Address } from 'viem'

import { walletClient } from './lib/wallet'

import CreateEvent from './components/CreateEvent'
import EventList from './components/EventList'
import TicketList from './components/TicketList'
import MintTicket from './components/MintTicket'
import CheckIn from './components/CheckIn'
import QrCheckIn from './components/QrCheckIn'

function App() {
  const [account, setAccount] = useState<Address | null>(null)

  const connectWallet = async () => {
    const [addr] = await walletClient.requestAddresses()
    setAccount(addr as Address)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700 text-white">
      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-3xl font-bold">🎟 Event Ticket System</h1>

          <button
            onClick={connectWallet}
            className="bg-white text-indigo-600 px-4 py-2 rounded-xl font-semibold hover:bg-gray-100 transition"
          >
            {account ? '✅ Wallet Connected' : '🔌 Connect Wallet'}
          </button>
        </div>

        {/* WALLET INFO */}
        <div className="mb-8 bg-white/10 backdrop-blur rounded-xl p-4">
          <p className="text-sm">
            👛 Wallet:{' '}
            <span className="font-mono">
              {account ?? 'Chưa connect'}
            </span>
          </p>
        </div>

        {!account && (
          <div className="text-center mt-20 text-lg opacity-80">
            ⚠️ Vui lòng connect ví để sử dụng hệ thống
          </div>
        )}

        {account && (
          <div className="space-y-12">

            {/* ADMIN PANEL */}
            <section className="bg-white text-gray-800 rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl font-bold mb-6">🎯 Admin Panel</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <CreateEvent account={account} />
                <MintTicket account={account} />
              </div>

              <div className="mt-8">
                <EventList />
              </div>
            </section>

            {/* TICKET LIST */}
            <section className="bg-white text-gray-800 rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl font-bold mb-6">🎫 Danh sách vé</h2>
              <TicketList account={account} />
            </section>

            {/* CHECK-IN */}
            <section className="bg-white text-gray-800 rounded-2xl shadow-xl p-6">
              <h2 className="text-2xl font-bold mb-6">📍 Check-in</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <CheckIn account={account} />
                <QrCheckIn account={account} />
              </div>
            </section>

          </div>
        )}
      </div>
    </div>
  )
}

export default App
