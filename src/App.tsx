import { Analytics } from '@vercel/analytics/react';

function App() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-12">
            <h1 className="text-4xl font-bold text-blue-600 mb-2">
              YOJA
            </h1>
            <p className="text-xl text-gray-600">
              Plateforme d'apprentissage du français ludique et interactive
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Pour les élèves du primaire au Maroc (1A à 6A)
            </p>
          </header>
          
          <main className="text-center">
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Bienvenue sur YOJA!
              </h2>
              <p className="text-gray-600">
                Votre plateforme d'apprentissage du français est en cours de développement.
              </p>
            </div>
          </main>
        </div>
      </div>
      <Analytics />
    </>
  );
}

export default App;
