import { createWalletClient, custom } from 'viem'
import { sepolia } from 'viem/chains'

if (!window.ethereum) {
  throw new Error('MetaMask not installed')
}

export const walletClient = createWalletClient({
  chain: sepolia,
  transport: custom(window.ethereum),
})

export async function connectWallet() {
  const [account] = await walletClient.requestAddresses()
  console.log("👉 Account đang dùng:", account)
  return account
}
