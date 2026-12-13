
function BalanceCard({ balance }) {
  const formatRupiah = (number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(number);

  return (
    <section className="balance-card">
      <div className="balance-info">
        <p>Sisa Uang</p>
        <h2>{formatRupiah(balance)}</h2>
      </div>

      <div className="wallet-icon" aria-hidden="true">
        <svg viewBox="0 0 64 64" fill="none">
          <path
            d="M12 18L44 7C47 6 50 8 50 12V18"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <rect
            x="7"
            y="17"
            width="50"
            height="40"
            rx="7"
            fill="currentColor"
          />
          <path
            d="M39 29H59V44H39C34 44 31 41 31 36.5C31 32 34 29 39 29Z"
            fill="#EAF0FB"
          />
          <circle cx="42" cy="36.5" r="2.5" fill="#7B8494" />
        </svg>
      </div>
    </section>
  );
}

export default BalanceCard;
