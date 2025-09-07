import { useAuthStore } from '../stores/authStore';

export default function Header() {
  const user = useAuthStore((s: any) => s.user);
  const logout = useAuthStore((s: any) => s.logout);

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white shadow">
      <span className="font-semibold text-lg">Acceso</span>
      <div className="flex items-center gap-4">
        <span className="text-gray-700">{user?.name}</span>
        <button
          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </header>
  );
}
