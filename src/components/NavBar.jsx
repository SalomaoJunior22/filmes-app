import { useState } from 'react'
import { NavLink } from 'react-router-dom'

function NavBar() {
    const [aberto, setAberto] = useState(false)

    const classeLink = ({ isActive }) =>
        isActive
            ? 'block rounded px-3 py-2 bg-white text-indigo-700 font-semibold'
            : 'block rounded px-3 py-2 text-white hover:bg-indigo-500'

    return (
        <nav className="fixed top-0 left-0 z-10 w-full bg-indigo-700 shadow">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
                <span className="text-xl font-bold text-white">🎬 Filmes</span>

                <button
                    className="rounded px-3 py-1 text-white md:hidden"
                    onClick={() => setAberto(!aberto)}
                >
                    ☰
                </button>

                <ul
                    className={`${aberto ? 'flex' : 'hidden'
                        } absolute left-0 top-full w-full flex-col gap-1 bg-indigo-700 p-4 md:static md:flex md:w-auto md:flex-row md:p-0`}
                >
                    <li>
                        <NavLink to="/" end className={classeLink} onClick={() => setAberto(false)}>
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/listagem" className={classeLink} onClick={() => setAberto(false)}>
                            Listagem
                        </NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    )
}

export default NavBar