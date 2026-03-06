function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 text-center text-white shadow-2xl max-w-md w-full">
        <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
          🚀 День 1 УСПЕХ
        </h1>
        <p className="text-xl mb-8 opacity-90">dywbby Web3 Developer 2026</p>
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">✅ Node.js v24</div>
          <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">✅ React + TypeScript</div>
        </div>
        <button className="w-full px-8 py-4 bg-gradient-to-r from-emerald-400 to-teal-500 text-lg font-bold rounded-xl hover:scale-105 transition-all shadow-xl hover:shadow-2xl">
          Connect MetaMask (Day 2)
        </button>
        <p className="mt-8 text-sm opacity-75">GitHub: dywbby/web3-learning-2026</p>
      </div>
    </div>
  );
}

export default App;