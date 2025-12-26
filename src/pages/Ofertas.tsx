const Ofertas = () => {
    return (
        <section id='ofertas' className='py-20 bg-white text-black min-h-screen'>
            <div className="max-w-6xl mx-auto px-3">
                <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">Ofertas</h1>

                <div className="bg-white text-black rounded-lg p-8 md:p-12 shadow-lg border border-gray-200">
                    {/* Aquí puedes mapear tus datos de ofertas para crear las tarjetas */}
                    <p className="text-center text-gray-600">
                        Aquí se mostrarán las ofertas.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Ofertas;