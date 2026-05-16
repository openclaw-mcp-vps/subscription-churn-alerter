export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          For SaaS &amp; Subscription Businesses
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Predict subscription cancellations<br />
          <span className="text-[#58a6ff]">before they happen</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Subscription Churn Alerter analyzes user behavior patterns with ML models to score churn risk and automatically fires retention campaigns — so you keep revenue you would have lost.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $16/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required to explore. Cancel anytime.</p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: '📡', title: 'Connect Your Platform', body: 'Plug in Stripe, Chargebee, or any subscription API in minutes.' },
            { icon: '🧠', title: 'ML Churn Scoring', body: 'Every user gets a live churn-risk score updated on each behavioral event.' },
            { icon: '🚀', title: 'Auto Retention Campaigns', body: 'Trigger emails or webhooks the moment a user crosses your risk threshold.' }
          ].map(({ icon, title, body }) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{icon}</div>
              <h3 className="font-semibold text-white mb-1">{title}</h3>
              <p className="text-sm text-[#8b949e]">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$16</p>
          <p className="text-[#8b949e] text-sm mb-6">/month · billed monthly</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited churn risk scoring',
              'Automated retention campaigns',
              'Email + webhook triggers',
              'Dashboard & analytics',
              'API integrations (Stripe, Chargebee…)',
              'Priority support'
            ].map(f => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does the churn prediction work?',
              a: 'We analyze behavioral signals — login frequency, feature usage, support tickets, and billing events — and run them through an ML model that outputs a 0–100 churn risk score per user, updated in real time.'
            },
            {
              q: 'Which subscription platforms do you support?',
              a: 'We connect to Stripe Billing, Chargebee, Paddle, and any platform with a REST API or webhook. Setup takes under 10 minutes with our guided integration wizard.'
            },
            {
              q: 'Can I customize when retention campaigns fire?',
              a: 'Yes. You set the risk threshold, choose the campaign type (email sequence, Slack alert, or custom webhook), and define the timing. Full control, no code required.'
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Subscription Churn Alerter. All rights reserved.
      </footer>
    </main>
  )
}
