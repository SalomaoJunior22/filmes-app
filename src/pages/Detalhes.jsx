
import { useParams, Link } from 'react-router-dom'
import filmes from '../data/filmes.js'

function Detalhes() {
    const { id } = useParams()
    const filme = filmes.find((f) => f.id === Number(id))

    return (
        <div className="rounded-lg bg-white p-6 shadow">
            <p className="mb-4 text-sm text-gray-500">
                ID capturado da URL: <strong>{id}</strong>
            </p>

            {filme ? (
                <>
                    <h1 className="text-3xl font-bold text-gray-800">{filme.titulo}</h1>
                    <p className="mt-1 text-gray-500">
                        {filme.ano} • {filme.genero}
                    </p>
                    <p className="mt-2 text-yellow-600">⭐ {filme.nota}</p>
                    <p className="mt-4 text-gray-700">{filme.sinopse}</p>
                </>
            ) : (
                <h1 className="text-2xl font-bold text-red-600">Filme não encontrado</h1>
            )}

            <Link
                to="/listagem"
                className="mt-6 inline-block rounded bg-indigo-700 px-3 py-2 text-white hover:bg-indigo-500"
            >
                ← Voltar para a listagem
            </Link>
        </div>
    )
}

export default Detalhes
