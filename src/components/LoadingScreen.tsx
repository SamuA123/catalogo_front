export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-white flex flex-col items-center justify-center gap-6 z-50">

      {/* Loader circular */}
      <div className="relative w-20 h-20 animate-spin-slow-custom">
        <div className="absolute w-full h-full border-4 border-transparent border-t-black rounded-full"></div>
        <div className="absolute w-full h-full border-4 border-transparent border-b-black rounded-full"></div>
      </div>

      {/* Texto LOADING */}
      <p className="text-black text-4xl font-bold tracking-[12px] animate-pulse">
        LOADING
      </p>

      {/* Animación personalizada */}
      <style>{`
        @keyframes spinSlowCustom {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .animate-spin-slow-custom {
          animation: spinSlowCustom 1.3s linear infinite;
        }
      `}</style>
    </div>
  );
}
