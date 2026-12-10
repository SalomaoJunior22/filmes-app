
import { Link } from 'react-router-dom'
import filmes from '../data/filmes.js'

function Listagem() {
    return (
        <div>
            <h1 className="mb-6 text-3xl font-bold text-gray-800">Listagem de filmes</h1>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filmes.map((filme) => (
                    <div key={filme.id} className="rounded-lg bg-white p-4 shadow">
                        <h2 className="text-xl font-semibold text-gray-800">{filme.titulo}</h2>
                        <p className="text-sm text-gray-500">
                            {filme.ano} • {filme.genero}
                        </p>
                        <p className="mt-2 text-yellow-600">⭐ {filme.nota}</p>
                        <Link
                            to={`/item/${filme.id}`}
                            className="mt-4 inline-block rounded bg-indigo-700 px-3 py-2 text-white hover:bg-indigo-500"
                        >
                            Ver detalhes
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Listagem
