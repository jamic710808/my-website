# Implementation Tasks

## 1. Project Card Component

- [x] 1.1 Create `src/components/ProjectCard.tsx` component with TypeScript
- [x] 1.2 Define `Project` interface with name, description, imageUrl, githubUrl fields
- [x] 1.3 Implement card JSX structure with screenshot, name, description, GitHub link
- [x] 1.4 Add hover effect classes: `hover:scale-105 hover:shadow-xl transition-all duration-200`
- [x] 1.5 Add dark mode classes: `bg-white dark:bg-slate-800`
- [x] 1.6 Add lazy loading to screenshot: `loading="lazy"`
- [x] 1.7 Add accessibility: focus ring `focus:ring-2 focus:ring-purple-500`

## 2. Project Data

- [x] 2.1 Create static project data array with 4 sample projects
- [x] 2.2 Include placeholder images for project screenshots

## 3. Projects Section in App.tsx

- [x] 3.1 Import ProjectCard component in App.tsx
- [x] 3.2 Update #projects section to use grid layout with `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`
- [x] 3.3 Map project data to ProjectCard components
- [x] 3.4 Add section heading "專案展示" with styling

## 4. Phase 4: Cleanup and Verify

- [x] 4.1 Remove placeholder content in #projects section (the "即將推出..." text)
- [x] 4.2 Verify Hero CTA button points to #projects

## 5. Phase 5: Testing (Manual)

- [ ] 5.1 Test navigation to #projects section via CTA button
- [ ] 5.2 Test navigation to #projects section via NavigationBar link
- [ ] 5.3 Test card hover effects
- [ ] 5.4 Test light/dark mode appearance
- [ ] 5.5 Test responsive grid layout at different viewport widths
