const Servicios = () => {
    return (
        <section id='servicios' className='py-20 bg-white text-black'>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="text-center group">
                        <div className="w-64 h-64 mx-auto mb-6 rounded-full overflow-hidden border-4 border-yellow-400 group-hover:scale-105 transition-transform duration-300">
                            <img
                                src="https://gamepackstudio.com/wp-content/uploads/2023/08/character-creation-img-2-1024x576.png"
                                alt="Diseño"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Diseño de Personajes</h3>
                        <p className="text-gray-600">
                            Creamos personajes icónicos con diseños detallados y personalidad única.
                        </p>
                    </div>

                    <div className="text-center group">
                        <div className="w-64 h-64 mx-auto mb-6 rounded-full overflow-hidden border-4 border-yellow-400 group-hover:scale-105 transition-transform duration-300">
                            <img
                                src="https://cdn1.epicgames.com/offer/0c40923dd1174a768f732a3b013dcff2/EGS_TheLastofUsPartI_NaughtyDogLLC_S2_1200x1600-41d1b88814bea2ee8cb7986ec24713e0"
                                alt="Desarrollo"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Narrativa Interactiva</h3>
                        <p className="text-gray-600">
                            Construimos historias que se adaptan a las decisiones del jugador, creando experiencias únicas.
                        </p>
                    </div>

                    <div className="text-center group">
                        <div className="w-64 h-64 mx-auto mb-6 rounded-full overflow-hidden border-4 border-yellow-400 group-hover:scale-105 transition-transform duration-300">
                            <img
                                src="https://5ca.com/wp-content/uploads/2023/10/Player-Support-jpg.webp"
                                alt="Soporte"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Música y Sonido</h3>
                        <p className="text-gray-600">
                            Producimos bandas sonoras originales y efectos de sonido inmersivos para cada juego.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Servicios;