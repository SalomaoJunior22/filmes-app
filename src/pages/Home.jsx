
import { Link } from 'react-router-dom'

function Home() {
    return (
        <div className="rounded-lg bg-white p-8 text-center shadow">
            <h1 className="text-4xl font-bold text-gray-800">🎬 Catálogo de Filmes</h1>
            <p className="mt-4 text-gray-600">
                Bem-vindo! Explore a nossa lista de filmes e veja os detalhes de cada um.
            </p>
            <Link
                to="/listagem"
                className="mt-6 inline-block rounded bg-indigo-700 px-4 py-2 text-white hover:bg-indigo-500"
            >
                Ver filmes
            </Link>
        </div>
    )
}

export default Home
