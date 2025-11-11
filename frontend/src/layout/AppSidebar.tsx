"use client";
import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSidebar } from "../context/SidebarContext";
import { IoIosArrowDown } from "react-icons/io";
import { HiDotsHorizontal } from "react-icons/hi";
import { FaWallet } from "react-icons/fa";
import { NavItem } from "@/interfaces/nav-items";

const navItems: NavItem[] = [
  {
    icon: <FaWallet size={25} fontWeight={800} />,
    name: "Coin Gecko",
    subItems: [
      { name: "Criptomoedas Realtime", path: "/crypto/moedas" },
    ],
  },
];

const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const pathname = usePathname();

  const [openSubmenu, setOpenSubmenu] = useState<{ type: "main" | "others"; index: number } | null>(null);
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (!isExpanded && !isHovered) {
      setOpenSubmenu(null);
    }
  }, [isExpanded, isHovered]);

  const isActive = useCallback((path: string) => path === pathname, [pathname]);

  const handleSubmenuToggle = useCallback((index: number, menuType: "main" | "others") => {
    setOpenSubmenu((prev) =>
      prev?.type === menuType && prev.index === index ? null : { type: menuType, index }
    );
  }, []);

  const renderMenuItems = useCallback(
    (items: NavItem[], menuType: "main" | "others") => {
      return (
        <ul className="flex flex-col gap-4">
          {items
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((nav, index) => (
              <li key={nav.name}>
                {nav.subItems ? (
                  <>
                    <button
                      onClick={() => handleSubmenuToggle(index, menuType)}
                      className={`menu-item group ${openSubmenu?.type === menuType && openSubmenu?.index === index
                        ? "menu-item-active"
                        : "menu-item-inactive"
                        } cursor-pointer ${!isExpanded && !isHovered ? "lg:justify-center" : "lg:justify-start"
                        }`}
                    >
                      <span>{nav.icon}</span>
                      {(isExpanded || isHovered || isMobileOpen) && (
                        <>
                          <span className="menu-item-text">{nav.name}</span>
                          <IoIosArrowDown
                            className={`ml-auto w-5 h-5 transition-transform duration-200 ${openSubmenu?.type === menuType && openSubmenu?.index === index
                              ? "rotate-180 text-brand-500"
                              : ""
                              }`}
                          />
                        </>
                      )}
                    </button>

                    <div
                      ref={(el: HTMLDivElement | null) => {
                        subMenuRefs.current[`${menuType}-${index}`] = el;
                      }}
                      className="overflow-hidden transition-all duration-300"
                      style={{
                        maxHeight:
                          openSubmenu?.type === menuType && openSubmenu?.index === index
                            ? `${subMenuRefs.current[`${menuType}-${index}`]?.scrollHeight || 0}px`
                            : "0px",
                      }}
                    >
                      <ul
                        className={`mt-2 space-y-1 ${isExpanded || isHovered || isMobileOpen ? "ml-9" : "ml-2"
                          }`}
                      >
                        {nav.subItems.map((subItem) => (
                          <li key={subItem.name}>
                            <Link
                              href={subItem.path}
                              className={`menu-dropdown-item ${isActive(subItem.path)
                                ? "menu-dropdown-item-active"
                                : "menu-dropdown-item-inactive"
                                }`}
                            >
                              {subItem.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : (
                  nav.path && (
                    <Link
                      href={nav.path}
                      className={`menu-item group ${isActive(nav.path) ? "menu-item-active" : "menu-item-inactive"
                        }`}
                    >
                      <span>{nav.icon}</span>
                      {(isExpanded || isHovered || isMobileOpen) && (
                        <span className="menu-item-text">{nav.name}</span>
                      )}
                    </Link>
                  )
                )}
              </li>
            ))}
        </ul>
      );
    },
    [handleSubmenuToggle, isActive, openSubmenu, isExpanded, isHovered, isMobileOpen]
  );

  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200
        ${isExpanded || isMobileOpen ? "w-[290px]" : isHovered ? "w-[290px]" : "w-[90px]"}
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Logo */}
      <div className={`py-8 flex ${!isExpanded && !isHovered ? "lg:justify-center" : "justify-start"}`}>
        <Link href="/">
          {isExpanded || isHovered || isMobileOpen ? (
            <>
              <Image className="dark:hidden" src="/images/logo/logo_my_cripto_wallet_horiz.png" alt="Logo" width={200} height={50} />
              <Image className="hidden dark:block" src="/images/logo/logo_my_cripto_wallet_horiz_dark.png" alt="Logo" width={200} height={50} />
            </>
          ) : (
            
            <Image src="/images/logo/logo-icon-mcw.png" alt="Logo" width={60} height={60} />
          )}
        </Link>
      </div>

      {/* Menus */}
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${!isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
                  }`}
              >
                {isExpanded || isHovered || isMobileOpen ? "Menu" : <HiDotsHorizontal />}
              </h2>
              {renderMenuItems(navItems, "main")}
            </div>
          </div>
        </nav>
      </div>
    </aside>
  );
};

export default AppSidebar;
