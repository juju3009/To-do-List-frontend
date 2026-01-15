import React from 'react'

function AdminHeader() {
  return (
    <div>
            {/* Header */}
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-gray-700 pb-6">
          <div>
            <h1 className="text-3xl font-semibold">Event Management</h1>
            <p className="text-sm text-gray-400 mt-1">
              Manage, create, and monitor events
            </p>
          </div>
        {/* Header */}
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-gray-700 pb-6">
          <div>
            <h1 className="text-3xl font-semibold">Event Management</h1>
            <p className="text-sm text-gray-400 mt-1">
              Manage, create, and monitor events
            </p>
          </div>
          <input
            className="bg-black border border-gray-600 px-4 py-2 rounded-md text-sm focus:outline-none"
            placeholder="Search by title or creator"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </header>
        </header>
    </div>
  )
}

export default AdminHeader
