const HeroSection = () => {
    return (
        <section
            className="relative w-full h-screen bg-cover bg-center flex items-center justify-center text-center"
            style={{ backgroundImage: "url('https://i0.wp.com/www.gameanim.com/wp-content/uploads/2014/04/Fighting_Background.gif')" }}
        >
            <div className="absolute inset-0 bg-white opacity-50"></div>
            <div className="relative z-10 px-4 flex flex-col items-center">
                <div
                    className="bg-black p-10 max-w-4xl mx-auto mb-8 flex flex-col items-center"
                    style={{ clipPath: "polygon(40px 0, 100% 0, 100% calc(100% - 40px), calc(100% - 40px) 100%, 0 100%, 0 40px)" }}
                >
                    <h1 className="!text-yellow-400 text-4xl sm:text-6xl md:text-7xl font-bold mb-4 tracking-wider">
                        PHANTOM
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-8">
                        Donde la imaginación y la tecnología se unen para crear mundos inolvidables.
                    </p>
                    <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 px-8 rounded-full transition-colors duration-300 shadow-lg transform hover:scale-105">
                        Explorar Ahora
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;