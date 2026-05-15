import { BrowserMultiFormatReader } from '@zxing/browser'
import { useEffect, useRef, useState } from 'react'
import type { Address } from 'viem'
import { writeContract } from 'viem/actions'
import { walletClient } from '../lib/wallet'
import { publicClient } from '../lib/contracts'
import { abi, CONTRACT_ADDRESS } from '../lib/contracts'

export default function QrCheckIn({ account }: { account: Address }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [status, setStatus] = useState('📷 Đưa QR vào camera')

  useEffect(() => {
  const reader = new BrowserMultiFormatReader()
  let controls: any

  if (!videoRef.current) return

  reader
    .decodeFromVideoDevice(
      undefined,
      videoRef.current,
      async (result, ctrl) => {
        controls = ctrl

        if (result) {
          const ticketId = result.getText()
          setStatus(`📦 Đã quét ticketId = ${ticketId}`)

          try {
            const hash = await writeContract(walletClient, {
              address: CONTRACT_ADDRESS,
              abi,
              functionName: 'checkIn',
              account,
              args: [BigInt(ticketId)],
            })

            await publicClient.waitForTransactionReceipt({ hash })
            setStatus('✅ CHECK-IN THÀNH CÔNG')
          } catch (e: any) {
            setStatus(e?.shortMessage || '❌ CHECK-IN THẤT BẠI')
          }

          // 🛑 DỪNG CAMERA SAU KHI QUÉT
          controls?.stop()
        }
      }
    )
    .catch(console.error)

  return () => {
    controls?.stop()
  }
}, [account])

  return (
    <div>
      <video ref={videoRef} style={{ width: 320 }} />
      <p>{status}</p>
    </div>
  )
}
