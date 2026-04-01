export default function Footer() {
  return (
    <footer className="border-t border-zinc-900 py-10 px-4">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-600">
        <div className="flex items-center gap-2 font-semibold text-zinc-500">
          <span className="text-lg">🔥</span>
          <span>Roast My Landing Page</span>
        </div>
        <p>Built by an indie hacker who&apos;s been roasted enough times to know better.</p>
        <div className="flex items-center gap-5">
          <span className="hover:text-zinc-400 cursor-pointer transition-colors">Privacy</span>
          <span className="hover:text-zinc-400 cursor-pointer transition-colors">Terms</span>
          <a
            href="https://twitter.com/intent/tweet?text=Just+got+my+landing+page+roasted+%F0%9F%94%A5+Try+it+yourself"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-400 transition-colors"
          >
            Share
          </a>
        </div>
      </div>
    </footer>
  );
}
