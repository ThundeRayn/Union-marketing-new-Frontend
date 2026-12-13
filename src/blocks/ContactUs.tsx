import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { NativeSelect } from "@/components/ui/native-select"
import { useState } from "react"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"

const ContactUs = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [agreedToSms, setAgreedToSms] = useState(false)
  const { ref, isVisible } = useScrollAnimation(0.05)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())

    setStatus('loading')
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error ?? 'Failed to send')
      setStatus('success')
      form.reset()
      setAgreedToTerms(false)
      setAgreedToSms(false)
      setTimeout(() => setStatus('idle'), 4000)
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  return (
    <div
      ref={ref}
      className="relative py-20 px-6 md:px-8 bg-cover bg-center parallax-bg"
      style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1435575653489-b0873ec954e2?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)' }}
    >
      <div className="absolute inset-0 bg-black/40" />
      {status === 'success' && (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-[slideDownFadeIn_0.3s_ease-out]">
          Message sent! Check your inbox for a confirmation.
        </div>
      )}
      {status === 'error' && (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg animate-[slideDownFadeIn_0.3s_ease-out]">
          {errorMessage}
        </div>
      )}

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Gold accent line */}
        <div
          className={`w-12 h-px bg-(--color-primary) mb-8 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 w-12' : 'opacity-0 w-0'
          }`}
        />

        {/* Heading */}
        <h2
          className={`font-serif font-normal text-3xl md:text-5xl text-white mb-3 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          Get In Touch
        </h2>
        <p
          className={`text-xs tracking-[0.2em] uppercase text-white/50 mb-12 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{
            fontFamily: "'Staatliches', sans-serif",
            transitionDelay: '200ms',
          }}
        >
          We&rsquo;d love to connect with you
        </p>

        {/* Form */}
        <form
          className={`space-y-6 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '400ms' }}
          onSubmit={handleSubmit}
        >
          {/* Row 1: Name + Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="input-animated relative">
              <Input
                type="text"
                name="fullName"
                placeholder="Full Name"
                className="shadow-none bg-transparent border-0 border-b border-white/30 rounded-none h-12 text-white placeholder:text-white/40 focus-visible:ring-0 focus-visible:border-(--color-primary)"
                required
              />
            </div>
            <div className="input-animated relative">
              <Input
                type="tel"
                name="phone"
                placeholder="Phone"
                className="shadow-none bg-transparent border-0 border-b border-white/30 rounded-none h-12 text-white placeholder:text-white/40 focus-visible:ring-0 focus-visible:border-(--color-primary)"
                required
              />
            </div>
          </div>

          {/* Row 2: Email + Realtor */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="input-animated relative">
              <Input
                type="email"
                name="email"
                placeholder="Email"
                className="shadow-none bg-transparent border-0 border-b border-white/30 rounded-none h-12 text-white placeholder:text-white/40 focus-visible:ring-0 focus-visible:border-(--color-primary)"
                required
              />
            </div>
            <div className="input-animated relative">
              <NativeSelect
                name="realtor"
                className="shadow-none bg-transparent border-0 border-b border-white/30 rounded-none h-12 text-white focus-visible:ring-0 focus-visible:border-(--color-primary)"
                required
              >
                <option value="yes" className="bg-black text-white">I'm a Realtor</option>
                <option value="no" className="bg-black text-white">I'm not a Realtor</option>
              </NativeSelect>
            </div>
          </div>

          {/* Row 3: Message */}
          <div className="input-animated relative">
            <Textarea
              name="message"
              rows={4}
              placeholder="Message"
              className="shadow-none bg-transparent border-0 border-b border-white/30 rounded-none min-h-[100px] text-white placeholder:text-white/40 focus-visible:ring-0 focus-visible:border-(--color-primary)"
              required
            />
          </div>

          {/* Terms */}
          <label className="flex items-start gap-2.5 text-xs text-white/50 cursor-pointer">
            <input
              type="checkbox"
              checked={agreedToTerms}
              onChange={e => setAgreedToTerms(e.target.checked)}
              required
              className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-(--color-primary)"
            />
            <span>
              I agree to the{' '}
              <a
                href="/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="text-(--color-primary) hover:text-white transition-colors duration-300 underline"
              >
                Terms and Conditions
              </a>
            </span>
          </label>

          {/* SMS Consent */}
          <label className="flex items-start gap-2.5 text-xs text-white/50 cursor-pointer">
            <input
              type="checkbox"
              checked={agreedToSms}
              onChange={e => setAgreedToSms(e.target.checked)}
              className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-(--color-primary)"
            />
            <span>
              I agree to receive recurring marketing texts from Union Marketing Realty Inc. about new home releases, open houses and broker events at the mobile number provided. Up to 4 marketing messages per month. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is optional and is not a condition of purchase, registration or inquiry. See our{' '}
              <a
                href="/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="text-(--color-primary) hover:text-white transition-colors duration-300 underline"
              >
                SMS Terms and Conditions
              </a>
              {' '}and{' '}
              <a
                href="/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-(--color-primary) hover:text-white transition-colors duration-300 underline"
              >
                Privacy Policy
              </a>
              .
            </span>
          </label>

          {/* Submit */}
          <div className="pt-2">
            <Button
              type="submit"
              variant="union"
              size="union"
              disabled={status === 'loading'}
              className="bg-(--color-theme-light) text-black hover:bg-(--color-secondary) hover:text-white disabled:opacity-60"
            >
              {status === 'loading' ? 'SENDING...' : 'SEND MESSAGE'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ContactUs
