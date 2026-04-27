# about-section Specification

## ADDED Requirements

### Requirement: About Section Layout

The About Section SHALL be positioned between the Hero Section and the Projects Section, and SHALL display content in a two-column layout on desktop and single-column on mobile.

#### Scenario: Desktop viewport display

- **WHEN** user views the about section on a desktop viewport (width >= 768px)
- **THEN** the content SHALL display in two columns: photo on the left, bio text on the right
- **AND** the columns SHALL be separated with `gap-8`

#### Scenario: Mobile viewport display

- **WHEN** user views the about section on a mobile viewport (width < 768px)
- **THEN** the content SHALL display in a single column with photo on top and bio text below

### Requirement: Photo Display

The About Section SHALL display a profile photo.

#### Scenario: Photo renders correctly

- **WHEN** the photo element renders
- **THEN** it SHALL be displayed in a square aspect ratio (`aspect-square`)
- **AND** it SHALL use `object-cover` to properly crop the image
- **AND** it SHALL have rounded corners (`rounded-full`)
- **AND** it SHALL use `loading="lazy"` for performance

#### Scenario: Photo accessibility

- **WHEN** screen reader reads the photo
- **THEN** the photo SHALL have descriptive alt text ("个人照片" or similar)

### Requirement: Bio Content

The About Section SHALL display three paragraphs of biographical text.

#### Scenario: Bio displays all three paragraphs

- **WHEN** the bio text renders
- **THEN** it SHALL display exactly 3 paragraphs
- **AND** each paragraph SHALL have proper spacing (`mb-4` for paragraphs 1 and 2)

#### Scenario: Bio typography

- **WHEN** the bio text renders
- **THEN** the text color SHALL be dark in light mode (`text-slate-700`)
- **AND** the text color SHALL be light in dark mode (`dark:text-slate-300`)
- **AND** the font size SHALL be readable (`text-base`)

### Requirement: Brand Tagline

The About Section SHALL display the brand tagline "赋范空间" at the bottom of the section.

#### Scenario: Brand tagline display

- **WHEN** the about section renders
- **THEN** the tagline SHALL be displayed centered at the bottom of the section
- **AND** the tagline text SHALL use accent color (`text-purple-600 dark:text-purple-400`)
- **AND** the tagline SHALL have subtle styling (`font-medium`)

### Requirement: Dark Mode Support

The About Section SHALL support light and dark mode themes.

#### Scenario: Light mode styling

- **GIVEN** the user is in light mode
- **WHEN** the about section renders
- **THEN** the section background SHALL be white (`bg-white`)

#### Scenario: Dark mode styling

- **GIVEN** the user is in dark mode
- **WHEN** the about section renders
- **THEN** the section background SHALL be dark (`dark:bg-slate-800`)

### Requirement: Accessibility

The About Section SHALL meet WCAG 2.1 AA accessibility standards.

#### Scenario: Semantic structure

- **WHEN** screen reader reads the about section
- **THEN** the section SHALL have a heading with appropriate level (`h2`)
- **AND** the bio paragraphs SHALL be wrapped in semantic `<p>` tags

#### Scenario: Color contrast

- **WHEN** the about section renders in light mode
- **THEN** all text SHALL meet 4.5:1 contrast ratio against background

#### Scenario: Focus visibility

- **WHEN** user tabs to interactive elements in the about section
- **THEN** focus indicators SHALL be visible (`focus-visible:ring-2 focus-visible:ring-purple-500`)