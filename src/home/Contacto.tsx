const Contacto = () => {
    return (
        <section className="py-20 text-black bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 items-center rounded-lg overflow-hidden shadow-2xl">
                    <div
                        className="relative h-[32rem] bg-cover bg-center rounded-l-lg"
                        style={{ backgroundImage: `url('https://img.freepik.com/free-photo/audio-headset-used-by-call-center-agents-help-clients-telecommunication-with-technology-empty-customer-service-workstation-with-headphones-computers-modern-gadgets_482257-40834.jpg?semt=ais_hybrid&w=740&q=80')` }}
                    >
                        <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
                    </div>

                    <div className="bg-white p-8 h-full rounded-r-lg shadow-xl border-t border-r border-b border-gray-100">
                        <div className="text-left mb-6">
                            <h2 className="text-4xl font-bold">
                                Contáctanos
                            </h2>
                        </div>

                        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="col-span-1">
                                <input
                                    type="text"
                                    placeholder="Nombre completo"
                                    className="w-full bg-white text-black border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                                />
                            </div>
                            <div className="col-span-1">
                                <input
                                    type="email"
                                    placeholder="Dirección de correo electrónico"
                                    className="w-full bg-white text-black border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                                />
                            </div>
                            <div className="col-span-1">
                                <input
                                    type="tel"
                                    placeholder="Número de teléfono"
                                    className="w-full bg-white text-black border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                                />
                            </div>
                            <div className="col-span-1">
                                <select
                                    className="w-full bg-white text-gray-700 border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                                >
                                    <option>Tipo de servicio</option>
                                    <option>Soporte Técnico</option>
                                    <option>Información de Juegos</option>
                                    <option>Ventas</option>
                                </select>
                            </div>
                            <div className="col-span-full">
                                <textarea
                                    rows={5}
                                    placeholder="Mensaje"
                                    className="w-full bg-white text-black border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                                ></textarea>
                            </div>
                            <div className="col-span-full">
                                <button
                                    type="submit"
                                    className="w-full bg-yellow-400 text-black font-bold py-3 rounded-md transition-colors duration-300 hover:bg-yellow-500 shadow-md"
                                >
                                    ENVIAR SOLICITUD
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contacto;