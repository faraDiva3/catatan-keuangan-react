
const menus = [
  { name: "Beranda", icon: "home" },
  { name: "Transaksi", icon: "transaction" },
  { name: "Anggaran", icon: "budget" },
  { name: "Riwayat", icon: "history" },
];

function MenuIcon({ icon }) {
  if (icon === "home") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M3 10.5L12 3L21 10.5V21H14.5V14.5H9.5V21H3V10.5Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (icon === "transaction") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 3V21M3 12H21"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (icon === "budget") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M11 2.5V13H21.5C21.5 7.2 16.8 2.5 11 2.5Z"
          fill="currentColor"
        />
        <path
          d="M9 4.5C4.5 5.4 2 9 2 13.5C2 18.2 5.8 22 10.5 22C15 22 18.6 19.2 19.5 15H9V4.5Z"
          fill="currentColor"
        />
        <path
          d="M13 15H21.5C21 17.3 19.8 19.2 18 20.5L13 15Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (icon === "history") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="5" rx="1.5" fill="currentColor" />
        <rect x="3" y="9.5" width="18" height="5" rx="1.5" fill="currentColor" />
        <rect x="3" y="16" width="18" height="5" rx="1.5" fill="currentColor" />
        <path d="M8 3V21M8 9.5V14.5M8 16V21" stroke="#FFFFFF" strokeWidth="1" />
      </svg>
    );
  }

  return null;
}

function BottomNavigation({ activeMenu, onChangeMenu }) {
  return (
    <nav className="bottom-nav" aria-label="Navigasi utama">
      {menus.map((menu) => (
        <button
          type="button"
          key={menu.name}
          className={`nav-item ${
            activeMenu === menu.name ? "active" : ""
          }`}
          onClick={() => onChangeMenu(menu.name)}
          aria-current={activeMenu === menu.name ? "page" : undefined}
        >
          <span className="nav-icon">
            <MenuIcon icon={menu.icon} />
          </span>

          <span className="nav-label">{menu.name}</span>
        </button>
      ))}
    </nav>
  );
}

export default BottomNavigation;
