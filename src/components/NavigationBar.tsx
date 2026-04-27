export function NavigationBar() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm transition-all duration-200"
      aria-label="主導航"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* 左側品牌標識 */}
          <a
            href="#hero"
            className="text-xl font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 rounded-md px-2 py-1"
          >
            王小明
          </a>

          {/* 右側導航連結 */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <a
              href="#hero"
              className="text-slate-700 dark:text-slate-200 hover:text-purple-600 dark:hover:text-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 rounded-md px-2 py-1 transition-colors"
            >
              首頁
            </a>
            <a
              href="#projects"
              className="text-slate-700 dark:text-slate-200 hover:text-purple-600 dark:hover:text-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 rounded-md px-2 py-1 transition-colors"
            >
              項目
            </a>
            <a
              href="#contact"
              className="text-slate-700 dark:text-slate-200 hover:text-purple-600 dark:hover:text-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 rounded-md px-2 py-1 transition-colors"
            >
              聯絡我
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
