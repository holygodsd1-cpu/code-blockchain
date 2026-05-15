import { readContract } from 'viem/actions'
import { publicClient, abi, CONTRACT_ADDRESS } from '../lib/contracts'
import { useEffect, useState } from 'react'

type Props = {
  account: `0x${string}` | undefined
}

type TicketRaw = readonly [bigint, `0x${string}`, boolean]

export default function TicketList({ account }: Props) {
  const [tickets, setTickets] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!account) return

    const loadTickets = async () => {
      try {
        setLoading(true)

        const total = await readContract(publicClient, {
          address: CONTRACT_ADDRESS,
          abi,
          functionName: 'ticketCount',
        }) as bigint

        const list = []

        for (let i = 0n; i < total; i++) {
          const ticket = await readContract(publicClient, {
            address: CONTRACT_ADDRESS,
            abi,
            functionName: 'tickets',
            args: [i],
          }) as TicketRaw

          list.push({
            id: i.toString(),
            eventId: ticket[0].toString(),
            owner: ticket[1],
            checkedIn: ticket[2],
          })
        }

        setTickets(list)
      } catch (err) {
        console.error('❌ Load ticket failed:', err)
        setTickets([])
      } finally {
        setLoading(false)
      }
    }

    loadTickets()
  }, [account])

  return (
    <div>
      <h2>🎫 Danh sách vé</h2>
      <div>👛 Ví: {account ?? 'Chưa kết nối'}</div>

      {loading && <p>⏳ Đang tải vé...</p>}

      {!loading && tickets.length === 0 && (
        <p>📭 Chưa có vé nào</p>
      )}

      {tickets.map((t) => (
        <div key={t.id} style={{ border: '1px solid #ccc', margin: 8, padding: 8 }}>
          <div>Ticket ID: {t.id}</div>
          <div>Event ID: {t.eventId}</div>
          <div>Owner: {t.owner}</div>
          <div>Status: {t.checkedIn ? '✅ Đã check-in' : '⏳ Chưa check-in'}</div>
        </div>
      ))}
    </div>
  )
}
