import { useState } from 'react';

const JuegosDinamicos = () => {
    const [backgroundImage, setBackgroundImage] = useState('https://images.hdqwalls.com/wallpapers/elden-ring-2024-4k-ga.jpg');
    const [activeColumn, setActiveColumn] = useState(1);

    const handleMouseEnter = (imageURL: string, columnId: number) => {
        setBackgroundImage(imageURL);
        setActiveColumn(columnId);
    };

    return (
        <section
            className="relative w-full h-[800px] flex items-end bg-cover bg-center transition-all duration-500"
            style={{ backgroundImage: `url(${backgroundImage})` }}
        >
            <div className="absolute inset-0 bg-opacity-10"></div>

            <div className="relative z-10 w-full h-full grid grid-cols-4">
                <div
                    className="relative flex items-end p-8 text-white transition-all duration-500 hover:bg-yellow-400 hover:text-black opacity-80"
                    onMouseEnter={() => handleMouseEnter('https://images.hdqwalls.com/wallpapers/elden-ring-2024-4k-ga.jpg', 1)}
                >
                    <div className="relative z-10">
                        <span className={`text-6xl font-extrabold mb-4 inline-block transition-all duration-500 ${activeColumn === 1 ? 'opacity-100' : 'opacity-70'}`}>01</span>
                        <h4 className={`text-xl font-bold mb-2 transition-all duration-500 ${activeColumn === 1 ? 'opacity-100' : 'opacity-0'}`}>Elden Ring</h4>
                        <p className={`text-sm transition-all duration-500 ${activeColumn === 1 ? 'opacity-100' : 'opacity-0'}`}>Explora un vasto mundo de fantasía oscura y derrota a sus semidioses.</p>
                    </div>
                </div>
                <div
                    className="relative flex items-end p-8 text-white transition-all duration-500 hover:bg-yellow-400 hover:text-black opacity-80"
                    onMouseEnter={() => handleMouseEnter('https://images.wallpapersden.com/image/download/4k-dark-souls-3-gaming_bWZnZ2iUmZqaraWkpJRobWllrWdma2U.jpg', 2)}
                >
                    <div className="relative z-10">
                        <span className={`text-6xl font-extrabold mb-4 inline-block transition-all duration-500 ${activeColumn === 2 ? 'opacity-100' : 'opacity-70'}`}>02</span>
                        <h4 className={`text-xl font-bold mb-2 transition-all duration-500 ${activeColumn === 2 ? 'opacity-100' : 'opacity-0'}`}>Dark Souls</h4>
                        <p className={`text-sm transition-all duration-500 ${activeColumn === 2 ? 'opacity-100' : 'opacity-0'}`}>Enfréntate a desafíos abrumadores en un mundo interconectado lleno de secretos.</p>
                    </div>
                </div>
                <div
                    className="relative flex items-end p-8 text-white transition-all duration-500 hover:bg-yellow-400 hover:text-black opacity-80"
                    onMouseEnter={() => handleMouseEnter('https://images3.alphacoders.com/137/1374628.jpg', 3)}
                >
                    <div className="relative z-10">
                        <span className={`text-6xl font-extrabold mb-4 inline-block transition-all duration-500 ${activeColumn === 3 ? 'opacity-100' : 'opacity-70'}`}>03</span>
                        <h4 className={`text-xl font-bold mb-2 transition-all duration-500 ${activeColumn === 3 ? 'opacity-100' : 'opacity-0'}`}>Cuphead</h4>
                        <p className={`text-sm transition-all duration-500 ${activeColumn === 3 ? 'opacity-100' : 'opacity-0'}`}>Una acción intensa de "corre y dispara" con un estilo visual de los años 30.</p>
                    </div>
                </div>
                <div
                    className="relative flex items-end p-8 text-white transition-all duration-500 hover:bg-yellow-400 hover:text-black opacity-80"
                    onMouseEnter={() => handleMouseEnter('https://i.imgur.com/nNoKuo7.jpeg', 4)}
                >
                    <div className="relative z-10">
                        <span className={`text-6xl font-extrabold mb-4 inline-block transition-all duration-500 ${activeColumn === 4 ? 'opacity-100' : 'opacity-70'}`}>04</span>
                        <h4 className={`text-xl font-bold mb-2 transition-all duration-500 ${activeColumn === 4 ? 'opacity-100' : 'opacity-0'}`}>Hollow Knight: Silksong</h4>
                        <p className={`text-sm transition-all duration-500 ${activeColumn === 4 ? 'opacity-100' : 'opacity-0'}`}>Una nueva aventura como Hornet, la princesa y protectora, en un reino nuevo.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default JuegosDinamicos;