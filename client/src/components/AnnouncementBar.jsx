export default function AnnouncementBar() {
  const messages = Array(8).fill(
    "Free Metro Manila shipping on all orders above ₱1,500"
  );

  return (
    <div className="bg-[#FFF5F7] text-[#3B2314] text-[11px] font-medium py-1.5 overflow-hidden border-b border-[#3B2314]/10">
      <div className="flex whitespace-nowrap animate-marquee">
        {messages.map((msg, idx) => (
          <span key={idx} className="mx-8 tracking-wide">
            {msg}
          </span>
        ))}
        {messages.map((msg, idx) => (
          <span key={`dup-${idx}`} className="mx-8 tracking-wide">
            {msg}
          </span>
        ))}
      </div>
    </div>
  );
}