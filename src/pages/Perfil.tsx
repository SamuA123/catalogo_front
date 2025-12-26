import { AtSymbolIcon, MapPinIcon, CalendarDaysIcon, UserIcon } from '@heroicons/react/24/outline'
// 🔹 Importamos la imagen local
import perfilImg from '../assets/images/perfil.png'

const Perfil = () => {
  return (
    <section id='perfil' className='py-20 bg-white text-black min-h-screen'>
      <div className="max-w-4xl mx-auto px-3">

        <div className="bg-white rounded-lg p-8 md:p-12 shadow-lg flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-12 border border-gray-200">

          {/* 🔹 Imagen local reemplazando la URL anterior */}
          <div className="shrink-0">
            <img
              src={perfilImg}
              alt="Foto de perfil"
              className="rounded-full w-36 h-36 object-cover border-4 border-yellow-400"
            />
          </div>

          <div className="flex-grow text-center md:text-left">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <UserIcon className="h-6 w-6 text-gray-400" />
                <div>
                  <h3 className="text-lg font-semibold text-black">Nombre de Usuario</h3>
                  <p className="text-gray-600">@Xorieh</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <AtSymbolIcon className="h-6 w-6 text-gray-400" />
                <div>
                  <h3 className="text-lg font-semibold text-black">Correo Electrónico</h3>
                  <p className="text-gray-600">Paoloce57@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <MapPinIcon className="h-6 w-6 text-gray-400" />
                <div>
                  <h3 className="text-lg font-semibold text-black">Ubicación</h3>
                  <p className="text-gray-600">Lima, Perú</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <CalendarDaysIcon className="h-6 w-6 text-gray-400" />
                <div>
                  <h3 className="text-lg font-semibold text-black">Miembro desde</h3>
                  <p className="text-gray-600">Enero, 2024</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Perfil
