import { useAuthStore } from '../stores/authStore';

const links = [
  { label: 'Dashboard', route: 'dashboard', permission: 'view:Dashboard' },
  { label: 'Tours', route: 'tours', permission: 'view:Tours' },
  { label: 'Clientes', route: 'clientes', permission: 'view:Clientes' },
  { label: 'Reportes', route: 'reportes', permission: 'view:Reportes' },
  { label: 'Usuarios', route: 'usuarios', permission: 'manage:User' },
];

export default function Sidebar({ currentRoute, setRoute }: { currentRoute: string; setRoute: (r: string) => void }) {
  const permissions = useAuthStore((s: any) => s.permissions);

  return (
    <aside className="w-56 bg-gray-800 text-white min-h-screen p-4">
      <nav className="flex flex-col gap-2">
        {links.map((link) =>
          permissions.includes(link.permission) ? (
            <button
              key={link.route}
              className={`text-left px-3 py-2 rounded hover:bg-gray-700 transition ${currentRoute === link.route ? 'bg-gray-700' : ''}`}
              onClick={() => setRoute(link.route)}
            >
              {link.label}
            </button>
          ) : null
        )}
      </nav>
    </aside>
  );
}
