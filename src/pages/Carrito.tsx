import { useEffect, useState } from "react";
import type { Videojuego } from "../types/Videojuego";

interface CarritoItem extends Videojuego {
  cantidad: number;
}

const API = "https://isil123.alwaysdata.net";
const BASE_URL = "https://isil123.alwaysdata.net";

const getImageUrl = (img: string | null | undefined) => {
  if (!img || img.trim() === "") {
    return "/images/no-image.jpg";
  }

  // Si ya empieza con "/", lo aceptamos
  if (img.startsWith("/")) {
    return img;
  }

  // Si viene como "images/name.jpg"
  if (img.startsWith("images/")) {
    return `/${img}`;
  }

  // Si viene sin carpeta (ej: "name.jpg")
  return `/images/${img}`;
};

export default function Carrito() {
  const [videojuegos, setVideojuegos] = useState<Videojuego[]>([]);
  const [carrito, setCarrito] = useState<CarritoItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Paginación
  const [pagina, setPagina] = useState(1);
  const filasPorPagina = 10;
  const [totalVideojuegos, setTotalVideojuegos] = useState(0);

  // Ordenamiento
  const [ordenTipo, setOrdenTipo] = useState("ASC");

  useEffect(() => {
    cargarVideojuegos();
  }, [pagina]);

  const cargarVideojuegos = async () => {
    try {
      const res = await fetch(
        `${API}/videojuegos/paginacion?filas_pagina=${filasPorPagina}&numero_pagina=${pagina}`
      );

      if (!res.ok) throw new Error("Error al obtener los datos del servidor");

      const data = await res.json();

      // Corrige imagenes aquí
      const corregidos = (data.videojuegos || []).map((v: Videojuego) => ({
        ...v,
        imagen: getImageUrl(v.imagen),
      }));

      setVideojuegos(corregidos);
      setTotalVideojuegos(data.total || 0);
    } catch (err) {
      setError("No se pudieron cargar los videojuegos.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const totalPaginas = Math.ceil(totalVideojuegos / filasPorPagina);

  const agregarAlCarrito = (juego: Videojuego) => {
    setCarrito((prev) => {
      const existente = prev.find((item) => item.titulo === juego.titulo);

      if (existente) {
        return prev.map((item) =>
          item.titulo === juego.titulo
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }

      return [...prev, { ...juego, cantidad: 1 }];
    });
  };

  const total = carrito.reduce(
    (acc, item) => acc + (item.precio || 0) * item.cantidad,
    0
  );

  const handleOrdenar = async (columna: string) => {
    const nuevoTipo = ordenTipo === "ASC" ? "DESC" : "ASC";
    setOrdenTipo(nuevoTipo);

    try {
      const res = await fetch(
        `${API}/videojuegos/ordenar?columna=${columna}&orden=${nuevoTipo}`
      );
      const data = await res.json();

      const corregidos = data.map((v: Videojuego) => ({
        ...v,
        imagen: getImageUrl(v.imagen),
      }));

      setVideojuegos(corregidos);
    } catch (err) {
      console.error("Error al ordenar:", err);
    }
  };

  const finalizarCompra = async () => {
    if (carrito.length === 0) {
      alert("El carrito está vacío");
      return;
    }

    // Preparar datos del carrito en formato JSON
    const datosCompra = {
      items: carrito.map(item => ({
        id: item.id,
        titulo: item.titulo,
        precio: item.precio,
        cantidad: item.cantidad,
        subtotal: item.precio * item.cantidad
      })),
      total: total,
      fecha: new Date().toISOString()
    };

    try {
      const response = await fetch(`${API}/carrito/finalizar`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(datosCompra)
      });

      const result = await response.json();

      if (result.success) {
        alert("¡Compra realizada con éxito!");
        setCarrito([]);
        cargarVideojuegos(); // Recargar para actualizar stock
      } else {
        alert(result.error || "Error al procesar la compra");
      }
    } catch (error) {
      console.error("Error al finalizar compra:", error);
      alert("Error al procesar la compra");
    }
  };

  if (loading) return (
    <div className="max-w-7xl mx-auto p-6 pt-28 text-black bg-white min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Carrito de Compras</h1>
      <p className="text-gray-600">Cargando...</p>
    </div>
  );

  if (error)
    return <p className="text-center text-red-500 font-semibold pt-28">{error}</p>;

  return (
    <div className="max-w-7xl mx-auto p-6 pt-28 bg-white min-h-screen">
      {/* ------------------ Carrito ------------------ */}
      <h1 className="text-3xl font-bold mb-6 text-black">Carrito de Compras</h1>

      <div className="flex flex-col lg:flex-row gap-6 mb-12">
        <div className="flex-1 overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 text-black rounded-lg overflow-hidden shadow-sm">
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">Imagen</th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">Nombre</th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">Precio</th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">Cantidad</th>
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">Subtotal</th>
              </tr>
            </thead>

            <tbody>
              {carrito.map((item, index) => (
                <tr
                  key={item.titulo}
                  className={`${index % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-gray-100 transition duration-150 border-b border-gray-100`}
                >
                  <td className="px-5 py-4">
                    <img
                      src={item.imagen}
                      alt={item.titulo}
                      className="w-16 h-16 object-cover rounded"
                      onError={(e) => (e.currentTarget.src = `${BASE_URL}/images/no-image.jpg`)}
                    />
                  </td>

                  <td className="px-5 py-4">{item.titulo}</td>
                  <td className="px-5 py-4">${Number(item.precio).toFixed(2)}</td>
                  <td className="px-5 py-4">{item.cantidad}</td>
                  <td className="px-5 py-4">
                    ${(Number(item.precio) * item.cantidad).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {!carrito.length && (
            <p className="mt-4 text-gray-400">No hay productos en el carrito.</p>
          )}
        </div>

        <div className="flex flex-col justify-between">
          <div className="text-right">
            <p className="text-gray-600 text-lg">Total:</p>
            <p className="text-3xl font-bold text-yellow-500">${total.toFixed(2)}</p>
          </div>

          <div className="space-y-3 mt-6">
            <button
              onClick={finalizarCompra}
              disabled={carrito.length === 0}
              className="w-full bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed text-black font-semibold py-2 px-4 rounded-lg transition shadow-md"
            >
              Finalizar Compra
            </button>

            <button
              onClick={() => setCarrito([])}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              Vaciar Carrito
            </button>
          </div>
        </div>
      </div>

      {/* ------------------ Tabla de videojuegos ------------------ */}
      <h2 className="text-2xl font-bold mb-4 text-black">Videojuegos Disponibles</h2>

      <table className="min-w-full bg-white border border-gray-200 text-black rounded-lg overflow-hidden shadow-sm">
        <thead className="bg-gray-100 border-b border-gray-200">
          <tr>
            {["imagen", "titulo", "plataforma", "genero", "stock", "precio"].map((col) => (
              <th
                key={col}
                className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider cursor-pointer hover:bg-gray-200 text-gray-600"
                onClick={() => handleOrdenar(col)}
              >
                {col.toUpperCase()} {ordenTipo === "ASC" ? "▲" : "▼"}
              </th>
            ))}
            <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">Agregar</th>
          </tr>
        </thead>

        <tbody>
          {videojuegos.map((juego, index) => (
            <tr
              key={juego.titulo}
              className={`${index % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-gray-100 transition duration-150 border-b border-gray-100`}
            >
              <td className="px-5 py-4">
                <img
                  src={juego.imagen}
                  alt={juego.titulo}
                  className="w-16 h-16 object-cover rounded"
                  onError={(e) => (e.currentTarget.src = `${BASE_URL}/images/no-image.jpg`)}
                />
              </td>

              <td className="px-5 py-4">{juego.titulo}</td>
              <td className="px-5 py-4">{juego.plataforma}</td>
              <td className="px-5 py-4">{juego.genero}</td>
              <td className="px-5 py-4">{juego.stock}</td>
              <td className="px-5 py-4">${juego.precio}</td>

              <td className="px-5 py-4">
                <button
                  onClick={() => agregarAlCarrito(juego)}
                  className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-1 px-3 rounded transition shadow-sm"
                >
                  +
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ------------------ Paginación ------------------ */}
      <div className="flex justify-center gap-2 mt-4">
        <button
          disabled={pagina === 1}
          onClick={() => setPagina(pagina - 1)}
          className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600 disabled:opacity-50"
        >
          ◀ Anterior
        </button>

        {Array.from({ length: Math.min(4, totalPaginas) }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => setPagina(i + 1)}
            className={`px-3 py-1 rounded ${pagina === i + 1 ? "bg-yellow-400 text-black font-bold" : "bg-gray-200 hover:bg-gray-300 text-gray-700"
              }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          disabled={pagina === totalPaginas}
          onClick={() => setPagina(pagina + 1)}
          className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600 disabled:opacity-50"
        >
          Siguiente ▶
        </button>
      </div>
    </div>
  );
}