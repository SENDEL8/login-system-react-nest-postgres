import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import ToursPage from './ToursPage';

const routeComponents: Record<string, React.ReactNode> = {
  dashboard: <div className="p-8">Bienvenido al Dashboard</div>,
  tours: <ToursPage />,
  clientes: <div className="p-8">Gestión de Clientes</div>,
  reportes: <div className="p-8">Reportes y Estadísticas</div>,
  usuarios: <div className="p-8">Gestión de Usuarios</div>,
};

export default function PrivateLayout() {
  const [route, setRoute] = useState('dashboard');

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar currentRoute={route} setRoute={setRoute} />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-auto">{routeComponents[route]}</main>
      </div>
    </div>
  );
}
