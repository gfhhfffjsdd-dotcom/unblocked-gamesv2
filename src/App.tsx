/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Search, 
  Maximize2, 
  ChevronLeft, 
  Flame, 
  Clock, 
  Star,
  X,
  Play
} from 'lucide-react';
import gamesData from './games.json';

interface Game {
  id: string;
  title: string;
  description: string;
  url: string;
  category: string;
  thumbnail: string;
}

export default function App() {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredGames, setFilteredGames] = useState<Game[]>(gamesData);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    const filtered = gamesData.filter(game => 
      game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredGames(filtered);
  }, [searchQuery]);

  const closeGame = () => setSelectedGame(null);

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white font-sans selection:bg-indigo-500 selection:text-white">
      {/* Background Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/20 blur-[120px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav id="navbar" className="sticky top-0 z-40 bg-[#0A0A0B]/80 backdrop-blur-md border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
            <Gamepad2 className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">NEXUS<span className="text-indigo-500">GAMES</span></h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-medium">Unblocked Platform</p>
          </div>
        </div>

        <div className="flex-1 max-w-md mx-8 hidden md:block">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-indigo-400 transition-colors" />
            <input 
              type="text" 
              placeholder="Search games or categories..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all placeholder:text-white/20"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full text-sm font-medium transition-colors border border-white/10">
            <Star className="w-4 h-4 text-yellow-500" />
            Favorites
          </button>
        </div>
      </nav>

      <main className="relative flex min-h-[calc(100vh-73px)]">
        {/* Sidebar */}
        <aside className={`hidden lg:flex flex-col w-64 border-r border-white/5 p-6 gap-8 bg-[#0A0A0B] transition-all ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full absolute'}`}>
          <section>
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-white/30 font-bold mb-4">Discover</h3>
            <ul className="space-y-2">
              <SidebarItem icon={<Flame className="w-4 h-4" />} label="Trending" active />
              <SidebarItem icon={<Clock className="w-4 h-4" />} label="New Arrivals" />
              <SidebarItem icon={<Star className="w-4 h-4" />} label="Top Rated" />
            </ul>
          </section>

          <section>
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-white/30 font-bold mb-4">Categories</h3>
            <ul className="space-y-2">
              <SidebarItem label="Action" dot />
              <SidebarItem label="Puzzle" dot />
              <SidebarItem label="Arcade" dot />
              <SidebarItem label="Strategy" dot />
              <SidebarItem label="Sports" dot />
            </ul>
          </section>
        </aside>

        {/* Content Area */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto">
          {/* Mobile Search */}
          <div className="md:hidden mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input 
                type="text" 
                placeholder="Search games..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-sm focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight mb-1">
                {searchQuery ? `Searching for "${searchQuery}"` : "Featured Games"}
              </h2>
              <p className="text-white/40 text-sm">Showing the most popular unblocked titles today.</p>
            </div>
          </div>

          {/* Game Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredGames.map((game, index) => (
                <GameCard 
                  key={game.id} 
                  game={game} 
                  index={index}
                  onClick={() => setSelectedGame(game)} 
                />
              ))}
            </AnimatePresence>
          </div>

          {filteredGames.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-white/20" />
              </div>
              <h3 className="text-lg font-medium">No games found</h3>
              <p className="text-white/40">Try searching for something else.</p>
            </div>
          )}
        </div>
      </main>

      {/* Game Overlay */}
      <AnimatePresence>
        {selectedGame && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col"
          >
            {/* Player Header */}
            <div className="p-4 flex items-center justify-between bg-[#0A0A0B] border-b border-white/10">
              <div className="flex items-center gap-4">
                <button 
                  onClick={closeGame}
                  className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <div>
                  <h2 className="text-lg font-bold leading-tight">{selectedGame.title}</h2>
                  <p className="text-xs text-white/40 uppercase tracking-widest">{selectedGame.category}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-white/5 rounded-lg transition-colors text-white/60">
                  <Maximize2 className="w-5 h-5" />
                </button>
                <button 
                  onClick={closeGame}
                  className="p-2 hover:bg-red-500/20 hover:text-red-500 rounded-lg transition-colors text-white/60"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Iframe Wrapper */}
            <div className="flex-1 bg-black relative">
              <iframe 
                src={selectedGame.url}
                className="w-full h-full border-0"
                title={selectedGame.title}
                allowFullScreen
              />
            </div>
            
            {/* Footer / Controls */}
            <div className="p-4 bg-[#0A0A0B] border-t border-white/10 flex items-center justify-center">
              <p className="text-xs text-white/20">Press ESC to exit full screen • Nexus Games v1.0</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function GameCard({ game, index, onClick }: { game: Game, index: number, onClick: () => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -8 }}
      onClick={onClick}
      className="group relative bg-[#121214] border border-white/5 rounded-2xl overflow-hidden cursor-pointer shadow-2xl h-[280px]"
      id={`game-${game.id}`}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-60 group-hover:opacity-80 transition-opacity" />
      
      <img 
        src={game.thumbnail} 
        alt={game.title}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      <div className="absolute inset-x-0 bottom-0 p-5 z-20">
        <span className="inline-block px-2 py-0.5 bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 rounded text-[10px] font-bold uppercase tracking-wider mb-2">
          {game.category}
        </span>
        <h3 className="text-lg font-bold mb-1 group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{game.title}</h3>
        <p className="text-xs text-white/40 line-clamp-1 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          {game.description}
        </p>
      </div>

      <div className="absolute inset-0 z-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center shadow-xl shadow-indigo-600/40 scale-50 group-hover:scale-100 transition-transform">
          <Play className="text-white fill-current w-6 h-6 ml-1" />
        </div>
      </div>
    </motion.div>
  );
}

function SidebarItem({ icon, label, active = false, dot = false }: { icon?: React.ReactNode, label: string, active?: boolean, dot?: boolean }) {
  return (
    <li>
      <button className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${active ? 'bg-indigo-600/10 text-indigo-400' : 'text-white/40 hover:text-white hover:bg-white/5'}`}>
        {icon}
        {dot && <span className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-indigo-500' : 'bg-white/20'}`} />}
        {label}
      </button>
    </li>
  );
}
