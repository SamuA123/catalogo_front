import {
    UserIcon,
    ShieldCheckIcon,
    BellAlertIcon,
    LockClosedIcon,
    PencilSquareIcon,
    KeyIcon,
    TrashIcon
} from '@heroicons/react/24/outline';

const Configuracion = () => {
    return (
        <section id='configuracion' className='py-20 bg-white text-black min-h-screen'>
            <div className="max-w-6xl mx-auto px-3">

                <div className="bg-white text-black rounded-lg p-8 md:p-12 shadow-lg flex flex-col md:flex-row space-y-8 md:space-y-0 md:space-x-12 border border-gray-200">
                    <div className="flex-none w-full md:w-1/4">
                        <ul className="space-y-2">
                            <li>
                                <a href="#" className="flex items-center space-x-3 py-2 px-4 rounded-md bg-yellow-50 font-semibold transition-colors duration-200 hover:bg-yellow-100 text-black">
                                    <UserIcon className="h-6 w-6" />
                                    <span>Cuenta</span>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="flex items-center space-x-3 py-2 px-4 rounded-md transition-colors duration-200 hover:bg-gray-100 text-gray-700 hover:text-black">
                                    <ShieldCheckIcon className="h-6 w-6" />
                                    <span>Privacidad</span>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="flex items-center space-x-3 py-2 px-4 rounded-md transition-colors duration-200 hover:bg-gray-100 text-gray-700 hover:text-black">
                                    <BellAlertIcon className="h-6 w-6" />
                                    <span>Notificaciones</span>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="flex items-center space-x-3 py-2 px-4 rounded-md transition-colors duration-200 hover:bg-gray-100 text-gray-700 hover:text-black">
                                    <LockClosedIcon className="h-6 w-6" />
                                    <span>Seguridad</span>
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="flex-grow">
                        <h2 className="text-3xl font-bold mb-4">Configuración de la Cuenta</h2>
                        <p className="text-gray-600 mb-6">
                            Gestiona tu información personal, correo electrónico y contraseña.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center space-x-3">
                                <PencilSquareIcon className="h-6 w-6 text-gray-400" />
                                <div>
                                    <h3 className="text-lg font-semibold text-black">Información Personal</h3>
                                    <p className="text-gray-600">Aquí puedes editar tu nombre, fecha de nacimiento y otros detalles.</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <KeyIcon className="h-6 w-6 text-gray-400" />
                                <div>
                                    <h3 className="text-lg font-semibold text-black">Cambiar Contraseña</h3>
                                    <p className="text-gray-600">Actualiza tu contraseña para mantener tu cuenta segura.</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <TrashIcon className="h-6 w-6 text-gray-400" />
                                <div>
                                    <h3 className="text-lg font-semibold text-black">Eliminar Cuenta</h3>
                                    <p className="text-gray-600">Si lo deseas, puedes eliminar tu cuenta permanentemente.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Configuracion;