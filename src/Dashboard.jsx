import { useState } from "react";

import BalanceCard from "./components/BalanceCard";
import SummaryCard from "./components/SummaryCard";
import CategoryList from "./components/CategoryList";
import BottomNavigation from "./components/BottomNavigation";

const categories = [
  {
    id: 1,
    name: "Makanan",
    percent: 40,
    color: "#9BA2AE",
  },
  {
    id: 2,
    name: "Transportasi",
    percent: 25,
    color: "#D5D9E0",
  },
  {
    id: 3,
    name: "Lainnya",
    percent: 35,
    color: "#6D7585",
  },
];

function Dashboard() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [activeMenu, setActiveMenu] = useState("Beranda");

  return (
    <div className="app-container">
      <div className="status-bar">
        <span className="status-time">1:45</span>

        <div className="status-icons">
          {/* Sinyal jaringan */}
          <svg viewBox="0 0 18 16" aria-label="Sinyal jaringan">
            <rect x="1" y="9" width="3" height="6" rx="1" fill="currentColor" />
            <rect x="6" y="6" width="3" height="9" rx="1" fill="currentColor" />
            <rect
              x="11"
              y="3"
              width="3"
              height="12"
              rx="1"
              fill="currentColor"
            />
            <rect
              x="16"
              y="0"
              width="2"
              height="15"
              rx="1"
              fill="currentColor"
            />
          </svg>

          {/* Wi-Fi */}
          <svg viewBox="0 0 20 16" aria-label="Wi-Fi">
            <path
              d="M1 5C6 -0.2 14 -0.2 19 5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M4 8C7.5 4.8 12.5 4.8 16 8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M7.5 11C9 9.7 11 9.7 12.5 11"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="10" cy="14" r="1.3" fill="currentColor" />
          </svg>

          {/* Baterai */}
          <svg viewBox="0 0 27 15" aria-label="Baterai">
            <rect
              x="1"
              y="1"
              width="22"
              height="13"
              rx="3"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
            />
            <rect
              x="3.5"
              y="3.5"
              width="16"
              height="8"
              rx="1.5"
              fill="currentColor"
            />
            <path
              d="M25 5V10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <header className="header">
        <h1>Catatan Keuangan</h1>

        <button
          type="button"
          className="notification-button"
          aria-label="Notifikasi"
        >
          ♧
        </button>
      </header>

      <main className="dashboard">
        <BalanceCard balance={550000} />

        <div className="summary-container">
          <SummaryCard title="Pemasukan" amount={6500000} type="income" />

          <SummaryCard title="Pengeluaran" amount={1500000} type="expense" />
        </div>

        <CategoryList
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <button
          type="button"
          className="add-button"
          onClick={() => setActiveMenu("Transaksi")}
        >
          <span>＋</span>
          Tambah Transaksi
        </button>
      </main>

      <BottomNavigation activeMenu={activeMenu} onChangeMenu={setActiveMenu} />
    </div>
  );
}

export default Dashboard;
