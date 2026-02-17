import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center p-8">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">
            🧪 UI Spikes Lab
          </h1>
          <p className="text-slate-600">
            Vite + React + Tailwind CSS - Ready for rapid prototyping
          </p>
        </div>
        
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 mb-6 text-white">
          <h2 className="text-2xl font-semibold mb-4">Interactive Counter</h2>
          <button 
            onClick={() => setCount((count) => count + 1)}
            className="bg-white text-blue-600 font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            Count is {count}
          </button>
        </div>
        
        <div className="space-y-4">
          <div className="border-l-4 border-blue-500 pl-4 py-2">
            <p className="text-slate-700">
              <span className="font-semibold">Quick Start:</span> Edit <code className="bg-slate-100 px-2 py-1 rounded">src/App.jsx</code> to start prototyping
            </p>
          </div>
          <div className="border-l-4 border-purple-500 pl-4 py-2">
            <p className="text-slate-700">
              <span className="font-semibold">Tailwind Ready:</span> Use utility classes for rapid UI development
            </p>
          </div>
          <div className="border-l-4 border-green-500 pl-4 py-2">
            <p className="text-slate-700">
              <span className="font-semibold">Hot Module Replacement:</span> Changes reflect instantly
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
