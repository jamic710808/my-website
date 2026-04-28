import { HeroSection } from './components/HeroSection'
import { NavigationBar } from './components/NavigationBar'
import { AboutSection } from './components/AboutSection'
import { ProjectCard } from './components/ProjectCard'
import { projects } from './data/projects'
import './App.css'

function App() {
  return (
    <>
      <header>
        <NavigationBar />
      </header>

      <main>
        <HeroSection />
        <AboutSection />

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

        </main>

      <footer>
        <p>&copy; 2026 Jamic. All rights reserved.</p>
      </footer>
    </>
  )
}

export default App
