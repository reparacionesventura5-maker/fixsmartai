"use client";

import { useState } from "react";
import { db } from "../lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function Home() {
  const [nombre, setNombre] = useState("");
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [servicio, setServicio] = useState("");
  const [problema, setProblema] = useState("");
  const [cargando, setCargando] = useState(false);

  const precios: Record<string, number> = {
    "Cambio de display": 1500,
    "Cambio de batería": 800,
    "Centro de carga": 600,
    "Altavoz": 500,
    "Micrófono": 500,
    "Cámara frontal": 700,
    "Cámara trasera": 1200,
    "Tapa trasera": 600,
    "Cristal de cámara": 400,
    "Software": 350,
    "Diagnóstico": 150,
    "Microsoldadura": 1200,
  };

  const diagnosticos: Record<
    string,
    {
      causa: string;
      reparacion: string;
      precio: string;
    }
  > = {
    "Pantalla rota": {
      causa: "Display dañado",
      reparacion: "Cambio de display",
      precio: "$1500 MXN",
    },
    "No carga": {
      causa: "Centro de carga dañado",
      reparacion: "Cambio de centro de carga",
      precio: "$600 MXN",
    },
    "No prende": {
      causa: "Falla de batería o placa",
      reparacion: "Diagnóstico avanzado",
      precio: "$150 MXN",
    },
    "Reinicia solo": {
      causa: "Falla de software",
      reparacion: "Software",
      precio: "$350 MXN",
    },
    "No da imagen": {
      causa: "Display o placa dañada",
      reparacion: "Diagnóstico",
      precio: "$150 MXN",
    },
    "No tiene señal": {
      causa: "Falla de antena",
      reparacion: "Diagnóstico",
      precio: "$150 MXN",
    },
    "No escucha llamadas": {
      causa: "Altavoz dañado",
      reparacion: "Cambio de altavoz",
      precio: "$500 MXN",
    },
    "No funciona el micrófono": {
      causa: "Micrófono dañado",
      reparacion: "Cambio de micrófono",
      precio: "$500 MXN",
    },
    "Se mojó": {
      causa: "Daño por humedad",
      reparacion: "Limpieza y diagnóstico",
      precio: "$350 MXN",
    },
    "Se queda en logo": {
      causa: "Sistema corrupto",
      reparacion: "Software",
      precio: "$350 MXN",
    },
    "Me pide cuenta Google": {
      causa: "Bloqueo FRP",
      reparacion: "Desbloqueo FRP",
      precio: "$400 MXN",
    },
    "Bloqueado por iCloud": {
      causa: "Bloqueo iCloud",
      reparacion: "Diagnóstico iCloud",
      precio: "$500 MXN",
    },
  };

  const precio = servicio ? precios[servicio] || 0 : 0;

  const guardarSolicitud = async () => {
    if (!nombre || !marca || !modelo) {
      alert("Completa todos los campos");
      return;
    }

    try {
      setCargando(true);

      await addDoc(collection(db, "customers"), {
        nombre,
        marca,
        modelo,
        problema,
        fecha: serverTimestamp(),
      });

      await addDoc(collection(db, "orders"), {
        cliente: nombre,
        marca,
        modelo,
        problema,
        servicio,
        precio,
        estado: "Pendiente",
        fecha: serverTimestamp(),
      });

      const mensaje = encodeURIComponent(
        `Hola, quiero cotizar:

Nombre: ${nombre}
Marca: ${marca}
Modelo: ${modelo}
Problema: ${problema}
Servicio: ${servicio}
Precio estimado: $${precio} MXN`
      );

      window.open(
        `https://wa.me/523321611435?text=${mensaje}`,
        "_blank"
      );

      alert("Solicitud enviada correctamente");
    } catch (error) {
      console.error(error);
      alert("Error al guardar la solicitud");
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-blue-500">
          FixSmart AI
        </h1>

        <p className="text-center text-gray-400 mt-2">
          Diagnóstico y cotización inteligente para celulares
        </p>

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
            <option value="">Selecciona una marca</option>
            <option>Samsung</option>
            <option>Motorola</option>
            <option>Xiaomi</option>
            <option>Redmi</option>
            <option>Poco</option>
            <option>Oppo</option>
            <option>Vivo</option>
            <option>Realme</option>
            <option>Huawei</option>
            <option>Honor</option>
            <option>iPhone</option>
            <option>ZTE</option>
            <option>Nokia</option>
            <option>OnePlus</option>
          </select>

          <input
            type="text"
            placeholder="Modelo del equipo"
            value={modelo}
            onChange={(e) => setModelo(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 p-3 rounded-lg"
          />

          <select
            value={servicio}
            onChange={(e) => setServicio(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 p-3 rounded-lg"
          >
            <option value="">Selecciona reparación</option>
            <option>Cambio de display</option>
            <option>Cambio de batería</option>
            <option>Centro de carga</option>
            <option>Altavoz</option>
            <option>Micrófono</option>
            <option>Cámara frontal</option>
            <option>Cámara trasera</option>
            <option>Tapa trasera</option>
            <option>Cristal de cámara</option>
            <option>Software</option>
            <option>Diagnóstico</option>
            <option>Microsoldadura</option>
          </select>

          <select
            value={problema}
            onChange={(e) => setProblema(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 p-3 rounded-lg"
          >
            <option value="">¿Qué problema tiene tu teléfono?</option>
            <option>Pantalla rota</option>
            <option>No carga</option>
            <option>No prende</option>
            <option>Reinicia solo</option>
            <option>No da imagen</option>
            <option>No tiene señal</option>
            <option>No escucha llamadas</option>
            <option>No funciona el micrófono</option>
            <option>Se mojó</option>
            <option>Se queda en logo</option>
            <option>Me pide cuenta Google</option>
            <option>Bloqueado por iCloud</option>
          </select>

          <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-5">
            <h2 className="text-xl font-semibold text-green-500">
              Cotización estimada
            </h2>

            <p className="mt-3">
              Precio: <strong>${precio} MXN</strong>
            </p>

            <p>Tiempo estimado: 1 a 3 días</p>
            <p>Garantía: 30 días</p>
            <p>Disponibilidad: Bajo revisión</p>
          </div>

          {problema && diagnosticos[problema] && (
            <div className="bg-zinc-900 border border-blue-700 rounded-xl p-5">
              <h2 className="text-xl font-semibold text-blue-400">
                Diagnóstico Inteligente
              </h2>

              <p className="mt-3">
                <strong>Posible causa:</strong>{" "}
                {diagnosticos[problema].causa}
              </p>

              <p>
                <strong>Reparación recomendada:</strong>{" "}
                {diagnosticos[problema].reparacion}
              </p>

              <p>
                <strong>Precio estimado:</strong>{" "}
                {diagnosticos[problema].precio}
              </p>
            </div>
          )}

          <button
            onClick={guardarSolicitud}
            disabled={cargando}
            className="bg-green-600 hover:bg-green-700 p-4 rounded-lg font-bold"
          >
            {cargando
              ? "Guardando..."
              : "Cotizar por WhatsApp"}
          </button>
        </div>
      </div>
    </main>
  );
}
