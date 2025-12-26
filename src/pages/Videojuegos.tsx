import { useEffect, useState } from "react";
import type { Videojuego } from "../types/Videojuego.tsx";

const API = "https://isil123.alwaysdata.net/videojuegos";


const getImageUrl = (imagen: string) => {
  if (!imagen) return "";

  // Si ya tiene la barra inicial, retornar tal cual
  if (imagen.startsWith('/')) return imagen;

  // Si no tiene barra, agregarla
  return `/${imagen}`;
};


const Videojuegos = () => {
  const [listaVideojuegos, setListaVideojuegos] = useState<Videojuego[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [columnaOrden, setColumnaOrden] = useState("id");
  const [orden, setOrden] = useState<"ASC" | "DESC">("ASC");

  const [numeroPagina, setNumeroPagina] = useState(1);
  const filasPorPagina = 10;
  const totalPaginas = Math.ceil(listaVideojuegos.length / filasPorPagina);

  // Estados para CRUD
  const [modalAbierto, setModalAbierto] = useState(false);
  const [modoEditar, setModoEditar] = useState(false);
  const [formData, setFormData] = useState<Videojuego>({
    id: 0,
    titulo: "",
    plataforma: "",
    genero: "",
    stock: 0,
    precio: 0,
    imagen: ""
  });

  useEffect(() => {
    cargarVideojuegos();
  }, [columnaOrden, orden]);

  const cargarVideojuegos = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API}/ordenar?columna=${columnaOrden}&orden=${orden}`);
      const data: Videojuego[] = await res.json();
      setListaVideojuegos(data);
    } catch (err) {
      console.error(err);
      setError("Error al cargar los videojuegos.");
    } finally {
      setLoading(false);
      setNumeroPagina(1);
    }
  };

  const cambiarOrden = (col: string) => {
    if (columnaOrden === col) {
      setOrden(orden === "ASC" ? "DESC" : "ASC");
    } else {
      setColumnaOrden(col);
      setOrden("ASC");
    }
  };

  const videojuegosPagina = listaVideojuegos.slice(
    (numeroPagina - 1) * filasPorPagina,
    numeroPagina * filasPorPagina
  );

  // ---------------------------
  //       CRUD HANDLERS
  // ---------------------------

  const abrirCrear = () => {
    setModoEditar(false);
    setFormData({
      id: 0,
      titulo: "",
      plataforma: "",
      genero: "",
      stock: 0,
      precio: 0,
      imagen: ""
    });
    setModalAbierto(true);
  };

  const abrirEditar = (v: Videojuego) => {
    setModoEditar(true);
    setFormData(v);
    setModalAbierto(true);
  };

  const eliminarVideojuego = async (id: number) => {
    if (!confirm("¿Seguro que deseas eliminar este videojuego?")) return;

    try {
      await fetch(`${API}/eliminar/${id}`, { method: "DELETE" });
      cargarVideojuegos();
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  };

  const guardarVideojuego = async () => {
    const url = modoEditar
      ? `${API}/actualizar`
      : `${API}/insertar`;

    // Preparar el body en formato JSON
    const body = {
      id: formData.id,
      titulo: formData.titulo,
      plataforma: formData.plataforma,
      genero: formData.genero,
      stock: formData.stock,
      precio: formData.precio,
      imagen: formData.imagen
    };

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      });
      const result = await response.json();

      if (result.success) {
        // Si es modo editar y el servidor retorna los datos actualizados
        if (modoEditar && result.data) {
          // Actualizar el elemento en la lista localmente para respuesta inmediata
          setListaVideojuegos(prev =>
            prev.map(v => v.id === result.data.id ? result.data : v)
          );
        } else {
          // Si es modo crear, recargar toda la lista
          await cargarVideojuegos();
        }

        setModalAbierto(false);
      } else {
        alert(result.error || "Error al guardar el videojuego");
      }

    } catch (error) {
      console.error("Error al guardar:", error);
      alert("Error al guardar el videojuego");
    }
  };

  if (loading) {
    return (
      <section className="py-20 bg-white text-black">
        <div className="max-w-6xl mx-auto px-3">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">
            CRUD de Videojuegos
          </h1>

          {/* Skeleton tabla */}
          <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-lg mb-8 border border-gray-200">
            <thead>
              <tr>
                {["IMAGEN", "ID", "TITULO", "PLATAFORMA", "GENERO", "STOCK", "PRECIO", "ACCIONES"].map((th) => (
                  <th
                    key={th}
                    className="px-5 py-3 border-b-2 border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
                  >
                    {th}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {Array.from({ length: 10 }).map((_, i) => (
                <tr key={i} className="bg-white">
                  {/* 8 columnas de skeleton */}
                  {Array.from({ length: 8 }).map((__, j) => (
                    <td key={j} className="px-5 py-3 border-b border-gray-100">
                      <div className="h-4 w-full bg-gray-200 animate-pulse rounded"></div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  if (error) return <p className="pt-28 text-center text-red-500">{error}</p>;

  return (
    <section className="py-20 bg-white text-black">
      <div className="max-w-6xl mx-auto px-3">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">
          CRUD de Videojuegos
        </h1>

        {/* Botón agregar */}
        <div className="flex justify-end mb-4">
          <button
            onClick={abrirCrear}
            className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold rounded-lg shadow-md transition-all"
          >
            + Agregar Videojuego
          </button>
        </div>

        {/* TABLA */}
        <table className="min-w-full bg-white rounded-lg overflow-hidden shadow-lg mb-8 border border-gray-200">
          <thead>
            <tr>
              <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                IMAGEN
              </th>
              {["id", "titulo", "plataforma", "genero", "stock", "precio"].map((col) => (
                <th
                  key={col}
                  onClick={() => cambiarOrden(col)}
                  className="px-5 py-3 border-b-2 border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition"
                >
                  {col.toUpperCase()} {columnaOrden === col ? (orden === "ASC" ? "▲" : "▼") : ""}
                </th>
              ))}
              <th className="px-5 py-3 border-b-2 border-gray-700 bg-[#1a1a1a] text-center text-xs font-semibold text-gray-300 uppercase tracking-wider">
                ACCIONES
              </th>
            </tr>
          </thead>
          <tbody>
            {videojuegosPagina.map((item, index) => (
              <tr
                key={item.id}
                className={`${index % 2 === 0 ? "bg-white" : "bg-gray-50"} transition hover:bg-gray-100 border-b border-gray-100`}
              >
                <td className="px-5 py-3">
                  {item.imagen ? (
                    <img
                      src={getImageUrl(item.imagen)}
                      alt={item.titulo}
                      className="w-16 h-16 object-cover rounded-lg border-2 border-gray-700"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'https://placehold.co/64x64?text=Sin+Imagen&bg=1a1a1a&fc=666';
                      }}
                    />
                  ) : (
                    <div className="w-16 h-16 bg-gray-800 rounded-lg flex items-center justify-center border-2 border-gray-700">
                      <span className="text-gray-500 text-xs text-center">Sin<br />imagen</span>
                    </div>
                  )}
                </td>
                <td className="px-5 py-3">{item.id}</td>
                <td className="px-5 py-3">{item.titulo}</td>
                <td className="px-5 py-3">{item.plataforma}</td>
                <td className="px-5 py-3">{item.genero}</td>
                <td className="px-5 py-3">{item.stock}</td>
                <td className="px-5 py-3">${item.precio}</td>

                <td className="px-5 py-3">
                  <div className="flex gap-2 justify-center">
                    <button
                      onClick={() => abrirEditar(item)}
                      className="px-3 py-1 bg-yellow-400 hover:bg-yellow-500 text-black rounded-lg transition font-medium shadow-sm"
                    >
                      Editar
                    </button>

                    <button
                      onClick={() => eliminarVideojuego(item.id)}
                      className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded transition"
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Paginación */}
        <div className="flex justify-center gap-2">
          <button disabled={numeroPagina === 1} onClick={() => setNumeroPagina(numeroPagina - 1)} className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600 disabled:opacity-50">◀</button>
          {Array.from({ length: totalPaginas }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => setNumeroPagina(i + 1)}
              className={`px-3 py-1 rounded ${numeroPagina === i + 1 ? "bg-yellow-400 text-black font-bold" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}
            >
              {i + 1}
            </button>
          ))}
          <button disabled={numeroPagina === totalPaginas} onClick={() => setNumeroPagina(numeroPagina + 1)} className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600 disabled:opacity-50">▶</button>
        </div>
      </div>

      {/* MODAL */}
      {modalAbierto && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 backdrop-blur-sm">
          <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-2xl max-h-[90vh] overflow-y-auto ring-1 ring-gray-200">
            <h2 className="text-xl font-bold mb-4 text-black">
              {modoEditar ? "Editar Videojuego" : "Agregar Videojuego"}
            </h2>

            <div className="space-y-3">
              {/* Input de URL de imagen */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre de la imagen (ej: game1.jpg)
                </label>
                <input
                  type="text"
                  placeholder="game1.jpg o /images/game1.jpg"
                  value={formData.imagen}
                  onChange={(e) => setFormData({ ...formData, imagen: e.target.value })}
                  className="w-full p-2 rounded bg-gray-50 text-black border border-gray-300 outline-none focus:ring-2 focus:ring-yellow-400"
                />
                {formData.imagen && (
                  <div className="mt-3 flex justify-center">
                    <img
                      src={getImageUrl(formData.imagen)}
                      alt="Preview"
                      className="w-32 h-32 object-cover rounded-lg border-2 border-gray-700"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'https://placehold.co/128x128?text=Sin+Imagen&bg=1a1a1a&fc=666';
                      }}
                    />
                  </div>
                )}
              </div>

              {["titulo", "plataforma", "genero"].map((campo) => (
                <div key={campo}>
                  <label className="block text-sm font-medium text-gray-300 mb-1 capitalize">
                    {campo}
                  </label>
                  <input
                    type="text"
                    placeholder={campo}
                    value={(formData as any)[campo]}
                    onChange={(e) => setFormData({ ...formData, [campo]: e.target.value })}
                    className="w-full p-2 rounded bg-gray-50 text-black border border-gray-300 outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>
              ))}

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Stock
                </label>
                <input
                  type="number"
                  placeholder="stock"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                  className="w-full p-2 rounded bg-gray-50 text-black border border-gray-300 outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Precio
                </label>
                <input
                  type="number"
                  placeholder="precio"
                  value={formData.precio}
                  onChange={(e) => setFormData({ ...formData, precio: Number(e.target.value) })}
                  className="w-full p-2 rounded bg-gray-50 text-black border border-gray-300 outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-5">
              <button
                onClick={() => setModalAbierto(false)}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded transition"
              >
                Cancelar
              </button>
              <button
                onClick={guardarVideojuego}
                className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold rounded transition shadow-md"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Videojuegos;