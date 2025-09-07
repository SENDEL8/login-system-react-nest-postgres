import "./App.css";
import Login from "./components/Login";
import Header from "./components/Header";
import { useAuthStore } from "./stores/authStore";

function App() {
  const user = useAuthStore((s: any) => s.user);
  const permissions = useAuthStore((s: any) => s.permissions);

  if (!user) {
    return <Login />;
  }

  // Determinar rol por permisos
  let role = "user";
  if (permissions.includes("admin")) role = "admin";
  else if (permissions.includes("editor")) role = "editor";

  // Configuración visual según rol
  const roleConfig: Record<
    string,
    {
      title: string;
      description: string;
      tags: string[];
      icon: string;
      gradient: string;
      titleGradient: string;
    }
  > = {
    admin: {
      title: `Bienvenido, ${user.name} (Admin)`,
      description: "Tienes acceso total al sistema.",
      tags: ["Administrador", "Acceso total"],
      icon: "https://img.icons8.com/fluency/48/000000/crown.png",
      gradient: "from-blue-600 via-purple-500 to-pink-400",
      titleGradient: "from-blue-600 to-pink-500",
    },
    editor: {
      title: `Bienvenido, ${user.name} (Editor)`,
      description: "Tienes permisos de edición. Puedes modificar tours y contenido.",
      tags: ["Editor", "Acceso a edición"],
      icon: "https://img.icons8.com/fluency/48/000000/edit-file.png",
      gradient: "from-pink-400 via-purple-500 to-blue-600",
      titleGradient: "from-pink-500 to-blue-600",
    },
    user: {
      title: `Bienvenido, ${user.name}`,
      description: "Tus permisos son limitados.",
      tags: ["Usuario", "Acceso limitado"],
      icon: "https://img.icons8.com/fluency/48/000000/user.png",
      gradient: "from-gray-200 via-blue-100 to-purple-100",
      titleGradient: "from-gray-700 to-blue-400",
    },
  };

  const { title, description, tags, icon, gradient, titleGradient } =
    roleConfig[role];

  return (
    <>
      <Header />
      <div
        className={`min-h-screen bg-gradient-to-br ${gradient} p-8 flex flex-col items-center justify-center animate-gradient-x`}
      >
        <div className="bg-white/90 rounded-2xl shadow-2xl p-10 w-full max-w-xl border border-gray-200 backdrop-blur-lg animate-fade-in">
          <div className="flex items-center gap-4 mb-4">
            <img src={icon} alt={role} />
            <h2
              className={`text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r ${titleGradient}`}
            >
              {title}
            </h2>
          </div>
          <p className="mb-2 text-gray-700">{description}</p>
          <ul className="list-disc ml-6 mb-4 text-gray-800">
            {permissions.map((perm: string) => (
              <li key={perm}>{perm}</li>
            ))}
          </ul>
          <div className="flex gap-2 mt-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-gray-100 text-gray-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Animaciones globales */}
      <style>{`
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 8s ease-in-out infinite;
        }
        @keyframes gradient-x {
          0%,100% {background-position: 0% 50%;}
          50% {background-position: 100% 50%;}
        }
        .animate-fade-in {
          animation: fade-in 1s ease;
        }
        @keyframes fade-in {
          from {opacity:0; transform:translateY(20px);}
          to {opacity:1; transform:translateY(0);}
        }
      `}</style>
    </>
  );
}

export default App;
