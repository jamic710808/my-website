# project-showcase Specification

## ADDED Requirements

### Requirement: Projects Section Layout

The Projects Section SHALL be positioned below the Hero Section and SHALL contain a grid of project cards.

#### Scenario: Desktop viewport display

- **WHEN** user views the projects section on a desktop viewport (width >= 1024px)
- **THEN** the project cards SHALL display in a grid with 3 columns
- **AND** each card SHALL have consistent spacing of `gap-6`

- **WHEN** user views the projects section on a tablet viewport (640px <= width < 1024px)
- **THEN** the project cards SHALL display in a grid with 2 columns

- **WHEN** user views the projects section on a mobile viewport (width < 640px)
- **THEN** the project cards SHALL display in a single column

### Requirement: Project Card Content

Each Project Card SHALL display the following content:
- Project screenshot image (16:9 aspect ratio)
- Project name (title)
- Project description (brief insight)
- GitHub link with icon

#### Scenario: Card displays all required content

- **WHEN** the project card renders
- **THEN** it SHALL display the project screenshot with `loading="lazy"`
- **AND** it SHALL display the project name as a heading
- **AND** it SHALL display the project description
- **AND** it SHALL display a GitHub icon link

### Requirement: Project Card Hover Effect

Each Project Card SHALL have subtle hover effects to enhance interactivity.

#### Scenario: Card hover effect

- **GIVEN** user hovers over a project card
- **WHEN** the mouse enters the card
- **THEN** the card SHALL scale to 1.05 times its original size (`scale-105`)
- **AND** the card shadow SHALL increase (`shadow-xl`)
- **AND** the transition SHALL animate smoothly (`transition-all duration-200`)

#### Scenario: Card hover effect ends

- **GIVEN** user moves mouse away from the card
- **WHEN** the mouse leaves the card
- **THEN** the card SHALL return to its original size and shadow

### Requirement: Minimum Project Count

The Projects Section SHALL display at least 4 project cards.

#### Scenario: Display minimum projects

- **WHEN** the projects section renders
- **THEN** there SHALL be at least 4 project cards displayed

### Requirement: Dark Mode Support

The Projects Section SHALL support light and dark mode themes.

#### Scenario: Light mode card styling

- **GIVEN** the user is in light mode
- **WHEN** the project card renders
- **THEN** the card background SHALL be white (`bg-white`)
- **AND** the card text SHALL be dark (`text-slate-900`)

#### Scenario: Dark mode card styling

- **GIVEN** the user is in dark mode
- **WHEN** the project card renders
- **THEN** the card background SHALL be dark (`dark:bg-slate-800`)
- **AND** the card text SHALL be light (`dark:text-slate-100`)

### Requirement: Accessibility

The Projects Section SHALL meet WCAG 2.1 AA accessibility standards.

#### Scenario: Keyboard navigation

- **WHEN** user tabs to a project card
- **THEN** the card SHALL show a visible focus ring (`focus:ring-2 focus:ring-purple-500`)

#### Scenario: GitHub link accessibility

- **WHEN** screen reader reads the GitHub link
- **THEN** the link SHALL have descriptive accessible text (e.g., "View project on GitHub")
