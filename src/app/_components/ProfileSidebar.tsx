"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaChevronRight, FaGear, FaLocationDot } from "react-icons/fa6";

const links = [
  { label: "My Addresses", href: "/profile/addresses", icon: FaLocationDot },
  { label: "Settings", href: "/profile/settings", icon: FaGear },
];

const styles = {
  active: {
    link: "bg-primary-50 text-primary-700",
    icon: "bg-primary-500 text-white",
    arrow: "text-primary-500",
  },
  idle: {
    link: "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
    icon: "bg-gray-100 text-gray-500 group-hover:bg-gray-200",
    arrow: "text-gray-400",
  },
};

function getStyle(isActive: boolean) {
  if (isActive) {
    return styles.active;
  }
  return styles.idle;
}

export default function ProfileSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full lg:w-72 shrink-0">
      <nav className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-900">My Account</h2>
        </div>
        <ul className="p-2">
          {links.map((link) => {
            const Icon = link.icon;
            const style = getStyle(pathname === link.href);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${style.link}`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${style.icon}`}
                  >
                    <Icon className="text-sm" />
                  </div>
                  <span className="font-medium flex-1">{link.label}</span>
                  <FaChevronRight
                    className={`text-xs transition-transform ${style.arrow}`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}