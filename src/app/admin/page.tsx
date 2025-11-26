export default function AdminDashboard() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {/* Stats Cards */}
                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <h3 className="text-sm font-medium text-gray-500">Total Staff</h3>
                    <p className="mt-2 text-3xl font-bold text-gray-900">--</p>
                </div>
                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <h3 className="text-sm font-medium text-gray-500">Gallery Images</h3>
                    <p className="mt-2 text-3xl font-bold text-gray-900">--</p>
                </div>
                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <h3 className="text-sm font-medium text-gray-500">Schemes</h3>
                    <p className="mt-2 text-3xl font-bold text-gray-900">--</p>
                </div>
                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <h3 className="text-sm font-medium text-gray-500">Beneficiaries</h3>
                    <p className="mt-2 text-3xl font-bold text-gray-900">--</p>
                </div>
            </div>

            <div className="rounded-xl bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-xl font-semibold text-gray-800">Quick Actions</h2>
                <div className="flex gap-4">
                    <button className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-100">
                        Add New Staff
                    </button>
                    <button className="rounded-lg bg-green-50 px-4 py-2 text-sm font-medium text-green-600 hover:bg-green-100">
                        Upload Photos
                    </button>
                </div>
            </div>
        </div>
    );
}
