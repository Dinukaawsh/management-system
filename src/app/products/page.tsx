"use client";

import DashboardLayout from "../../components/DashboardLayout";

export default function ProductsPage() {
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-600">Manage your marketplace products</p>
        </div>

        {/* Add Product Button */}
        <div className="mb-6">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg">
            + Add New Product
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Sample Product Cards */}
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="bg-white rounded-lg shadow p-6">
              <div className="w-full h-48 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-400 text-4xl">📦</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Sample Product {item}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                This is a sample product description for demonstration purposes.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-blue-600">$99.99</span>
                <div className="flex space-x-2">
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                    ✏️
                  </button>
                  <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
