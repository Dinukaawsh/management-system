"use client";

interface HeaderProps {
  onMenuToggle: () => void;
}

export default function Header({ onMenuToggle }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 lg:hidden">
      <div className="flex items-center justify-between px-4 py-3">
        <button
          onClick={onMenuToggle}
          className="p-2 rounded-md hover:bg-gray-100 text-gray-600 hover:text-gray-900"
        >
          ☰
        </button>

        <h1 className="text-lg font-semibold text-gray-800">Marketplace</h1>

        <div className="flex items-center space-x-2">
          <button className="p-2 rounded-md hover:bg-gray-100 text-gray-600 hover:text-gray-900">
            🔔
          </button>
          <button className="p-2 rounded-md hover:bg-gray-100 text-gray-600 hover:text-gray-900">
            👤
          </button>
        </div>
      </div>
    </header>
  );
}
