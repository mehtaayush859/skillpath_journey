import DashboardLayout from "../layouts/DashboardLayout";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">👤 My Profile</h1>

      <div className="bg-white shadow-md rounded p-6 max-w-xl">
        <div className="mb-4">
          <p className="text-sm text-gray-600">Username</p>
          <p className="text-lg font-medium text-gray-800">{user?.username || user?.name}</p>
        </div>
        <div className="mb-4">
          <p className="text-sm text-gray-600">Email</p>
          <p className="text-lg font-medium text-gray-800">{user?.email}</p>
        </div>
        <div className="mb-4">
          <p className="text-sm text-gray-600">Account Created</p>
          <p className="text-lg font-medium text-gray-800">
            {new Date(user?.createdAt || Date.now()).toLocaleDateString()}
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
