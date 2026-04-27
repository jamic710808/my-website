# hero-section Specification

## Purpose
TBD - created by archiving change add-hero-seciton. Update Purpose after archive.
## Requirements
### Requirement: Hero Section Layout

The Hero Section SHALL be a full-screen section that occupies 100% of the viewport height (100vh) and displays the following content centered both vertically and horizontally:
- Name (e.g., "王小明")
- Job Title (e.g., "前端工程師")
- One-line Introduction (e.g., "專注於打造流暢的使用者體驗")

#### Scenario: Desktop viewport display

- **WHEN** user views the hero section on a desktop viewport (width >= 1024px)
- **THEN** the name SHALL display at font-size `clamp(3rem, 8vw, 6rem)`
- **AND** the job title SHALL display at font-size `clamp(1.25rem, 3vw, 2rem)`
- **AND** the introduction SHALL display at font-size `clamp(1rem, 2vw, 1.25rem)`

#### Scenario: Mobile viewport display

- **WHEN** user views the hero section on a mobile viewport (width < 640px)
- **THEN** all text SHALL scale down proportionally using `clamp()` values
- **AND** the CTA button SHALL be full-width with appropriate padding

### Requirement: Background Rendering

The Hero Section background SHALL consist of two layers:
1. CSS Gradient Layer: A dark-to-dark gradient (e.g., `from-slate-900 via-purple-900 to-slate-900`)
2. Canvas Particle Layer: An HTML5 Canvas element overlaid on the gradient

#### Scenario: Canvas particles render correctly

- **WHEN** the hero section mounts
- **THEN** the Canvas SHALL render 80-100 particles on desktop viewports
- **AND** the Canvas SHALL render 30 particles on mobile viewports (width < 768px)
- **AND** particles SHALL be randomly distributed across the canvas

#### Scenario: Dark mode background

- **WHEN** the user has `prefers-color-scheme: dark` set OR toggles dark mode
- **THEN** the gradient SHALL change to a dark variant (e.g., `from-purple-950 via-slate-950 to-indigo-950`)

#### Scenario: Reduced motion preference

- **WHEN** the user has `prefers-reduced-motion: reduce` set
- **THEN** the Canvas particle rendering SHALL be skipped entirely
- **AND** only the CSS gradient background SHALL display

### Requirement: CTA Button

The Hero Section SHALL include a Call-to-Action (CTA) button that navigates to the projects section.

#### Scenario: CTA button click

- **WHEN** user clicks the CTA button
- **THEN** the browser SHALL scroll to the element with id `projects`
- **AND** the button text SHALL display "查看專案"

#### Scenario: CTA button styling

- **GIVEN** the user is in light mode
- **WHEN** the CTA button renders
- **THEN** it SHALL have a purple background (`bg-purple-600`)
- **AND** it SHALL have hover state with darker purple (`hover:bg-purple-700`)

- **GIVEN** the user is in dark mode
- **WHEN** the CTA button renders
- **THEN** it SHALL have a lighter purple background (`dark:bg-purple-500`)
- **AND** it SHALL have dark mode hover state (`dark:hover:bg-purple-600`)

### Requirement: Accessibility

The Hero Section SHALL meet WCAG 2.1 AA accessibility standards.

#### Scenario: Keyboard navigation

- **WHEN** user tabs to the CTA button
- **THEN** the button SHALL show a visible focus ring

#### Scenario: Color contrast

- **GIVEN** light mode
- **WHEN** text renders on the gradient background
- **THEN** all text SHALL have a contrast ratio of at least 4.5:1 against the background

- **GIVEN** dark mode
- **WHEN** text renders on the gradient background
- **THEN** all text SHALL have a contrast ratio of at least 4.5:1 against the background

#### Scenario: Screen reader support

- **WHEN** screen reader reads the hero section
- **THEN** the content SHALL be structured with proper heading hierarchy
- **AND** decorative Canvas element SHALL have `aria-hidden="true"`

