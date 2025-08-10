"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "../contexts/AuthContext";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const navigationItems = [
    { name: "Dashboard", href: "/", icon: "🏠" },
    { name: "Products", href: "/products", icon: "📦" },
    { name: "Orders", href: "/orders", icon: "📋" },
    { name: "Payments", href: "/payments", icon: "💳" },
    // Admin and Supplier only
    ...(user?.role === "ADMIN" || user?.role === "SUPPLIER"
      ? [{ name: "Users", href: "/users", icon: "👥" }]
      : []),
    // Admin only
    ...(user?.role === "ADMIN"
      ? [
          { name: "Analytics", href: "/analytics", icon: "📊" },
          { name: "Settings", href: "/settings", icon: "⚙️" },
        ]
      : []),
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed top-0 left-0 h-full bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0 lg:static lg:z-auto
        w-64 border-r border-gray-200
      `}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-800">Marketplace</h1>
          <button
            onClick={onToggle}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4">
          <ul className="space-y-2">
            {navigationItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`
                    flex items-center px-3 py-2 rounded-lg transition-colors
                    ${
                      isActive(item.href)
                        ? "bg-blue-100 text-blue-700 border-r-2 border-blue-500"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    }
                  `}
                >
                  <span className="mr-3 text-lg">{item.icon}</span>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* User section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          {user ? (
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  {user.firstName.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-xs text-gray-500 truncate">{user.email}</p>
                  <p className="text-xs text-blue-600 font-medium capitalize">
                    {user.role.toLowerCase()}
                  </p>
                </div>
              </div>
              <button
                onClick={logout}
                className="w-full px-3 py-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
              >
                🚪 Sign Out
              </button>
            </div>
          ) : (
            <div className="text-center text-gray-500 text-sm">
              Not signed in
            </div>
          )}
        </div>
      </div>
    </>
  );
}
