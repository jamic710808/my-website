import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { HeroSection } from './components/HeroSection'
import { NavigationBar } from './components/NavigationBar'
import { AboutSection } from './components/AboutSection'
import { ProjectCard } from './components/ProjectCard'
import { projects } from './data/projects'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header>
        <NavigationBar />
      </header>

      <main>
        <HeroSection />
        <AboutSection />

        <section id="center" aria-labelledby="center-heading">
          <div className="hero">
            <img src={heroImg} className="base" width="170" height="179" alt="" />
            <img src={reactLogo} className="framework" alt="React logo" />
            <img src={viteLogo} className="vite" alt="Vite logo" />
          </div>
          <div>
            <h2 id="center-heading">Get started</h2>
            <p>
              Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
            </p>
          </div>
          <button
            type="button"
            className="counter"
            onClick={() => setCount((count) => count + 1)}
          >
            Count is {count}
          </button>
        </section>

        <div className="ticks"></div>

        <section id="projects" aria-labelledby="projects-heading" className="min-h-screen bg-slate-50 dark:bg-slate-800 py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 id="projects-heading" className="text-3xl font-bold text-slate-900 dark:text-white mb-8">專案展示</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <ProjectCard key={project.name} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-heading" className="min-h-screen bg-white dark:bg-slate-900 py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 id="contact-heading" className="text-3xl font-bold text-slate-900 dark:text-white mb-8">聯絡方式</h2>
            <p className="text-slate-600 dark:text-slate-300">即將推出...</p>
          </div>
        </section>

        <section id="next-steps" aria-labelledby="next-steps-heading">
          <h2 id="next-steps-heading" className="sr-only">Next Steps</h2>
          <div id="docs">
            <svg className="icon" role="presentation" aria-hidden="true">
              <use href="/icons.svg#documentation-icon"></use>
            </svg>
            <h3>Documentation</h3>
            <p>Your questions, answered</p>
            <ul>
              <li>
                <a href="https://vite.dev/" target="_blank" rel="noopener noreferrer">
                  <img className="logo" src={viteLogo} alt="" />
                  Explore Vite
                </a>
              </li>
              <li>
                <a href="https://react.dev/" target="_blank" rel="noopener noreferrer">
                  <img className="button-icon" src={reactLogo} alt="" />
                  Learn more
                </a>
              </li>
            </ul>
          </div>
          <div id="social">
            <svg className="icon" role="presentation" aria-hidden="true">
              <use href="/icons.svg#social-icon"></use>
            </svg>
            <h3>Connect with us</h3>
            <p>Join the Vite community</p>
            <ul>
              <li>
                <a href="https://github.com/vitejs/vite" target="_blank" rel="noopener noreferrer">
                  <svg
                    className="button-icon"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="/icons.svg#github-icon"></use>
                  </svg>
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://chat.vite.dev/" target="_blank" rel="noopener noreferrer">
                  <svg
                    className="button-icon"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="/icons.svg#discord-icon"></use>
                  </svg>
                  Discord
                </a>
              </li>
              <li>
                <a href="https://x.com/vite_js" target="_blank" rel="noopener noreferrer">
                  <svg
                    className="button-icon"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="/icons.svg#x-icon"></use>
                  </svg>
                  X.com
                </a>
              </li>
              <li>
                <a href="https://bsky.app/profile/vite.dev" target="_blank" rel="noopener noreferrer">
                  <svg
                    className="button-icon"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="/icons.svg#bluesky-icon"></use>
                  </svg>
                  Bluesky
                </a>
              </li>
            </ul>
          </div>
        </section>

        <div className="ticks"></div>
        <section id="spacer"></section>
      </main>

      <footer>
        <p>&copy; 2026 Jamic. All rights reserved.</p>
      </footer>
    </>
  )
}

export default App
