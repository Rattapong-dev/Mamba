/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Users, 
  Calendar, 
  Star, 
  ChevronRight, 
  Quote as QuoteIcon, 
  Play, 
  Search, 
  Menu, 
  X,
  ArrowRight,
  Instagram,
  Twitter,
  Facebook
} from 'lucide-react';
import { TEAMS, PLAYERS, GAMES, QUOTES } from './constants';
import { Team, Player, Game, Quote } from './types';

// --- Components ---

const Navbar = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Teams', id: 'teams' },
    { name: 'Players', id: 'players' },
    { name: 'Schedule', id: 'schedule' },
    { name: 'Standings', id: 'standings' },
    { name: 'Mamba Mentality', id: 'mamba' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-mamba-black/90 backdrop-blur-md py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => onNavigate('home')}
        >
          <div className="w-10 h-10 bg-lakers-purple rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <span className="text-lakers-gold font-black text-xl italic">M</span>
          </div>
          <span className="text-2xl font-black tracking-tighter italic uppercase">Mamba<span className="text-lakers-gold">Legacy</span></span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className="text-sm font-semibold uppercase tracking-widest hover:text-lakers-gold transition-colors"
            >
              {link.name}
            </button>
          ))}
          <button className="bg-lakers-purple text-lakers-gold px-6 py-2 rounded-full font-bold uppercase tracking-widest hover:bg-lakers-purple/80 transition-all">
            Join Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-mamba-black border-t border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onNavigate(link.id);
                  setIsMobileMenuOpen(false);
                }}
                className="text-lg font-bold uppercase tracking-widest text-left"
              >
                {link.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onExplore }: { onExplore: () => void }) => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Cinematic Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/kobe-hero/1920/1080?grayscale" 
          alt="Kobe Bryant Cinematic" 
          className="w-full h-full object-cover opacity-40 scale-105 animate-pulse-slow"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 cinematic-overlay" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-lakers-gold font-bold uppercase tracking-[0.3em] mb-4 block">The Legacy of Greatness</span>
          <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-none mb-6">
            Mamba Mentality <br />
            <span className="mamba-text-gradient">Lives On</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Explore the game. Study greatness. Immerse yourself in the world of the NBA through the lens of a legend.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={onExplore}
              className="w-full sm:w-auto bg-lakers-gold text-mamba-black px-10 py-4 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              Explore NBA Teams <ArrowRight size={20} />
            </button>
            <button className="w-full sm:w-auto border-2 border-white/20 hover:border-lakers-purple px-10 py-4 rounded-full font-black uppercase tracking-widest hover:bg-white/5 transition-all">
              Discover Kobe's Legacy
            </button>
          </div>
        </motion.div>
      </div>

      {/* Spotlight Effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-lakers-purple/20 blur-[120px] rounded-full -z-10" />
    </section>
  );
};

const LegacyHub = () => {
  const milestones = [
    { year: '1996', title: 'Drafted to NBA', desc: 'Drafted 13th overall by Charlotte Hornets, traded to Lakers.' },
    { year: '2000-02', title: 'The Three-Peat', desc: 'Won three consecutive NBA championships with Shaq.' },
    { year: '2006', title: '81-Point Game', desc: 'Scored the second-most points in a single game in NBA history.' },
    { year: '2008', title: 'NBA MVP', desc: 'Named the league\'s Most Valuable Player.' },
    { year: '2009-10', title: 'Back-to-Back', desc: 'Won two more championships and two Finals MVPs.' },
    { year: '2016', title: 'Mamba Out', desc: 'Scored 60 points in his final NBA game.' },
  ];

  return (
    <section className="py-24 bg-mamba-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black italic uppercase mb-4">Kobe Bryant <span className="text-lakers-gold">Legacy Hub</span></h2>
            <p className="text-gray-400 text-lg">A journey through the career of the Black Mamba. From a young prodigy to a global icon.</p>
          </div>
          <button className="text-lakers-gold font-bold uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
            Learn the Mamba Mindset <ChevronRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {milestones.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 rounded-2xl hover:border-lakers-gold/50 transition-colors group"
            >
              <span className="text-3xl font-black text-lakers-purple group-hover:text-lakers-gold transition-colors mb-4 block">{m.year}</span>
              <h3 className="text-xl font-bold uppercase mb-2">{m.title}</h3>
              <p className="text-gray-400 leading-relaxed">{m.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TeamsExplorer = ({ onSelectTeam }: { onSelectTeam: (team: Team) => void }) => {
  return (
    <section className="py-24 bg-mamba-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black italic uppercase mb-4">NBA <span className="text-lakers-gold">Teams Explorer</span></h2>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {['All', 'Western', 'Eastern', 'Pacific', 'Atlantic', 'Central'].map(filter => (
              <button key={filter} className="px-6 py-2 rounded-full border border-white/10 hover:border-lakers-gold text-sm font-bold uppercase tracking-widest transition-all">
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAMS.map((team) => (
            <motion.div
              key={team.id}
              whileHover={{ y: -10 }}
              className="group relative bg-mamba-gray rounded-3xl overflow-hidden cursor-pointer"
              onClick={() => onSelectTeam(team)}
            >
              <div className="aspect-square p-12 flex items-center justify-center bg-gradient-to-br from-white/5 to-transparent">
                <img src={team.logo} alt={team.name} className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
              </div>
              <div className="p-6 border-t border-white/5">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{team.city}</span>
                  <span className="text-xs font-bold text-lakers-gold uppercase tracking-widest">#{team.stats.rank}</span>
                </div>
                <h3 className="text-2xl font-black uppercase italic">{team.name}</h3>
                
                <div className="mt-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex gap-4">
                    <div className="text-center">
                      <p className="text-[10px] text-gray-500 uppercase font-bold">Wins</p>
                      <p className="font-bold">{team.stats.wins}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] text-gray-500 uppercase font-bold">Losses</p>
                      <p className="font-bold">{team.stats.losses}</p>
                    </div>
                  </div>
                  <ChevronRight className="text-lakers-gold" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MambaExperience = () => {
  const [activeQuote, setActiveQuote] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveQuote((prev) => (prev + 1) % QUOTES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-lakers-purple opacity-20" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-lakers-gold font-bold uppercase tracking-[0.3em] mb-4 block">The Experience</span>
            <h2 className="text-5xl md:text-6xl font-black italic uppercase mb-8 leading-tight">
              Train Like <br />
              <span className="text-lakers-gold">A Pro</span>
            </h2>
            <p className="text-gray-300 text-lg mb-10 leading-relaxed">
              Mamba Mentality isn't just about basketball. It's a way of life. It's about being the best version of yourself, every single day.
            </p>
            <div className="space-y-6">
              {[
                { title: 'Discipline', desc: 'The foundation of greatness is consistency.' },
                { title: 'Focus', desc: 'Eliminate distractions and master your craft.' },
                { title: 'Resilience', desc: 'Learn from failure and come back stronger.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-lakers-gold/10 flex items-center justify-center flex-shrink-0">
                    <Star className="text-lakers-gold" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase text-lakers-gold">{item.title}</h4>
                    <p className="text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-12 bg-white text-mamba-black px-10 py-4 rounded-full font-black uppercase tracking-widest hover:bg-lakers-gold transition-colors">
              Train Like a Pro
            </button>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden relative">
              <img 
                src="https://picsum.photos/seed/kobe-training/800/1000" 
                alt="Kobe Training" 
                className="w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-lakers-purple/80 to-transparent" />
              
              <div className="absolute bottom-12 left-12 right-12">
                <QuoteIcon className="text-lakers-gold mb-4" size={40} />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeQuote}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <p className="text-2xl font-bold italic leading-tight mb-4">"{QUOTES[activeQuote].text}"</p>
                    <p className="text-lakers-gold font-bold uppercase tracking-widest">— {QUOTES[activeQuote].author}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 border-2 border-lakers-gold/20 rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-lakers-purple/30 blur-[100px] rounded-full -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-mamba-dark pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-lakers-purple rounded-full flex items-center justify-center">
                <span className="text-lakers-gold font-black text-xl italic">M</span>
              </div>
              <span className="text-2xl font-black tracking-tighter italic uppercase">Mamba<span className="text-lakers-gold">Legacy</span></span>
            </div>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Celebrating the legacy of Kobe Bryant and the spirit of basketball. Explore teams, players, and the Mamba Mentality.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-lakers-gold hover:text-mamba-black transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest mb-6">Explore</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-lakers-gold transition-colors">NBA Teams</a></li>
              <li><a href="#" className="hover:text-lakers-gold transition-colors">Player Spotlight</a></li>
              <li><a href="#" className="hover:text-lakers-gold transition-colors">Game Schedule</a></li>
              <li><a href="#" className="hover:text-lakers-gold transition-colors">League Standings</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest mb-6">Legacy</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-lakers-gold transition-colors">Kobe's Career</a></li>
              <li><a href="#" className="hover:text-lakers-gold transition-colors">Mamba Mentality</a></li>
              <li><a href="#" className="hover:text-lakers-gold transition-colors">Foundation</a></li>
              <li><a href="#" className="hover:text-lakers-gold transition-colors">Highlights</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest mb-6">Newsletter</h4>
            <p className="text-gray-400 mb-4 text-sm">Get the latest NBA updates and Mamba motivation.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full bg-white/5 border border-white/10 rounded-full py-3 px-6 text-sm focus:outline-none focus:border-lakers-gold"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-lakers-gold text-mamba-black p-2 rounded-full">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500">
          <p>© 2026 Mamba Legacy. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTeam = (team: Team) => {
    setSelectedTeam(team);
    setCurrentPage('team-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen font-sans selection:bg-lakers-gold selection:text-mamba-black">
      <Navbar onNavigate={handleNavigate} />

      <main>
        {currentPage === 'home' && (
          <>
            <Hero onExplore={() => handleNavigate('teams')} />
            <LegacyHub />
            <TeamsExplorer onSelectTeam={handleSelectTeam} />
            <MambaExperience />
            
            {/* Featured Players Section */}
            <section className="py-24 bg-mamba-dark">
              <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-end mb-16">
                  <h2 className="text-4xl md:text-5xl font-black italic uppercase">Player <span className="text-lakers-gold">Spotlight</span></h2>
                  <button className="text-lakers-gold font-bold uppercase tracking-widest flex items-center gap-2">
                    View All <ChevronRight size={20} />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {PLAYERS.map((player) => (
                    <motion.div
                      key={player.id}
                      whileHover={{ scale: 1.02 }}
                      className="group relative rounded-3xl overflow-hidden bg-mamba-gray"
                    >
                      <div className="aspect-[3/4] relative">
                        <img src={player.image} alt={player.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                        <div className="absolute inset-0 bg-gradient-to-t from-mamba-black via-transparent to-transparent opacity-80" />
                        <div className="absolute top-6 right-6 w-12 h-12 bg-lakers-gold text-mamba-black rounded-full flex items-center justify-center font-black text-xl italic">
                          {player.number}
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 w-full p-8">
                        <span className="text-lakers-gold font-bold uppercase tracking-widest text-xs mb-2 block">{player.position}</span>
                        <h3 className="text-3xl font-black uppercase italic mb-4">{player.name}</h3>
                        <div className="flex gap-6 border-t border-white/10 pt-4">
                          <div>
                            <p className="text-[10px] text-gray-500 uppercase font-bold">PPG</p>
                            <p className="font-bold text-lg">{player.stats.points}</p>
                          </div>
                          <div>
                            <p className="text-[10px] text-gray-500 uppercase font-bold">RPG</p>
                            <p className="font-bold text-lg">{player.stats.rebounds}</p>
                          </div>
                          <div>
                            <p className="text-[10px] text-gray-500 uppercase font-bold">APG</p>
                            <p className="font-bold text-lg">{player.stats.assists}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Schedule Section */}
            <section className="py-24 bg-mamba-black">
              <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-end mb-16">
                  <h2 className="text-4xl md:text-5xl font-black italic uppercase">Upcoming <span className="text-lakers-gold">Matchups</span></h2>
                  <button className="text-lakers-gold font-bold uppercase tracking-widest flex items-center gap-2">
                    Full Schedule <ChevronRight size={20} />
                  </button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {GAMES.map((game) => {
                    const homeTeam = TEAMS.find(t => t.id === game.homeTeamId);
                    const awayTeam = TEAMS.find(t => t.id === game.awayTeamId);
                    return (
                      <div key={game.id} className="glass-card p-8 rounded-3xl flex items-center justify-between gap-8">
                        <div className="flex flex-col items-center gap-4 flex-1">
                          <img src={homeTeam?.logo} alt={homeTeam?.name} className="w-20 h-20 object-contain" referrerPolicy="no-referrer" />
                          <span className="font-black uppercase italic text-xl">{homeTeam?.name}</span>
                        </div>
                        <div className="text-center">
                          <span className="text-lakers-gold font-black text-3xl italic mb-2 block">VS</span>
                          <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">{game.time} ET</p>
                          <p className="text-xs font-bold text-gray-600 uppercase tracking-widest mt-1">{game.date}</p>
                        </div>
                        <div className="flex flex-col items-center gap-4 flex-1">
                          <img src={awayTeam?.logo} alt={awayTeam?.name} className="w-20 h-20 object-contain" referrerPolicy="no-referrer" />
                          <span className="font-black uppercase italic text-xl">{awayTeam?.name}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </>
        )}

        {currentPage === 'team-detail' && selectedTeam && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="pt-32 pb-24"
          >
            <div className="max-w-7xl mx-auto px-6">
              <button 
                onClick={() => handleNavigate('home')}
                className="text-lakers-gold font-bold uppercase tracking-widest flex items-center gap-2 mb-12 hover:gap-4 transition-all"
              >
                <ChevronRight className="rotate-180" size={20} /> Back to Home
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                <div className="lg:col-span-2">
                  <div className="flex items-center gap-8 mb-12">
                    <div className="w-32 h-32 bg-white/5 rounded-3xl p-6 flex items-center justify-center">
                      <img src={selectedTeam.logo} alt={selectedTeam.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <span className="text-lakers-gold font-bold uppercase tracking-[0.3em] mb-2 block">{selectedTeam.city}</span>
                      <h1 className="text-6xl md:text-7xl font-black italic uppercase leading-none">{selectedTeam.name}</h1>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-8 mb-12">
                    <div className="bg-mamba-gray p-6 rounded-2xl">
                      <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-1">Wins</p>
                      <p className="text-3xl font-black italic">{selectedTeam.stats.wins}</p>
                    </div>
                    <div className="bg-mamba-gray p-6 rounded-2xl">
                      <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-1">Losses</p>
                      <p className="text-3xl font-black italic">{selectedTeam.stats.losses}</p>
                    </div>
                    <div className="bg-mamba-gray p-6 rounded-2xl">
                      <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-1">Rank</p>
                      <p className="text-3xl font-black italic">#{selectedTeam.stats.rank}</p>
                    </div>
                  </div>

                  <div className="prose prose-invert max-w-none">
                    <h2 className="text-3xl font-black uppercase italic mb-6">Team History</h2>
                    <p className="text-gray-400 text-lg leading-relaxed mb-12">
                      {selectedTeam.history}
                    </p>
                  </div>

                  <div>
                    <h2 className="text-3xl font-black uppercase italic mb-8">Legendary Players</h2>
                    <div className="flex flex-wrap gap-4">
                      {selectedTeam.legendaryPlayers.map((player, i) => (
                        <div key={i} className="bg-lakers-purple/20 border border-lakers-purple/30 px-6 py-3 rounded-full text-lakers-gold font-bold uppercase tracking-widest">
                          {player}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-1">
                  <div className="glass-card p-8 rounded-3xl sticky top-32">
                    <h3 className="text-xl font-black uppercase italic mb-6 border-b border-white/10 pb-4">Team Info</h3>
                    <div className="space-y-6">
                      <div>
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-1">Conference</p>
                        <p className="font-bold">{selectedTeam.conference}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-1">Division</p>
                        <p className="font-bold">{selectedTeam.division}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-1">Home Arena</p>
                        <p className="font-bold">Crypto.com Arena</p>
                      </div>
                    </div>
                    <button className="w-full mt-10 bg-lakers-gold text-mamba-black py-4 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform">
                      Follow Team
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Placeholder for other pages */}
        {(currentPage === 'teams' || currentPage === 'players' || currentPage === 'schedule' || currentPage === 'standings' || currentPage === 'mamba') && (
          <div className="pt-40 pb-40 text-center">
            <h1 className="text-5xl font-black italic uppercase mb-4">{currentPage.replace('-', ' ')}</h1>
            <p className="text-gray-400">This section is coming soon. Stay focused on the goal.</p>
            <button 
              onClick={() => handleNavigate('home')}
              className="mt-8 text-lakers-gold font-bold uppercase tracking-widest"
            >
              Back to Home
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
