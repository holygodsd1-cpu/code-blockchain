import { useEffect, useState } from 'react'
import { publicClient } from '../lib/contracts'
import { abi, CONTRACT_ADDRESS } from '../lib/contracts'

type EventInfo = {
  name: string
  totalTickets: bigint
  active: boolean
}


export default function EventList() {
  const [events, setEvents] = useState<EventInfo[]>([])
  const [loading, setLoading] = useState(false)

  const loadEvents = async () => {
    try {
      setLoading(true)

      // 1️⃣ lấy số lượng event
      const count = await publicClient.readContract({
        address: CONTRACT_ADDRESS,
        abi,
        functionName: 'eventCount',
      }) as bigint

      const list: EventInfo[] = []

      // 2️⃣ đọc từng event
      for (let i = 0; i < Number(count); i++) {
  const raw = await publicClient.readContract({
    address: CONTRACT_ADDRESS,
    abi,
    functionName: 'events',
    args: [BigInt(i)],
  }) as readonly [string, bigint, boolean]

  list.push({
    name: raw[0],
    totalTickets: raw[1],
    active: raw[2],
  })
}


      setEvents(list)
    } catch (err) {
      console.error('❌ Load events error:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadEvents()
  }, [])

  return (
  <div className="border rounded-xl p-5 bg-gray-50">
    <h2 className="text-xl font-semibold mb-4">📋 Danh sách Event</h2>

    {loading && <p>⏳ Đang tải...</p>}
    {!loading && events.length === 0 && <p>Chưa có event nào</p>}

    {!loading && events.length > 0 && (
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-indigo-600 text-white">
              <th className="p-2">ID</th>
              <th className="p-2">Tên Event</th>
              <th className="p-2">Số vé</th>
              <th className="p-2">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {events.map((e, index) => (
              <tr key={index} className="border-b hover:bg-gray-100">
                <td className="p-2 text-center">{index}</td>
                <td className="p-2">{e.name}</td>
                <td className="p-2 text-center">
                  {e.totalTickets.toString()}
                </td>
                <td className="p-2 text-center">
                  {e.active ? '🟢 Active' : '🔴 Closed'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </div>
)
  
}
