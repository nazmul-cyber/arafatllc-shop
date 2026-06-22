import { CreditCard, Smartphone } from 'lucide-react'

export type DigitalPaymentId = 'card' | 'applepay' | 'googlepay' | 'cod'

type Props = {
  value: DigitalPaymentId
  onChange: (id: DigitalPaymentId) => void
}

const DIGITAL: { id: DigitalPaymentId; title: string; desc: string }[] = [
  { id: 'card', title: 'Credit / Debit Card', desc: 'Visa, Mastercard, Amex & Discover' },
  { id: 'applepay', title: 'Apple Pay', desc: 'Pay securely with Apple Pay' },
  { id: 'googlepay', title: 'Google Pay', desc: 'Fast checkout with Google Pay' },
]

export default function DigitalPaymentOptions({ value, onChange }: Props) {
  return (
    <div className="space-y-3">
      {DIGITAL.map((m) => (
        <label
          key={m.id}
          className={`flex cursor-pointer items-start gap-4 border-2 p-4 transition-colors ${
            value === m.id ? 'border-burgundy bg-burgundy/5' : 'border-silver/30 bg-white hover:border-silver/50'
          }`}
        >
          <div className={`flex h-11 w-11 shrink-0 items-center justify-center ${value === m.id ? 'bg-burgundy text-white' : 'bg-cream text-silver'}`}>
            {m.id === 'card' ? <CreditCard className="h-5 w-5" /> : <Smartphone className="h-5 w-5" />}
          </div>
          <div className="flex-1">
            <p className="font-medium text-luxury-black tracking-wider uppercase text-sm">{m.title}</p>
            <p className="mt-1 text-sm text-silver">{m.desc}</p>
          </div>
          <input type="radio" name="payment" checked={value === m.id} onChange={() => onChange(m.id)} className="mt-1 accent-burgundy" />
        </label>
      ))}

      <label className={`relative flex cursor-pointer items-start gap-4 border-2 p-4 ${value === 'cod' ? 'border-burgundy/50 bg-burgundy/5' : 'border-silver/30 bg-white'}`}>
        <span className="absolute -top-2.5 right-4 bg-burgundy px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white">Also available</span>
        <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-burgundy text-white text-xs font-bold">COD</div>
        <div className="flex-1">
          <p className="font-medium text-luxury-black tracking-wider uppercase text-sm">Cash on Delivery</p>
          <p className="mt-1 text-sm text-silver">Pay in cash when your order arrives</p>
        </div>
        <input type="radio" name="payment" checked={value === 'cod'} onChange={() => onChange('cod')} className="mt-1 accent-burgundy" />
      </label>

      <div className="flex flex-wrap items-center gap-2 pt-2">
        <span className="bg-luxury-black px-2.5 py-1 text-[10px] font-bold tracking-wide text-white">VISA</span>
        <span className="bg-red-700 px-2.5 py-1 text-[10px] font-bold tracking-wide text-white">MC</span>
        <span className="bg-blue-800 px-2.5 py-1 text-[10px] font-bold tracking-wide text-white">AMEX</span>
        <span className="bg-black px-2.5 py-1 text-[10px] font-bold tracking-wide text-white"> Apple Pay</span>
        <span className="border border-silver/40 bg-white px-2.5 py-1 text-[10px] font-bold tracking-wide text-luxury-black">G Pay</span>
      </div>
    </div>
  )
}