"use client";

import DashboardLayout from "../../components/DashboardLayout";

export default function UsersPage() {
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Users</h1>
          <p className="text-gray-600">Manage marketplace users and roles</p>
        </div>

        {/* Add User Button */}
        <div className="mb-6">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg">
            + Add New User
          </button>
        </div>

        {/* Users Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              id: 1,
              name: "John Doe",
              email: "john@example.com",
              role: "ADMIN",
              status: "active",
            },
            {
              id: 2,
              name: "Jane Smith",
              email: "jane@example.com",
              role: "SUPPLIER",
              status: "active",
            },
            {
              id: 3,
              name: "Bob Johnson",
              email: "bob@example.com",
              role: "CLIENT",
              status: "active",
            },
            {
              id: 4,
              name: "Alice Brown",
              email: "alice@example.com",
              role: "SUPPLIER",
              status: "inactive",
            },
            {
              id: 5,
              name: "Charlie Wilson",
              email: "charlie@example.com",
              role: "CLIENT",
              status: "active",
            },
            {
              id: 6,
              name: "Diana Davis",
              email: "diana@example.com",
              role: "ADMIN",
              status: "active",
            },
          ].map((user) => (
            <div key={user.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium text-lg">
                  {user.name.charAt(0)}
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {user.name}
                  </h3>
                  <p className="text-gray-600 text-sm">{user.email}</p>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <span
                  className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    user.role === "ADMIN"
                      ? "bg-purple-100 text-purple-800"
                      : user.role === "SUPPLIER"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-green-100 text-green-800"
                  }`}
                >
                  {user.role}
                </span>
                <span
                  className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    user.status === "active"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {user.status}
                </span>
              </div>

              <div className="flex space-x-2">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-3 rounded-lg">
                  Edit
                </button>
                <button className="flex-1 bg-gray-600 hover:bg-gray-700 text-white text-sm font-medium py-2 px-3 rounded-lg">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
