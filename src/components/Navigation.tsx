"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Users, TreePine, BarChart3, Home } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  {
    href: "/",
    label: "首页",
    icon: Home,
  },
  {
    href: "/members",
    label: "成员管理",
    icon: Users,
  },
  {
    href: "/tree",
    label: "族谱图",
    icon: TreePine,
  },
  {
    href: "/dashboard",
    label: "统计仪表盘",
    icon: BarChart3,
  },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="bg-ink-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-accent-500 rounded-full flex items-center justify-center">
              <TreePine className="w-6 h-6 text-ink-800" />
            </div>
            <span className="font-serif text-xl font-bold tracking-wide">
              族谱管理系统
            </span>
          </Link>

          <div className="flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200",
                    isActive
                      ? "bg-accent-500 text-ink-800 font-medium"
                      : "hover:bg-ink-600 text-gray-200 hover:text-white"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
