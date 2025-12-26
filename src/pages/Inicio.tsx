import { useEffect, useState } from "react";
import LoadingScreen from "../components/LoadingScreen";
import HeroSection from "../home/HeroSection";
import Servicios from "../home/Servicios";
import Contacto from "../home/Contacto";
import Integraciones from "../home/Integraciones";
import Nosotros from "../home/Nosotros";

export default function Inicio() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <LoadingScreen />;

  return (
    <>
      <HeroSection/>
      <Servicios/>
      <Nosotros/>
      <Integraciones/>
      <Contacto/>
    </>
  );
}
