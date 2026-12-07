import { useState } from "react";

type ActiveMenu = "collection" | "rooms" | null;

export function useNavbar() {
  const [activeMenu, setActiveMenu] = useState<ActiveMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCollectionOpen, setMobileCollectionOpen] = useState(false);
  const [mobileRoomsOpen, setMobileRoomsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const toggleDesktopMenu = (menu: Exclude<ActiveMenu, null>) => {
    setActiveMenu((current) => (current === menu ? null : menu));
  };

  const toggleMobileCollection = () => {
    setMobileCollectionOpen((prev) => !prev);
  };

  const toggleMobileRooms = () => {
    setMobileRoomsOpen((prev) => !prev);
  };

  const toggleMobile = () => {
    setMobileOpen((prev) => !prev);
  };

  const toggleSearch = () => {
    setSearchOpen((prev) => !prev);
  };

  const closeMenus = () => {
    setActiveMenu(null);
    setMobileCollectionOpen(false);
    setMobileRoomsOpen(false);
  };

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileCollectionOpen(false);
    setMobileRoomsOpen(false);
    setSearchOpen(false);
    setActiveMenu(null);
  };

  const closeSearch = () => {
    setSearchOpen(false);
  };

  return {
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
  };
}