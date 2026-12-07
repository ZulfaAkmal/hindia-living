import { NavLink } from "react-router-dom";
import "css/navbar.css";
import logo from "assets/hindia-living.jpeg";
import { useNavbar } from "hooks/useNavbar";

const mainNavItems = [
  { label: "Home", to: "/" },
  { label: "Journal", to: "/journal" },
  { label: "About", to: "/about" },
];

const collectionItems = [
  { label: "All Collection", to: "/collection" },
  { label: "Living Room", to: "/collection/living-room" },
  { label: "Dining Room", to: "/collection/dining-room" },
  { label: "Bedroom", to: "/collection/bedroom" },
];

const roomItems = [
  { label: "Living", to: "/spaces/living" },
  { label: "Dining", to: "/spaces/dining" },
  { label: "Bedroom", to: "/spaces/bedroom" },
  { label: "Workspace", to: "/spaces/workspace" },
];

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16L21 21" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.5 8.5h11l1 12h-13l1-12Z" />
      <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.8 8.8c0 5-8.8 10-8.8 10s-8.8-5-8.8-10A4.6 4.6 0 0 1 8 4.2c1.2 0 2.4.5 4 2 1.6-1.5 2.8-2 4-2a4.6 4.6 0 0 1 4.8 4.6Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 19L19 5" />
      <path d="M8 5h11v11" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m7 10 5 5 5-5" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className={`menu-icon ${open ? "open" : ""}`}>
      <span />
      <span />
    </span>
  );
}

