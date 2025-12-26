export interface Videojuego {
  id: number;
  titulo: string;
  plataforma: string;
  genero: string;
  stock: number;
  precio: number;
  imagen: string; // URL de la imagen desde tu API
}