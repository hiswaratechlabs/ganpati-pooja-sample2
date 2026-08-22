export default function Diya({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {/* flame */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-full">
        <div className="animate-flicker">
          <div
            className="mx-auto h-7 w-4 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 50% 70%, #fff3b0 0%, #ffb43a 45%, #ff5e1a 80%, transparent 100%)",
              boxShadow: "0 0 24px 8px rgba(255,150,40,0.7)",
            }}
          />
        </div>
      </div>
      {/* lamp body */}
      <svg viewBox="0 0 80 40" className="h-8 w-16">
        <defs>
          <linearGradient id="diyaG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f5c76b" />
            <stop offset="1" stopColor="#8a4b12" />
          </linearGradient>
        </defs>
        <path d="M2 8 Q40 22 78 8 Q70 38 40 38 Q10 38 2 8 Z" fill="url(#diyaG)" />
        <ellipse cx="40" cy="9" rx="38" ry="6" fill="#5a2a0a" opacity="0.6" />
      </svg>
    </div>
  );
}
