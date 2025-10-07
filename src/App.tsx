import { ArrowRight, Facebook, Instagram, Linkedin } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-[#0a1628] text-white">
      <nav className="container mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center font-bold text-white">
            M
          </div>
          <span className="text-xl font-bold">JENNA</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#home" className="text-white hover:text-blue-400 transition border-b-2 border-blue-500 pb-1">HOME</a>
          <a href="#about" className="text-gray-300 hover:text-blue-400 transition">ABOUT ME</a>
          <a href="#projects" className="text-gray-300 hover:text-blue-400 transition">PROJECTS</a>
          <a href="#services" className="text-gray-300 hover:text-blue-400 transition">SERVICES</a>
          <a href="#contact" className="text-gray-300 hover:text-blue-400 transition">CONTACT</a>
        </div>

        <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-full transition">
          LET'S TALK
        </button>
      </nav>

      <section className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gray-400 text-sm tracking-wider mb-4">JENNA ORTEGA</p>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              HAY! I'M JENNA<br />
              <span className="text-blue-400">I'M A DESIGNE</span>
              <span className="text-white"> |</span>
            </h1>
            <p className="text-gray-400 mb-8 leading-relaxed max-w-md">
              Yet bed any for travelling assistance indulgence unpleasing. Not thoughts all exercise blessing. Indulgence way everything joy alteration boisterous the attachment.
            </p>
            <div className="flex items-center gap-4">
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full flex items-center gap-2 transition">
                GET IN TOUCH <ArrowRight size={20} />
              </button>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition">
                  <Facebook size={20} />
                </a>
                <a href="#" className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-700 transition">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute top-0 right-0 w-full h-full">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent"
                    style={{
                      top: `${i * 12.5}%`,
                      opacity: 0.3
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="relative z-10">
              <img
                src="/image.png"
                alt="Jenna Ortega"
                className="w-full max-w-md mx-auto rounded-lg"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-green-500/20 rounded-full blur-3xl"></div>
            <div className="absolute top-20 -right-10 w-24 h-24 bg-green-500/20 rounded-full blur-2xl"></div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-12">
        <div className="flex flex-wrap justify-center items-center gap-12 opacity-40">
          <div className="text-2xl font-bold">⚡ logoipsum®</div>
          <div className="text-2xl font-bold">|||  LOGOIPSUM</div>
          <div className="text-2xl font-bold">⚡ logoipsum®</div>
          <div className="text-2xl font-bold">|||  LOGOIPSUM</div>
          <div className="text-2xl font-bold">⚡ logoipsum®</div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute -left-20 top-1/2 transform -translate-y-1/2">
              <div className="w-48 h-48 rounded-full border-4 border-blue-500/30">
                {[...Array(60)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-blue-500"
                    style={{
                      top: '50%',
                      left: '50%',
                      transform: `rotate(${i * 6}deg) translateY(-${24 + (i % 3) * 2}px)`
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="relative bg-gradient-to-br from-[#1a2744] to-[#0d1421] rounded-3xl p-8 border border-gray-700">
              <img
                src="/image.png"
                alt="Jenna Ortega Professional"
                className="w-full rounded-2xl"
              />
            </div>
          </div>

          <div>
            <p className="text-blue-400 text-sm tracking-wider mb-4">ABOUT US</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              I AM AVAILABLE FOR <span className="text-blue-400">UI<br />UX DESIGN</span> PROJECT
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Section 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.
            </p>

            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="bg-[#1a2744] p-4 rounded-lg">
                <div className="text-3xl font-bold mb-1">280+</div>
                <div className="text-gray-400 text-sm">Google Review</div>
              </div>
              <div className="bg-[#1a2744] p-4 rounded-lg">
                <div className="text-3xl font-bold mb-1">15+</div>
                <div className="text-gray-400 text-sm">Years Experience</div>
              </div>
              <div className="bg-[#1a2744] p-4 rounded-lg">
                <div className="text-3xl font-bold mb-1">49+</div>
                <div className="text-gray-400 text-sm">Award Winning</div>
              </div>
            </div>

            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full flex items-center gap-2 transition">
              GET IN TOUCH <ArrowRight size={20} />
            </button>

            <div className="absolute right-0 top-1/2 transform translate-x-20 -translate-y-1/2">
              <div className="w-32 h-32 rounded-full border-4 border-blue-500/30">
                {[...Array(40)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-blue-500"
                    style={{
                      top: '50%',
                      left: '50%',
                      transform: `rotate(${i * 9}deg) translateY(-${16 + (i % 2) * 2}px)`
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-gray-400 text-sm tracking-wider mb-4">MY WORK</p>
          <h2 className="text-4xl md:text-5xl font-bold">RECENT PROJECT</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-[#1a2744] to-[#0d1421] rounded-2xl overflow-hidden border border-gray-700 hover:border-blue-500 transition group">
            <div className="aspect-video bg-gradient-to-br from-pink-200 to-purple-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-black/20 p-6">
                <div className="text-sm text-gray-800 mb-2">Digital Graphic Apps</div>
                <div className="text-2xl font-bold text-gray-900">Under One, Umbrella</div>
              </div>
            </div>
            <div className="p-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-1">Website Design</h3>
                <p className="text-gray-400 text-sm">Web Design, App Design</p>
              </div>
              <button className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-600 transition group-hover:scale-110">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#1a2744] to-[#0d1421] rounded-2xl overflow-hidden border border-gray-700 hover:border-blue-500 transition group">
            <div className="aspect-video bg-gradient-to-br from-gray-100 to-blue-50 relative overflow-hidden">
              <div className="absolute inset-0 p-6">
                <div className="text-sm text-gray-600 mb-2">Cryptocurrency prices</div>
                <div className="text-xl font-bold text-gray-900">Live update</div>
              </div>
            </div>
            <div className="p-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-1">Website Design</h3>
                <p className="text-gray-400 text-sm">Web Design, App Design</p>
              </div>
              <button className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-600 transition group-hover:scale-110">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#1a2744] to-[#0d1421] rounded-2xl overflow-hidden border border-gray-700 hover:border-blue-500 transition group">
            <div className="aspect-video bg-gradient-to-br from-yellow-400 to-orange-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-black/60 p-6">
                <div className="text-sm text-gray-300 mb-2">Dashboard Design</div>
                <div className="text-xl font-bold text-white">Modern Interface</div>
              </div>
            </div>
            <div className="p-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-1">Website Design</h3>
                <p className="text-gray-400 text-sm">Web Design, App Design</p>
              </div>
              <button className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-600 transition group-hover:scale-110">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          <button className="w-3 h-3 rounded-full bg-blue-500"></button>
          <button className="w-3 h-3 rounded-full bg-gray-600"></button>
          <button className="w-3 h-3 rounded-full bg-gray-600"></button>
        </div>
      </section>

      <section className="container mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-gray-400 text-sm tracking-wider mb-4">SERVICES</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            DESIGN <span className="text-blue-400">SERVICES</span> I AM PROVIDING
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-[#1a2744] to-[#0d1421] rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition aspect-square">
            <div className="h-full bg-gradient-to-br from-orange-400 to-pink-500 rounded-lg"></div>
          </div>
          <div className="bg-gradient-to-br from-[#1a2744] to-[#0d1421] rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition aspect-square">
            <div className="h-full bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg"></div>
          </div>
          <div className="bg-gradient-to-br from-[#1a2744] to-[#0d1421] rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition aspect-square">
            <div className="h-full bg-gradient-to-br from-pink-400 to-orange-500 rounded-lg"></div>
          </div>
          <div className="bg-gradient-to-br from-[#1a2744] to-[#0d1421] rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition aspect-square">
            <div className="h-full bg-gradient-to-br from-green-400 to-blue-500 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold mb-2">BUSINESS STRATEGY</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="container mx-auto px-6 py-12 text-center text-gray-400">
        <p>&copy; 2024 Jenna Ortega. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
