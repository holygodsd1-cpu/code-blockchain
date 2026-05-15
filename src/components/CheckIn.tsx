import { useState } from 'react'
import { writeContract } from 'viem/actions'
import { publicClient } from '../lib/contracts'
import type { Address } from 'viem'
import { walletClient } from '../lib/wallet'
import { abi, CONTRACT_ADDRESS } from '../lib/contracts'

export default function CheckIn({ account }: { account: Address }) {
  const [ticketId, setTicketId] = useState('')
  const [loading, setLoading] = useState(false)

  const handleCheckIn = async () => {
    if (!ticketId) return alert('❗ Nhập ticketId')

    setLoading(true)
    try {
      const hash = await writeContract(walletClient, {
        address: CONTRACT_ADDRESS,
        abi,
        functionName: 'checkIn',
        account,
        args: [BigInt(ticketId)],
        gas: 200_000n,
      })

      const receipt = await publicClient.waitForTransactionReceipt({ hash })

      if (receipt.status === 'success') {
        alert('✅ Check-in THÀNH CÔNG')
      } else {
        alert('❌ Transaction thất bại')
      }

    } catch (err: any) {
      console.error(err)
      alert(err?.shortMessage || '❌ Check-in thất bại')
    } finally {
      setLoading(false)
    }
  }

  return (
  <div className="border rounded-xl p-5 bg-gray-50">
    <h2 className="text-lg font-semibold mb-4">📍 Check-in vé</h2>

    <input
      className="w-full border rounded-lg px-3 py-2 mb-4"
      placeholder="Ticket ID"
      value={ticketId}
      onChange={(e) => setTicketId(e.target.value)}
      type="number"
    />

    <button
      onClick={handleCheckIn}
      disabled={loading}
      className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
    >
      {loading ? '⏳ Đang check-in...' : 'Check In'}
    </button>
  </div>
)

}
