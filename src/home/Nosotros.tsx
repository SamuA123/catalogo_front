import { PlayCircleIcon, GlobeAmericasIcon, LifebuoyIcon } from '@heroicons/react/24/solid';

const Nosotros = () => {
    return (
        <section className="py-20 bg-white text-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="relative h-[28rem] md:h-[32rem]">
                        <img
                            src="https://i.redd.it/72br7kjrcpm71.png"
                            alt="Imagen de un juego"
                            className="absolute z-10 w-3/4 h-full object-cover rounded-lg shadow-2xl"
                        />
                        <img
                            src="https://scontent.flim16-1.fna.fbcdn.net/v/t39.30808-6/453649028_508011201705199_8928835092053937714_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=110&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=n1wqJNULemkQ7kNvwGX9kFb&_nc_oc=AdkcGQGG01V2YQoioOj-7kU8lPiI6PGoj-SIGpCSCMatGOCClAWqrmXnL4cwop91oOA&_nc_zt=23&_nc_ht=scontent.flim16-1.fna&_nc_gid=ckv8ASJ7Z8Zhz5HFnePnMg&oh=00_Afb-bOCLVVMpPpTSKXznpZlb_6X7k-vKbROL9zfnfHaYdA&oe=68D29E9E"
                            alt="Personaje del juego"
                            className="absolute z-20 w-1/2 h-2/3 object-cover rounded-lg shadow-2xl border-4 border-yellow-400 bottom-0 right-0"
                        />
                        <div className="absolute top-8 right-8 w-48 h-48 rounded-full overflow-hidden border-4 border-dashed border-yellow-400 shadow-2xl z-20 bg-black flex items-center justify-center">
                            <img
                                src="https://placehold.co/192x192/0a0a0a/FFE500?text=PHANTOM"
                                alt="Logo de la empresa"
                                className="w-2/3 h-2/3 object-contain"
                            />
                        </div>
                    </div>

                    <div className="text-left">
                        <p className="text-gray-600 text-sm uppercase font-bold mb-2">
                            BIENVENIDOS A PHANTOM
                        </p>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                            Somos Creadores de Mundos
                        </h2>
                        <p className="text-gray-600 mb-3">
                            En Phantom, nos dedicamos a construir experiencias de juego que trascienden la pantalla. Nuestro equipo de desarrolladores y artistas trabaja incansablemente para dar vida a universos únicos y narrativas que resuenan con los jugadores.
                        </p>

                        <div className="border-l-4 border-gray-600 pl-4">
                            <p className="text-gray-800 font-semibold text-lg">
                                Nuestro portafolio incluye docenas de proyectos exitosos que demuestran nuestra dedicación y calidad.
                            </p>
                        </div>

                        <div className="flex flex-col mt-6 md:flex-row items-center justify-between space-y-8 md:space-y-0 md:space-x-8">
                            <ul className="space-y-6 md:flex-1">
                                <li className="flex items-center space-x-3">
                                    <GlobeAmericasIcon className="h-6 w-6 text-gray-600" />
                                    <span className="text-lg font-semibold">Comunidad Global</span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    <LifebuoyIcon className="h-6 w-6 text-gray-600" />
                                    <span className="text-lg font-semibold">Soporte 24/7</span>
                                </li>
                                <li>                        <button className="bg-yellow-400 text-black font-bold py-3 px-8 rounded-md transition-colors duration-300 hover:bg-yellow-500 shadow-md">
                                    CONOCE MÁS
                                </button></li>
                            </ul>

                            <div className="relative w-40 h-40 rounded-lg overflow-hidden shadow-xl flex-shrink-0">
                                <img
                                    src="https://wallpapers.com/images/featured/hollow-knight-82dd1lgxpbzdrhqw.jpg"
                                    alt="Video trailer"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 flex items-center justify-center bg-[#0a0a0a] opacity-80">
                                    <PlayCircleIcon className="h-12 w-12 text-white cursor-pointer" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Nosotros;