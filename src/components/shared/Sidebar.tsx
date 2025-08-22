"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, DollarSign, Package } from "lucide-react";
import { cn } from "@/lib/utils";

const Sidebar = () => {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Início", icon: Home },
    { href: "/pagamentos", label: "Pagamentos", icon: DollarSign },
    { href: "/insumos", label: "Insumos", icon: Package },
  ];

  return (
    <aside className="w-64 h-screen p-4 border-r">
      <h1 className="text-2xl font-bold mb-8">Gestor AMC</h1>
      <nav>
        <ul>
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "flex items-center p-2 rounded-md transition-colors",
                  pathname === item.href
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-accent"
                )}
              >
                <item.icon className="w-5 h-5 mr-2" />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
