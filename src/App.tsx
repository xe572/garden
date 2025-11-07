import { useState } from 'react'
import { plants } from './data/plants'

function App() {
  const [key, setKey] = useState('')
  const list = plants.filter(p => p.name.includes(key))

  return (
    <div className="min-h-screen bg-emerald-50 flex flex-col items-center p-4">
      <h1 className="text-3xl font-bold text-emerald-700 mt-8">园艺百科速查</h1>
      <input
        className="mt-6 px-4 py-2 border border-emerald-300 rounded w-full max-w-md"
        placeholder="输入植物名，如 番茄"
        onChange={e => setKey(e.target.value)}
      />
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {list.map(p => (
          <div key={p.id} className="bg-white rounded-xl shadow-md p-4 w-80">
            <div className="flex items-center justify-between">
              <span className="text-3xl">{p.icon}</span>
              <span className="text-sm text-gray-500">{'⭐'.repeat(p.difficulty)}</span>
            </div>
            <h2 className="text-xl font-semibold mt-2">{p.name}</h2>
            <p className="text-sm text-gray-600 mb-2">{p.tagline}</p>
            <ul className="text-sm space-y-1">
              <li><b>光照:</b> {p.light}</li>
              <li><b>浇水:</b> {p.water}</li>
              <li><b>温度:</b> {p.temp}</li>
              <li><b>贴士:</b> {p.tips}</li>
            </ul>
          </div>
        ))}
        {list.length === 0 && (
          <p className="text-gray-500">没找到，试试英文或简拼~</p>
        )}
      </div>
    </div>
  )
}

export default App