function Navbar() {
  const {
    activeMenu,
    mobileOpen,
    mobileCollectionOpen,
    mobileRoomsOpen,
    searchOpen,

    toggleDesktopMenu,
    toggleMobileCollection,
    toggleMobileRooms,
    toggleMobile,
    toggleSearch,

    closeMenus,
    closeMobile,
    closeSearch,
  } = useNavbar();

  return (
    <header className="navbar-shell">
      <div className="navbar-utility hidden lg:block">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 lg:px-8">
          <div className="utility-left">
            <span>Designed for modern living</span>
          </div>

          <div className="utility-right">
            <NavLink to="/showroom">Showroom</NavLink>
            <NavLink to="/trade">Trade Program</NavLink>
            <NavLink to="/shipping">Delivery & Care</NavLink>
          </div>
        </div>
      </div>

      <div className="navbar-main">
        <div className="mx-auto flex h-full w-full max-w-7xl items-center px-5 lg:px-8">
          <NavLink
            to="/"
            className="navbar-logo"
            onClick={closeMobile}
          >
            <img
              src={logo}
              alt="Hindia Living"
              className="navbar-logo-image"
            />

            <span className="logo-main">Hindia</span>
            <span className="logo-secondary">Living</span>
          </NavLink>

          <nav
            className="desktop-navigation hidden lg:flex"
            aria-label="Primary navigation"
          >
            <NavLink
              to="/"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              Home
            </NavLink>

            <div className="nav-dropdown">
              <button
                type="button"
                className={`nav-link ${
                  activeMenu === "collection" ? "active" : ""
                }`}
                aria-expanded={activeMenu === "collection"}
                onClick={() => toggleDesktopMenu("collection")}
              >
                <span>Collections</span>

                <span className="nav-chevron">
                  <ChevronIcon />
                </span>
              </button>

              <div
                className={`nav-panel ${
                  activeMenu === "collection" ? "show" : ""
                }`}
              >
                <div className="nav-panel-feature">
                  <span className="panel-index">01</span>
                  <span className="panel-eyebrow">COLLECTIONS</span>

                  <h3>Considered pieces, made to stay.</h3>

                  <p>
                    Timeless furniture designed around comfort, material, and
                    everyday rituals.
                  </p>

                  <NavLink
                    to="/collection"
                    onClick={closeMenus}
                    className="panel-feature-link"
                  >
                    View all collections
                    <ArrowIcon />
                  </NavLink>
                </div>

                <div className="nav-panel-links">
                  {collectionItems.map((item, index) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={closeMenus}
                      className="panel-link"
                    >
                      <span className="panel-number">0{index + 1}</span>
                      <span>{item.label}</span>
                      <ArrowIcon />
                    </NavLink>
                  ))}
                </div>
              </div>
            </div>

            <div className="nav-dropdown">
              <button
                type="button"
                className={`nav-link ${
                  activeMenu === "rooms" ? "active" : ""
                }`}
                aria-expanded={activeMenu === "rooms"}
                onClick={() => toggleDesktopMenu("rooms")}
              >
                <span>Spaces</span>

                <span className="nav-chevron">
                  <ChevronIcon />
                </span>
              </button>

              <div
                className={`nav-panel nav-panel-small ${
                  activeMenu === "rooms" ? "show" : ""
                }`}
              >
                <div className="nav-panel-links">
                  {roomItems.map((item, index) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={closeMenus}
                      className="panel-link"
                    >
                      <span className="panel-number">0{index + 1}</span>
                      <span>{item.label}</span>
                      <ArrowIcon />
                    </NavLink>
                  ))}
                </div>
              </div>
            </div>

            {mainNavItems.slice(1).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="desktop-actions hidden lg:flex">
            <button
              type="button"
              className="desktop-action"
              aria-label="Search"
              aria-expanded={searchOpen}
              onClick={toggleSearch}
            >
              <SearchIcon />
            </button>

            <NavLink
              to="/wishlist"
              className="desktop-action"
              aria-label="Wishlist"
            >
              <HeartIcon />
            </NavLink>

            <NavLink
              to="/cart"
              className="desktop-cart"
              aria-label="Shopping bag"
            >
              <BagIcon />
              <span>0</span>
            </NavLink>

            <NavLink
              to="/showroom"
              className="consultation-button"
            >
              <span>Visit showroom</span>
              <ArrowIcon />
            </NavLink>
          </div>

          <div className="mobile-toolbar">
            <button
              type="button"
              className="mobile-menu-trigger"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={toggleMobile}
            >
              <MenuIcon open={mobileOpen} />
            </button>
          </div>
        </div>
      </div>

      <div className={`search-panel ${searchOpen ? "show" : ""}`}>
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="search-panel-inner">
            <SearchIcon />

            <input
              type="search"
              placeholder="Search chairs, tables, sofas..."
              aria-label="Search furniture"
              autoComplete="off"
            />

            <button
              type="button"
              onClick={closeSearch}
            >
              Close
            </button>
          </div>
        </div>
      </div>

      <div className={`mobile-navigation ${mobileOpen ? "show" : ""}`}>
        <div className="mx-auto max-w-7xl px-5">
          <div className="mobile-navigation-header">
            <span>Explore Hindia Living</span>
            <span>Menu</span>
          </div>

          <div className="mobile-navigation-content">
            <NavLink
              to="/"
              className="mobile-primary-link"
              onClick={closeMobile}
            >
              <span>Home</span>
              <ArrowIcon />
            </NavLink>

            <button
              type="button"
              className="mobile-primary-link"
              aria-expanded={mobileCollectionOpen}
              onClick={toggleMobileCollection}
            >
              <span>Collections</span>

              <span
                className={`mobile-chevron ${
                  mobileCollectionOpen ? "rotate" : ""
                }`}
              >
                <ChevronIcon />
              </span>
            </button>

            <div
              className={`mobile-submenu ${
                mobileCollectionOpen ? "show" : ""
              }`}
            >
              {collectionItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={closeMobile}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <button
              type="button"
              className="mobile-primary-link"
              aria-expanded={mobileRoomsOpen}
              onClick={toggleMobileRooms}
            >
              <span>Spaces</span>

              <span
                className={`mobile-chevron ${
                  mobileRoomsOpen ? "rotate" : ""
                }`}
              >
                <ChevronIcon />
              </span>
            </button>

            <div
              className={`mobile-submenu ${
                mobileRoomsOpen ? "show" : ""
              }`}
            >
              {roomItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={closeMobile}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            {mainNavItems.slice(1).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="mobile-primary-link"
                onClick={closeMobile}
              >
                <span>{item.label}</span>
                <ArrowIcon />
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;