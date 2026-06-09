export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          For Product Teams
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Auto-generate changelogs from{" "}
          <span className="text-[#58a6ff]">feature flag deployments</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          FlagLog connects to LaunchDarkly, Split, and other providers via webhooks. When a flag goes live in production, a polished user-facing changelog entry is created automatically — no manual writing required.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Get Started — $18/mo
        </a>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-[#8b949e]">
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <div className="text-2xl mb-2">🚩</div>
            <div className="font-medium text-[#c9d1d9] mb-1">Flag-to-Changelog Mapping</div>
            <div>Define templates per flag so every release tells the right story.</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <div className="text-2xl mb-2">⚡</div>
            <div className="font-medium text-[#c9d1d9] mb-1">Instant Webhook Sync</div>
            <div>Entries publish the moment a flag is enabled in production.</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <div className="text-2xl mb-2">📋</div>
            <div className="font-medium text-[#c9d1d9] mb-1">Public Changelog Page</div>
            <div>A hosted, embeddable changelog your users will actually read.</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 text-center">
          <div className="text-sm text-[#58a6ff] uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$18</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited flag mappings</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> LaunchDarkly, Split &amp; more</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Hosted public changelog page</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Embeddable widget</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Webhook &amp; API access</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Email digest for subscribers</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Start Free Trial
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <div className="font-semibold text-white mb-2">Which feature flag providers are supported?</div>
            <div className="text-[#8b949e] text-sm">FlagLog supports LaunchDarkly and Split out of the box via webhooks. Any provider that can send an HTTP webhook on flag state changes can be connected using the generic webhook endpoint.</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <div className="font-semibold text-white mb-2">How does the changelog get generated?</div>
            <div className="text-[#8b949e] text-sm">You create a template for each flag in the dashboard — title, description, and category. When the flag is enabled in production, FlagLog publishes the entry automatically using your template.</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <div className="font-semibold text-white mb-2">Can I embed the changelog on my own site?</div>
            <div className="text-[#8b949e] text-sm">Yes. Every account gets a hosted changelog page and a JavaScript widget you can embed anywhere with a single script tag. Custom domains are also supported.</div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} FlagLog. All rights reserved.
      </footer>
    </main>
  );
}
