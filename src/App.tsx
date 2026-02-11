import { useState, useEffect } from 'react'
import { Music, Palette, Dribbble, Heart, Sparkles, Play, Star, Cake, PartyPopper } from 'lucide-react'

function App() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showConfetti, setShowConfetti] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const images = [
    '/WhatsApp_Image_2026-02-12_at_00.04.36_(1).jpeg',
    '/WhatsApp_Image_2026-02-12_at_00.04.36.jpeg',
    '/WhatsApp_Image_2026-02-12_at_00.04.37.jpeg',
    '/WhatsApp_Image_2026-02-12_at_00.04.43.jpeg',
    '/WhatsApp_Image_2026-02-12_at_00.04.45.jpeg'
  ]

  const songs = [
    {
      title: 'Snowman',
      artist: 'Sia',
      link: 'https://www.youtube.com/results?search_query=snowman+sia',
      color: 'from-cyan-400 to-blue-500'
    },
    {
      title: 'Abhi Na Jao Chod Kar',
      artist: 'A Timeless Classic',
      link: 'https://www.youtube.com/results?search_query=abhi+na+jao+chod+kar',
      color: 'from-rose-400 to-pink-500'
    }
  ]

  useEffect(() => {
    setShowConfetti(true)
    const timer = setTimeout(() => setShowConfetti(false), 5000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-orange-950 to-slate-950 text-white overflow-x-hidden relative">
      <div className="fixed inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(249, 115, 22, 0.15) 0%, transparent 50%)`
        }}
      />

      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(60)].map((_, i) => {
            const icons = [Sparkles, Star, Heart, Cake, PartyPopper]
            const Icon = icons[i % icons.length]
            const colors = ['text-yellow-400', 'text-orange-400', 'text-cyan-400', 'text-pink-400', 'text-rose-400']
            return (
              <div
                key={i}
                className="absolute animate-fall"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${3 + Math.random() * 2}s`
                }}
              >
                <Icon className={colors[i % colors.length]} size={24} />
              </div>
            )
          })}
        </div>
      )}

      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/10 to-transparent"></div>
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-gradient-to-r from-orange-500/20 to-cyan-500/20 blur-xl"
              style={{
                width: `${Math.random() * 300 + 100}px`,
                height: `${Math.random() * 300 + 100}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `bounce-slow ${3 + Math.random() * 2}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-8 animate-bounce-slow">
            <div className="relative inline-block">
              <Cake className="w-20 h-20 mx-auto text-orange-400 fill-orange-400" />
              <Sparkles className="w-8 h-8 absolute -top-2 -right-2 text-yellow-300 animate-pulse" />
            </div>
          </div>
          <h1 className="text-7xl md:text-9xl font-bold mb-4 bg-gradient-to-r from-orange-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent animate-fade-in drop-shadow-2xl">
            Happy Birthday
          </h1>
          <h2 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-cyan-400 via-orange-400 to-pink-500 bg-clip-text text-transparent animate-slide-up">
            ARYAN!
          </h2>
          <p className="text-2xl md:text-3xl text-orange-200 mb-8 animate-slide-up font-semibold">
            To the most incredible friend
          </p>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed animate-slide-up-delay">
            This day is all about celebrating YOU and the amazing person you are.
            Here's to more memories, laughter, and epic adventures together!
          </p>
        </div>
      </section>

      <section className="py-20 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-pink-400 via-orange-400 to-cyan-400 bg-clip-text text-transparent">
              Capturing Aryan's Moments
            </h2>
            <p className="text-gray-300 text-lg">Memories that make us smile</p>
          </div>
          <div className="relative aspect-[16/10] max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-orange-500/30">
            <div className="relative w-full h-full">
              {images.map((img, index) => (
                <img
                  key={img}
                  src={img}
                  alt={`Memory ${index + 1}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                    index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-2">
                  <Heart className="w-6 h-6 text-pink-400 fill-pink-400 animate-pulse" />
                  <p className="text-white text-xl font-semibold">Memory #{currentImageIndex + 1}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-3 mt-8">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  index === currentImageIndex
                    ? 'bg-gradient-to-r from-orange-500 to-pink-500 w-12 shadow-lg shadow-orange-500/50'
                    : 'bg-gray-600 hover:bg-gray-500 w-3'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-orange-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
              What Makes Aryan Special
            </h2>
            <p className="text-gray-300 text-lg">Your passions light up the world</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group relative bg-gradient-to-br from-orange-500/20 to-amber-500/20 p-8 rounded-3xl border-2 border-orange-500/40 hover:border-orange-400 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/30 backdrop-blur-sm">
              <div className="absolute top-4 right-4">
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400 animate-pulse" />
              </div>
              <div className="bg-gradient-to-br from-orange-500 to-amber-600 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-orange-500/50">
                <Dribbble className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-bold mb-4 text-orange-300">Basketball</h3>
              <p className="text-gray-300 leading-relaxed">
                A true passion that brings out the competitive spirit and drive. The game is where dedication meets determination.
              </p>
            </div>

            <div className="group relative bg-gradient-to-br from-pink-500/20 to-rose-500/20 p-8 rounded-3xl border-2 border-pink-500/40 hover:border-pink-400 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/30 backdrop-blur-sm">
              <div className="absolute top-4 right-4">
                <Star className="w-6 h-6 text-pink-400 fill-pink-400 animate-pulse" />
              </div>
              <div className="bg-gradient-to-br from-pink-500 to-rose-600 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-pink-500/50">
                <Palette className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-bold mb-4 text-pink-300">Art</h3>
              <p className="text-gray-300 leading-relaxed">
                A creative perspective that brings unique vision to everything. Art is about expressing yourself and seeing the world differently.
              </p>
            </div>

            <div className="group relative bg-gradient-to-br from-cyan-500/20 to-blue-500/20 p-8 rounded-3xl border-2 border-cyan-500/40 hover:border-cyan-400 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/30 backdrop-blur-sm">
              <div className="absolute top-4 right-4">
                <Star className="w-6 h-6 text-cyan-400 fill-cyan-400 animate-pulse" />
              </div>
              <div className="bg-gradient-to-br from-cyan-500 to-blue-600 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-cyan-500/50">
                <Music className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-bold mb-4 text-cyan-300">Music</h3>
              <p className="text-gray-300 leading-relaxed">
                Every beat tells a story. Music connects us all and makes every moment more meaningful and memorable.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Music className="w-10 h-10 text-cyan-400 animate-bounce" />
              <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                Our Soundtrack
              </h2>
              <Music className="w-10 h-10 text-pink-400 animate-bounce" style={{ animationDelay: '0.5s' }} />
            </div>
            <p className="text-gray-300 text-lg">
              Songs that echo our friendship and memories
            </p>
          </div>
          <div className="space-y-6">
            {songs.map((song, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-r from-slate-800/60 to-slate-700/60 p-8 rounded-3xl border-2 border-slate-600/50 hover:border-orange-400 transition-all duration-300 hover:transform hover:translate-x-3 backdrop-blur-sm shadow-xl hover:shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-6">
                    <div className={`bg-gradient-to-br ${song.color} w-20 h-20 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                      <Music className="w-10 h-10" />
                    </div>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{song.title}</h3>
                      <p className="text-gray-400 text-lg">{song.artist}</p>
                    </div>
                  </div>
                  <a
                    href={song.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center gap-3 hover:scale-110 shadow-lg shadow-orange-500/30"
                  >
                    <Play className="w-6 h-6 fill-white" />
                    Listen Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <Heart className="w-16 h-16 text-pink-500 fill-pink-500 animate-pulse" />
            <Heart className="w-12 h-12 text-orange-500 fill-orange-500 animate-pulse" style={{ animationDelay: '0.3s' }} />
            <Heart className="w-16 h-16 text-cyan-500 fill-cyan-500 animate-pulse" style={{ animationDelay: '0.6s' }} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-pink-400 via-orange-400 to-cyan-400 bg-clip-text text-transparent">
            A Special Message for Aryan
          </h2>
          <div className="relative bg-gradient-to-br from-slate-800/70 to-slate-700/70 p-10 md:p-16 rounded-3xl border-2 border-orange-400/40 shadow-2xl backdrop-blur-sm">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-orange-500/30 to-pink-500/30 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-full blur-2xl"></div>

            <div className="relative z-10">
              <div className="mb-8">
                <p className="text-2xl md:text-3xl text-orange-300 leading-relaxed mb-4 font-semibold italic">
                  "Abhi na jao chod kar..."
                </p>
                <p className="text-xl md:text-2xl text-cyan-300 italic">
                  "ke dil abhi bhara nahi..."
                </p>
              </div>

              <div className="space-y-6 text-lg md:text-xl text-gray-200 leading-relaxed">
                <p>
                  <span className="text-orange-400 font-bold">Aryan</span>, wishing you the happiest birthday!
                  Every moment with you has been amazing. Your energy, your passion for the things you love,
                  and the way you approach life with such positivity is truly inspiring.
                </p>
                <p>
                  You have this incredible ability to make people around you feel good.
                  Whether it's your love for basketball, art, or music, everything you do reflects
                  who you are—<span className="text-pink-400 font-bold">genuine and awesome</span>.
                </p>
                <p className="text-cyan-300 font-semibold text-xl md:text-2xl">
                  May this year bring you endless happiness, success in everything you do, and memories that last forever!
                </p>
              </div>

              <div className="mt-12 pt-8 border-t border-orange-500/30">
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
                  Happy Birthday, Aryan!
                </p>
                <p className="text-gray-400 mt-4 text-lg">
                  Wishing you all the best on your special day!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 text-center text-gray-500 relative z-10">
        <div className="mb-4">
          <Sparkles className="w-8 h-8 mx-auto text-orange-400" />
        </div>
        <p className="text-base">Made with love for the most amazing friend, Aryan</p>
      </footer>
    </div>
  )
}

export default App
