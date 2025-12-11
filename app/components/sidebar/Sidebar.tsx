"use client";
import { ChartBarSquareIcon, HomeIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Sidebar = () => {
  const activeItem = usePathname() || "/";

  const menuItem = [
    { id: 0, title: "Home", href: "/", icon: <HomeIcon /> },
    {
      id: 1,
      title: "Portfolio",
      href: "/portfolio",
      icon: <ChartBarSquareIcon />,
    },
  ];

  return (
    <div className="bg-white shadow-md p-2 min-h-screen w-[15%]">
      <div className="font-bold text-center">
        <h1>Logo</h1>
      </div>
      <div className="mt-4">
        {menuItem.map((menu) => {
          const isActive =
            activeItem === menu.href || activeItem.startsWith(menu.href + "/");
          return (
            <Link
              key={menu.id}
              href={menu.href}
              className={`flex items-center gap-3 text-gray-600 px-3 py-2 rounded-md transition
  hover:bg-gray-100
  ${isActive ? "bg-gray-200 font-medium text-black" : ""}`}
            >
              <span className="w-5 h-5 flex items-center justify-center">
                {menu.icon}
              </span>

              <span className="leading-none">{menu.title}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;
