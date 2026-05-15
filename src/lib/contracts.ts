import abiJson from '../abi/EventManager.json'
import { createPublicClient, http } from 'viem'
import { getAddress } from 'viem'
import { sepolia } from 'viem/chains'


export const CONTRACT_ADDRESS = getAddress(
  '0x96fe0f10cE377d584ee23AbA94F7203E7E6b658C'
)

export const abi = abiJson.abi

export const publicClient = createPublicClient({
  chain: sepolia,
  transport: http(import.meta.env.VITE_SEPOLIA_RPC),
})
