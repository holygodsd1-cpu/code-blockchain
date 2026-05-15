import { useState } from 'react'
import { writeContract } from 'viem/actions'
import type { Address } from 'viem'
import { walletClient } from '../lib/wallet'
import { publicClient } from '../lib/contracts'
import { abi, CONTRACT_ADDRESS } from '../lib/contracts'

export default function CreateEvent({
  account,
}: {
  account: Address
}) {
  const [adminAddress, setAdminAddress] = useState('')
  const [name, setName] = useState('')
  const [totalTickets, setTotalTickets] = useState('')
  const [loading, setLoading] = useState(false)

  // ================= ADD ADMIN =================
  const handleAddAdmin = async () => {
    try {
      setLoading(true)
      console.log('➕ addAdmin by:', account)

      const hash = await writeContract(walletClient, {
        address: CONTRACT_ADDRESS,
        abi,
        functionName: 'addAdmin',
        account,
        args: [adminAddress as Address],
      })

      console.log('⏳ tx hash:', hash)

      const receipt = await publicClient.waitForTransactionReceipt({ hash })
      console.log('📦 receipt:', receipt)

      if (receipt.status === 'success') {
        alert('✅ Thêm admin thành công')
      } else {
        alert('❌ Transaction reverted (addAdmin)')
      }
    } catch (err: any) {
      console.error('❌ addAdmin error:', err)
      alert(err?.shortMessage || '❌ addAdmin failed')
    } finally {
      setLoading(false)
    }
  }

  // ================= CREATE EVENT =================
  const handleCreateEvent = async () => {
  setLoading(true)

  try {
    console.log("🚀 createEvent by:", account)

    const hash = await writeContract(walletClient, {
    address: CONTRACT_ADDRESS,
    abi,
    functionName: 'createEvent',
    account,
    args: [name, BigInt(totalTickets)],
  })

alert(`🎉 Đã gửi transaction!\nTx hash:\n${hash}`)


    console.log("⏳ tx hash:", hash)

    const receipt = await publicClient.waitForTransactionReceipt({ hash })
    console.log("📦 receipt:", receipt)

    if (receipt.status === 'success') {
      alert('🎉 Tạo event thành công')
    } else {
      alert('❌ Transaction reverted')
    }

  } catch (err: any) {
    console.error("❌ createEvent error:", err)
    alert(
      err?.shortMessage ||
      err?.cause?.shortMessage ||
      '❌ Transaction failed'
    )
  } finally {
    // ✅ DÒNG QUAN TRỌNG NHẤT
    setLoading(false)
  }
}


  return (
    <div style={{ padding: 30 }}>
      <h1>Admin Dashboard</h1>

      <hr />

      <h3>1️⃣ Thêm Admin</h3>
      <input
        placeholder="Địa chỉ ví admin mới"
        value={adminAddress}
        onChange={(e) => setAdminAddress(e.target.value)}
        style={{ width: 400 }}
      />
      <br /><br />
      <button onClick={handleAddAdmin} disabled={loading}>
        Add Admin
      </button>

      <hr />

      <h3>2️⃣ Tạo Event</h3>
      <input
        placeholder="Tên event"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />
      <input
        placeholder="Số vé"
        type="number"
        value={totalTickets}
        onChange={(e) => setTotalTickets(e.target.value)}
      />
      <br /><br />
      <button onClick={handleCreateEvent} disabled={loading}>
        Create Event
      </button>
    </div>
  )
}
