import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { useAuthStore } from '../stores/authStore';

interface Tour {
  id: string;
  nombre: string;
  destino: string;
  precio: number;
}

export default function ToursPage() {
  const permissions = useAuthStore((s: any) => s.permissions);
  const canCreate = permissions.includes('create:Tour');
  const canUpdate = permissions.includes('update:Tour');
  const canDelete = permissions.includes('delete:Tour');

  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editTour, setEditTour] = useState<Tour | null>(null);

  useEffect(() => {
    api.get('/tours')
      .then((res: any) => setTours(res.data))
      .catch(() => setTours([]))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = () => {
    setEditTour(null);
    setModalOpen(true);
  };

  const handleEdit = (tour: Tour) => {
    setEditTour(tour);
    setModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('¿Eliminar este tour?')) {
      api.delete(`/tours/${id}`).then(() => {
        setTours((prev) => prev.filter((t) => t.id !== id));
      });
    }
  };

  const handleModalSave = (tour: Tour) => {
    if (editTour) {
      api.put(`/tours/${tour.id}`, tour).then((res: any) => {
        setTours((prev: Tour[]) => prev.map((t) => (t.id === tour.id ? res.data : t)));
        setModalOpen(false);
      });
    } else {
      api.post('/tours', tour).then((res: any) => {
        setTours((prev: Tour[]) => [...prev, res.data]);
        setModalOpen(false);
      });
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Tours</h2>
        {canCreate && (
          <button
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            onClick={handleCreate}
          >
            Crear Tour
          </button>
        )}
      </div>
      {loading ? (
        <div>Cargando...</div>
      ) : (
        <table className="min-w-full bg-white rounded shadow">
          <thead>
            <tr>
              <th className="px-4 py-2">Nombre</th>
              <th className="px-4 py-2">Destino</th>
              <th className="px-4 py-2">Precio</th>
              <th className="px-4 py-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {tours.map((tour) => (
              <tr key={tour.id} className="border-t">
                <td className="px-4 py-2">{tour.nombre}</td>
                <td className="px-4 py-2">{tour.destino}</td>
                <td className="px-4 py-2">${tour.precio}</td>
                <td className="px-4 py-2 flex gap-2">
                  {canUpdate && (
                    <button
                      className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                      onClick={() => handleEdit(tour)}
                    >
                      Editar
                    </button>
                  )}
                  {canDelete && (
                    <button
                      className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                      onClick={() => handleDelete(tour.id)}
                    >
                      Eliminar
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {modalOpen && (
        <TourModal
          tour={editTour}
          onClose={() => setModalOpen(false)}
          onSave={handleModalSave}
        />
      )}
    </div>
  );
}

function TourModal({ tour, onClose, onSave }: { tour: Tour | null; onClose: () => void; onSave: (tour: Tour) => void }) {
  const [nombre, setNombre] = useState(tour?.nombre || '');
  const [destino, setDestino] = useState(tour?.destino || '');
  const [precio, setPrecio] = useState(tour?.precio || 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ id: tour?.id || Math.random().toString(), nombre, destino, precio });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <form
        className="bg-white p-6 rounded shadow w-96 flex flex-col gap-4"
        onSubmit={handleSubmit}
      >
        <h3 className="text-xl font-bold mb-2">{tour ? 'Editar Tour' : 'Crear Tour'}</h3>
        <input
          className="border px-3 py-2 rounded"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        <input
          className="border px-3 py-2 rounded"
          placeholder="Destino"
          value={destino}
          onChange={(e) => setDestino(e.target.value)}
          required
        />
        <input
          className="border px-3 py-2 rounded"
          type="number"
          placeholder="Precio"
          value={precio}
          onChange={(e) => setPrecio(Number(e.target.value))}
          required
        />
        <div className="flex gap-2 justify-end">
          <button
            type="button"
            className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
            onClick={onClose}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Guardar
          </button>
        </div>
      </form>
    </div>
  );
}
