
import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="min-h-screen bg-slate-950 text-white">

    <!-- Navbar -->
    <nav class="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
      <h1 class="text-2xl font-bold text-cyan-400">Made By - Rony Adhikary</h1>

      <div class="hidden md:flex gap-8 text-gray-300">
        <a href="#home" class="hover:text-cyan-400">Home</a>
        <a href="#features" class="hover:text-cyan-400">Features</a>
        <a href="#about" class="hover:text-cyan-400">About</a>
      </div>

      <a href="#features"
         class="bg-cyan-500 text-slate-950 px-5 py-2 rounded-full font-semibold hover:bg-cyan-300 transition">
        Explore
      </a>
    </nav>

    <!-- Hero Section -->
    <section id="home" class="max-w-7xl mx-auto px-8 py-24 text-center">

      <span class="inline-block bg-cyan-400/10 text-cyan-400 px-5 py-2 rounded-full text-sm mb-8">
        ✨ Welcome to the Future of Development
      </span>

      <h2 class="text-5xl md:text-7xl font-extrabold leading-tight">
        Build Something
        <span class="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          Extraordinary.
        </span>
      </h2>

      <p class="text-gray-400 max-w-2xl mx-auto mt-8 text-lg leading-relaxed">
        Turn your creative ideas into beautiful digital experiences.
        Explore modern technology and create something amazing.
      </p>

      <div class="flex flex-wrap justify-center gap-4 mt-10">
        <a href="#features"
           class="bg-cyan-500 text-slate-950 px-8 py-4 rounded-xl font-bold hover:bg-cyan-300 transition">
          Get Started →
        </a>

        <a href="#about"
           class="border border-slate-600 px-8 py-4 rounded-xl hover:bg-slate-800 transition">
          Learn More
        </a>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="max-w-7xl mx-auto px-8 py-16">

      <h2 class="text-3xl font-bold text-center mb-12">
        What Makes Us Different?
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">

        <div class="bg-slate-900 border border-slate-800 p-8 rounded-2xl hover:border-cyan-400 transition">
          <div class="text-4xl mb-5">⚡</div>
          <h3 class="text-xl font-bold mb-3">Lightning Fast</h3>
          <p class="text-gray-400">
            Create fast and responsive web experiences with modern tools.
          </p>
        </div>

        <div class="bg-slate-900 border border-slate-800 p-8 rounded-2xl hover:border-cyan-400 transition">
          <div class="text-4xl mb-5">🎨</div>
          <h3 class="text-xl font-bold mb-3">Beautiful Design</h3>
          <p class="text-gray-400">
            Build elegant interfaces with modern styling and creativity.
          </p>
        </div>

        <div class="bg-slate-900 border border-slate-800 p-8 rounded-2xl hover:border-cyan-400 transition">
          <div class="text-4xl mb-5">🚀</div>
          <h3 class="text-xl font-bold mb-3">Future Ready</h3>
          <p class="text-gray-400">
            Develop scalable projects using powerful frontend technologies.
          </p>
        </div>

      </div>
    </section>

    <!-- Footer -->
    <footer id="about" class="text-center border-t border-slate-800 mt-16 py-8">
      <p class="text-gray-400">
        © 2026 DevSpace. Built with Vite & Tailwind CSS.
      </p>
    </footer>

  </div>
`;

// Interactive button message
document.querySelectorAll<HTMLAnchorElement>('a[href="#features"]').forEach(button => {
  button.addEventListener('click', () => {
    console.log('Welcome to DevSpace!')
  })
})
