
import { Outlet } from 'react-router-dom'
import NavBar from './NavBar.jsx'

function Layout() {
    return (
        <div className="min-h-screen bg-gray-100">
            <NavBar />
            <main className="mx-auto max-w-5xl px-4 pt-24 pb-8">
                <Outlet />
            </main>
            <footer className="py-4 text-center text-sm text-gray-500">
                Catálogo de Filmes - Projeto React Router
            </footer>
        </div>
    )
}

export default Layout
