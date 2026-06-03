"use client";

import { useState } from "react";
import { db } from "../../lib/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";

export default function Home() {
  const [nombre, setNombre] = useState("");
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [servicio, setServicio] = useState("");

  const [resultadosStock, setResultadosStock] = useState<any[]>([]);
  const [loadingStock, setLoadingStock] = useState(false);

  // 🔍 Buscar stock en Firebase
  const buscarStock = async () => {
    if (!modelo) return;

    setLoadingStock(true);

    try {
      const q = query(
        collection(db, "stock"),
        where("modelo", "==", modelo)
      );

      const snapshot = await getDocs(q);

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setResultadosStock(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingStock(false);
    }
  };

  const preciosBase: Record<string, number> = {
    "Cambio de display": 0,
    "Cambio de batería": 800,
    "Centro de carga": 600,
    Altavoz: 500,
    Micrófono: 500,
    "Cámara frontal": 700,
    "Cámara trasera": 1200,
    "Tapa trasera": 600,
    "Cristal de cámara": 400,
    Software: 350,
    Diagnóstico: 150,
    Microsoldadura: 1200,
  };

  const mensaje = encodeURIComponent(
    `Hola, quiero cotizar:\n\n` +
      `Nombre: ${nombre}\n` +
      `Marca: ${marca}\n` +
      `Modelo: ${modelo}\n` +
      `Servicio: ${servicio}\n`
  );

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <div className="max-w-3xl mx-auto">

        {/* TITULO */}
        <h1 className="text-4xl font-bold text-center text-blue-500">
          FixSmart AI
        </h1>

        <p className="text-center text-gray-400 mt-2">
          Diagnóstico y cotización inteligente para celulares
        </p>

        {/* FORM */}
        <div className="mt-8 grid gap-4">

          <input
            type="text"
            placeholder="Tu nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 p-3 rounded-lg"
          />

          <select
            value={marca}
            onChange={(e) => setMarca(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 p-3 rounded-lg"
          >
            <option value="">Selecciona marca</option>
            <option>Samsung</option>
            <option>Motorola</option>
            <option>Xiaomi</option>
            <option>Huawei</option>
            <option>iPhone</option>
          </select>

          <input
            type="text"
            placeholder="Modelo (ej: Samsung A15)"
            value={modelo}
            onChange={(e) => setModelo(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 p-3 rounded-lg"
          />

          <button
            onClick={buscarStock}
            className="bg-blue-600 hover:bg-blue-700 p-3 rounded-lg font-bold"
          >
            Buscar disponibilidad
          </button>

          <select
            value={servicio}
            onChange={(e) => setServicio(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 p-3 rounded-lg"
          >
            <option value="">Selecciona reparación</option>
            <option>Cambio de display</option>
            <option>Cambio de batería</option>
            <option>Centro de carga</option>
            <option>Microsoldadura</option>
          </select>
        </div>

        {/* RESULTADOS STOCK */}
        <div className="mt-10">
          <h2 className="text-xl font-bold text-green-400 mb-3">
            Disponibilidad en stock
          </h2>

          {loadingStock ? (
            <p>Cargando...</p>
          ) : resultadosStock.length === 0 ? (
            <p className="text-gray-400">
              No hay datos de stock aún
            </p>
          ) : (
            <div className="space-y-3">
              {resultadosStock.map((item) => (
                <div
                  key={item.id}
                  className="bg-zinc-900 p-4 rounded-lg border border-zinc-700"
                >
                  <p>
                    <b>{item.modelo}</b>
                  </p>

                  <p>Calidad: {item.calidad}</p>
                  <p>Stock: {item.stock}</p>
                  <p>Estatus: {item.estatus}</p>
                  <p className="text-green-400">
                    Precio: ${item.precio}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* WHATSAPP */}
        <a
          href={`https://wa.me/523321611435?text=${mensaje}`}
          target="_blank"
          className="block mt-10 bg-green-600 hover:bg-green-700 p-4 rounded-lg text-center font-bold"
        >
          Cotizar por WhatsApp
        </a>
      </div>
    </main>
  );
}
