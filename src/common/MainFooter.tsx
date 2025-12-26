import { FaTwitter, FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';

const MainFooter = () => {
  return (
    <footer id="main-footer" className="bg-[#0a0a0a] text-gray-400 py-10 mt-auto">
      <div className="max-w-6xl mx-auto px-3">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start space-y-8 md:space-y-0">
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="text-2xl font-bold text-white mb-2">PHANTOM</span>
            <p className="text-sm">
              &copy; {new Date().getFullYear()} Phantom Games. Todos los derechos reservados.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-bold text-white mb-3">Enlaces</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Juegos</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tienda</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Soporte</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Términos de Servicio</a></li>
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-bold text-white mb-3">Síguenos</h3>
            <div className="flex space-x-4">
              <a href="https://www.linkedin.com/in/paolofernandez/" className="text-gray-400 hover:text-white transition-colors">
                <FaTwitter size={24} />
              </a>
              <a href="https://www.linkedin.com/in/paolofernandez/" className="text-gray-400 hover:text-white transition-colors">
                <FaFacebook size={24} />
              </a>
              <a href="https://www.linkedin.com/in/paolofernandez/" className="text-gray-400 hover:text-white transition-colors">
                <FaInstagram size={24} />
              </a>
              <a href="https://www.linkedin.com/in/paolofernandez/" className="text-gray-400 hover:text-white transition-colors">
                <FaYoutube size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default MainFooter;