export function AboutSection() {
  return (
    <section
      id="about"
      className="min-h-screen bg-white dark:bg-slate-800 py-20 px-4"
      aria-labelledby="about-heading"
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          {/* Photo */}
          <div className="flex-shrink-0">
            <img
              src="https://picsum.photos/seed/avatar/400/400"
              alt="个人照片"
              loading="lazy"
              className="w-48 h-48 md:w-64 md:h-64 aspect-square object-cover rounded-full ring-2 ring-purple-500 focus-visible:ring-purple-500"
            />
          </div>

          {/* Bio Text */}
          <div className="flex-1 text-center md:text-left">
            <h2 id="about-heading" className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              關於我
            </h2>
            <p className="text-base text-slate-700 dark:text-slate-300 mb-4">
              你好！我是 Jamic，熱愛技術與創新。我專注於網頁開發、數據分析與自動化工具的建構，致力於用技術解決實際問題。
            </p>
            <p className="text-base text-slate-700 dark:text-slate-300 mb-4">
              在這個網站中，你可以看到我的一些個人專案作品，包括財務分析系統、毛利分析工具以及自動化監控平台。這些都是我用來探索技術邊界與實作想法的成果。
            </p>
            <p className="text-base text-slate-700 dark:text-slate-300">
              如果你有興趣合作或有什麼想法，歡迎在網站上找到我的聯絡方式！我始終對新技術與的可能性保持開放態度。
            </p>
          </div>
        </div>

        {/* Brand Tagline */}
        <div className="mt-12 text-center">
          <span className="text-purple-600 dark:text-purple-400 font-medium">
            賦范空間
          </span>
        </div>
      </div>
    </section>
  )
}
