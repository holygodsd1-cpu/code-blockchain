import { writeContract } from 'viem/actions'
import type { Address } from 'viem'
import { isAddress } from 'viem'
import { walletClient } from '../lib/wallet'
import { publicClient } from '../lib/contracts'
import { useState } from 'react'
import { abi, CONTRACT_ADDRESS } from '../lib/contracts'

export default function MintTicket({ account }: { account: Address }) {
  const [eventId, setEventId] = useState('')
  const [to, setTo] = useState('')

  const handleMint = async () => {
    if (!eventId || !to) {
      alert('❗ Vui lòng nhập đầy đủ Event ID và địa chỉ')
      return
    }

    if (!isAddress(to)) {
      alert('❌ Địa chỉ ví không hợp lệ')
      return
    }

    try {
      const hash = await writeContract(walletClient, {
  address: CONTRACT_ADDRESS,
  abi,
  functionName: 'mintTicket',
  account,
  args: [
    BigInt(eventId),
    to as Address,
  ],
  gas: 300_000n, // 👈 ghi trực tiếp như này
})


      const receipt = await publicClient.waitForTransactionReceipt({ hash })

      if (receipt.status === 'success') {
        alert('🎫 Mint vé thành công')
      }
    } catch (err: any) {
      console.error(err)
      alert(err?.shortMessage || '❌ Mint vé thất bại')
    }
  }

  return (
  <div className="border rounded-xl p-5 bg-gray-50">
    <h3 className="text-lg font-semibold mb-4">🎫 Mint Ticket</h3>

    <input
      className="w-full border rounded-lg px-3 py-2 mb-3"
      placeholder="Event ID (vd: 0)"
      value={eventId}
      onChange={(e) => setEventId(e.target.value)}
    />

    <input
      className="w-full border rounded-lg px-3 py-2 mb-4"
      placeholder="Địa chỉ nhận vé"
      value={to}
      onChange={(e) => setTo(e.target.value)}
    />

    <button
      onClick={handleMint}
      className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
    >
      Mint Ticket
    </button>
  </div>
)

}
