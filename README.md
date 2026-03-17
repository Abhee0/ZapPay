# ZapPay – Gasless Crypto Payment Links using Starkzap

ZapPay is a production-ready MVP that allows merchants to generate crypto payment links. Anyone can use these links to pay with BTC or stablecoins (USDC) instantly. It utilizes the **Starkzap SDK** to provide invisible wallets and gasless transactions. No wallet installation or seed phrase is required from the payer.

## Project Overview

- **Frontend:** Next.js (App Router) + TypeScript + TailwindCSS
- **Backend:** Node.js API logic (integrated within Next.js Server actions where necessary)
- **Database:** Supabase (Schema definitions provided in `lib/db.ts`)
- **Web3 SDK:** Starkzap for invisible non-custodial wallets and gas sponsorships
- **Deployment:** Vercel

## Core Features
1. **Payment Link Generator**: Create `/pay/{username}/{amount}` links instantly.
2. **Invisible Wallet Creation**: Automatic wallet provisioning magically happens in the background.
3. **Crypto Payments**: Accept standard crypto defaults like BTC and USDC.
4. **Gasless Transactions**: Uses Starkzap parameters to sponsor gas fees, increasing conversion rates.
5. **Merchant Dashboard**: Simple analytics and metrics for your generated links.
6. **QR Code Generator**: Physical-to-digital bridge for payment scanning.

---

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Abhee0/ZapPay.git
   cd zappay
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file at the root of the project with the following configuration:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run the local development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## Starkzap Integration Explanation

Starkzap simplifies the onboarding of Web3 users by removing the friction typical of crypto payments:

1. **Invisible Wallets:** Rather than prompting a user to download MetaMask or Phantom, the Starkzap SDK spins up a non-custodial session wallet seamlessly in the background as the page loads.
2. **Gasless Sponsorship:** Starkzap's paymaster infrastructure abstracts away network fees from the end-user. The transaction dictates that the fee provider is handled on the backend/relayer level.

### Example Starkzap Integration Code

Here is a snippet showing how ZapPay interfaces with Starkzap to provision a wallet and settle a gasless transaction (`@/lib/starkzap.ts` representation):

```typescript
import { Starkzap } from '@starkzap/sdk';

// 1. Initialize SDK
const starkzap = new Starkzap({ apiKey: process.env.NEXT_PUBLIC_STARKZAP_KEY });

// 2. Create Invisible Wallet
export const createInvisibleWallet = async () => {
  const wallet = await starkzap.wallets.createInvisibleWallet();
  return { address: wallet.address };
};

// 3. Process a Gasless Payment
export const processGaslessPayment = async (amount: number, currency: 'USDC' | 'BTC', recipient: string) => {
  const tx = await starkzap.payments.send({
      to: recipient,
      amount: amount.toString(),
      currency,
      sponsorGas: true // Paymaster handles the gas fees dynamically
  });
  
  return { txHash: tx.hash, status: tx.status };
};
```

---

## Deployment Steps (Vercel)

ZapPay is optimized for Next.js, meaning zero-config deployments with Vercel work flawlessly.

1. Create a [Vercel](https://vercel.com/) account and connect your GitHub repository.
2. Import the `zappay` project.
3. Under **Environment Variables**, add standard variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Click **Deploy**. Vercel will build the `out` configuration and start the Edge/Serverless functions automatically.
