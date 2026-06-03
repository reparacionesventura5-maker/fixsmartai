"use client";

import { useEffect, useState } from "react";
import { db } from "../../lib/firebase";
import {
  collection,
  getDocs,
  query,
  orderBy,
} from "firebase/firestore";

interface Order {
  id: string;
  cliente?: string;
  marca?: string;
  modelo?: string;
  problema?: string;
  servicio?: string;
  precio?: number;
  estado?: string;
}

export default function AdminPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const cargarOrdenes = async () => {
    try {
      const q = query(
        collection(db, "orders"),
        orderBy("fecha", "desc")
      );

      const snapshot = await getDocs(q);

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Order[];

      setOrders(data);
    } catch (error) {
      console.error("Error cargando órdenes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarOrdenes();
  }, []);

  const totalVentas = orders.reduce(
    (acc, order) => acc + (order.precio || 0),
    0
  );

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-blue-500">
            Panel Administrador
          </h1>

          <button
            onClick={cargarOrdenes}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
          >
            Actualizar
          </button>
        </div>

        <div className="grid md:grid-cols-4 gap-4 mb-8">

          <div className="bg-zinc-900 p-5 rounded-xl border border-zinc-700">
            <p className="text-gray-400">Órdenes</p>
            <h2 className="text-3xl font-bold">
              {orders.length}
            </h2>
          </div>

          <div className="bg-zinc-900 p-5 rounded-xl border border-zinc-700">
            <p className="text-gray-400">Pendientes</p>
            <h2 className="text-3xl font-bold text-yellow-400">
              {
                orders.filter(
                  (o) => o.estado === "Pendiente"
                ).length
              }
            </h2>
          </div>

          <div className="bg-zinc-900 p-5 rounded-xl border border-zinc-700">
            <p className="text-gray-400">Completadas</p>
            <h2 className="text-3xl font-bold text-green-400">
              {
                orders.filter(
                  (o) => o.estado === "Completado"
                ).length
              }
            </h2>
          </div>

          <div className="bg-zinc-900 p-5 rounded-xl border border-zinc-700">
            <p className="text-gray-400">Ventas</p>
            <h2 className="text-3xl font-bold text-blue-400">
              ${totalVentas}
            </h2>
          </div>

        </div>

        {loading ? (
          <div className="text-center">
            Cargando órdenes...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border border-zinc-700">
              <thead>
                <tr className="bg-zinc-900">
                  <th className="p-3 text-left">Cliente</th>
                  <th className="p-3 text-left">Marca</th>
                  <th className="p-3 text-left">Modelo</th>
                  <th className="p-3 text-left">Problema</th>
                  <th className="p-3 text-left">Servicio</th>
                  <th className="p-3 text-left">Precio</th>
                  <th className="p-3 text-left">Estado</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-t border-zinc-700"
                  >
                    <td className="p-3">
                      {order.cliente}
                    </td>

                    <td className="p-3">
                      {order.marca}
                    </td>

                    <td className="p-3">
                      {order.modelo}
                    </td>

                    <td className="p-3">
                      {order.problema}
                    </td>

                    <td className="p-3">
                      {order.servicio}
                    </td>

                    <td className="p-3 text-green-400">
                      ${order.precio}
                    </td>

                    <td className="p-3">
                      <span className="bg-yellow-600 px-3 py-1 rounded-full text-sm">
                        {order.estado || "Pendiente"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </div>
    </main>
  );
}
