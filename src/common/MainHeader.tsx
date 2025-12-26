import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { Bars3Icon, BellIcon, ShoppingCartIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import perfilImg from '../assets/images/perfil.png'
import { useAuth } from '../context/AuthContext'
import LoginModal from '../components/LoginModal'

// Navegación pública (visible para todos)
const publicNavigation = [
  { name: 'Inicio', url: '/inicio' },
  { name: 'Juegos', url: '/videojuegos' },
  { name: 'Ofertas', url: '/ofertas' },
  { name: 'Noticias', url: '/noticias' },
]

// Navegación privada (solo para usuarios autenticados)
const privateNavigation = [
  { name: 'Mi Biblioteca', url: '/biblioteca' },
  { name: 'Soporte', url: '/soporte' },
]

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}

export default function MainHeader() {
  const location = useLocation()
  const navigate = useNavigate()
  const { isAuthenticated, logout, user } = useAuth()
  const [cartCount] = useState(2)
  const [showHeader, setShowHeader] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [showLoginModal, setShowLoginModal] = useState(false)

  // Combinar navegación según el estado de autenticación
  const navigation = isAuthenticated
    ? [...publicNavigation, ...privateNavigation]
    : publicNavigation

  const handleLogout = () => {
    logout()
    navigate('/inicio')
  }

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowHeader(false)
      } else {
        setShowHeader(true)
      }
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  return (
    <>
      <Disclosure
        as="nav"
        className={classNames(
          'fixed top-0 left-0 right-0 z-50 bg-white shadow-lg backdrop-blur-md transition-transform duration-300',
          showHeader ? 'translate-y-0' : '-translate-y-full'
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative flex h-20 items-center justify-between">
            {/* Botón menú móvil */}
            <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
              <DisclosureButton className="group inline-flex items-center justify-center rounded-md p-2 text-gray-600 hover:bg-gray-100 hover:text-black focus:outline-none">
                <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden" />
                <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block" />
              </DisclosureButton>
            </div>

            {/* Logo + Navegación */}
            <div className="flex flex-1 items-center justify-center sm:justify-start">
              <Link to="/inicio" className="flex items-center space-x-2">
                <img
                  alt="Logo de Phantom"
                  src="https://placehold.co/100x40/FFF/000?text=PHANTOM"
                  className="h-14 w-auto drop-shadow-md border border-gray-200"
                />
              </Link>

              <div className="hidden sm:ml-6 sm:block">
                <div className="flex space-x-6">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      to={item.url}
                      className={classNames(
                        location.pathname === item.url
                          ? 'text-black border-b-2 border-yellow-400'
                          : 'text-gray-600 hover:text-black hover:border-b-2 hover:border-yellow-400',
                        'px-3 py-2 text-sm font-semibold transition-all duration-200'
                      )}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Iconos a la derecha */}
            <div className="absolute inset-y-0 right-0 flex items-center space-x-4 pr-4 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
              {/* Carrito - solo visible si está autenticado */}
              {isAuthenticated && (
                <Link to="/carrito" className="relative rounded-full p-2 text-gray-600 hover:text-black hover:bg-gray-100 transition">
                  <ShoppingCartIcon className="size-6" aria-hidden="true" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-yellow-400 text-xs font-bold text-black">
                      {cartCount}
                    </span>
                  )}
                </Link>
              )}

              {/* Notificaciones - solo visible si está autenticado */}
              {isAuthenticated && (
                <button
                  type="button"
                  className="relative rounded-full p-2 text-gray-600 hover:text-black hover:bg-gray-100 transition"
                >
                  <BellIcon className="size-6" aria-hidden="true" />
                </button>
              )}

              {/* Si está autenticado: Menú de perfil */}
              {isAuthenticated ? (
                <Menu as="div" className="relative">
                  <MenuButton className="flex rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-400">
                    <img
                      alt="Usuario"
                      src={perfilImg}
                      className="size-10 rounded-full border-2 border-yellow-400 shadow-sm hover:scale-105 transition-transform"
                    />
                  </MenuButton>

                  <MenuItems
                    transition
                    className="absolute right-0 mt-3 w-48 origin-top-right rounded-lg bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
                  >
                    <div className="px-4 py-3 border-b border-gray-200">
                      <p className="text-sm text-gray-500">Conectado como</p>
                      <p className="text-sm font-medium text-black truncate">{user?.email || 'Usuario'}</p>
                    </div>
                    <MenuItem>
                      <Link to="/perfil" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-black">
                        Mi Perfil
                      </Link>
                    </MenuItem>
                    <MenuItem>
                      <Link to="/configuracion" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-black">
                        Configuración
                      </Link>
                    </MenuItem>
                    <MenuItem>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 hover:text-red-700 border-t border-gray-200"
                      >
                        Cerrar sesión
                      </button>
                    </MenuItem>
                  </MenuItems>
                </Menu>
              ) : (
                /* Si NO está autenticado: Botón de Iniciar Sesión */
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="px-4 py-2 bg-yellow-400 text-black rounded-lg font-semibold hover:bg-yellow-500 transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  Iniciar Sesión
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Menú móvil */}
        <DisclosurePanel className="sm:hidden">
          <div className="space-y-1 px-2 pt-2 pb-3 bg-white">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.url}
                className={classNames(
                  location.pathname === item.url
                    ? 'bg-gray-100 text-black'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-black',
                  'block rounded-md px-3 py-2 text-base font-medium'
                )}
              >
                {item.name}
              </Link>
            ))}

            {/* Botón de login en móvil si no está autenticado */}
            {!isAuthenticated && (
              <button
                onClick={() => setShowLoginModal(true)}
                className="w-full text-left block rounded-md px-3 py-2 text-base font-medium bg-yellow-400 text-black hover:bg-yellow-500"
              >
                Iniciar Sesión
              </button>
            )}
          </div>
        </DisclosurePanel>
      </Disclosure>

      {/* Modal de Login */}
      {showLoginModal && (
        <LoginModal onClose={() => setShowLoginModal(false)} />
      )}
    </>
  )
}