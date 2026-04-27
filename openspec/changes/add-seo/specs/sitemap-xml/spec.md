## ADDED Requirements

### Requirement: Sitemap.xml File Presence

The website SHALL have a sitemap.xml file in the public root directory.

#### Scenario: Sitemap accessible

- **WHEN** search engine crawler requests sitemap.xml
- **THEN** the file SHALL be accessible at the root URL
- **AND** the file SHALL return HTTP 200 status

### Requirement: Sitemap XML Format

The sitemap.xml SHALL be valid XML format compliant with sitemap protocol.

#### Scenario: Valid XML structure

- **WHEN** crawler parses sitemap.xml
- **THEN** the file SHALL be well-formed XML
- **AND** the root element SHALL be `<urlset>` with proper namespace

### Requirement: Page URLs in Sitemap

The sitemap.xml SHALL contain URLs for all public pages.

#### Scenario: Home page URL present

- **WHEN** crawler reads sitemap.xml
- **THEN** the home page URL SHALL be included
- **AND** the URL SHALL use the absolute URL format including domain

#### Scenario: Section URLs present

- **WHEN** crawler reads sitemap.xml
- **THEN** URLs with anchor fragments (#about, #projects, #contact) SHALL be included
- **AND** each URL SHALL have a corresponding `<loc>` element

### Requirement: Sitemap Index

The sitemap.xml SHALL include appropriate metadata for crawler discovery.

#### Scenario: Priority set for pages

- **WHEN** crawler reads sitemap entries
- **THEN** each URL MAY include a `<priority>` element indicating page importance
- **AND** the home page SHALL have higher priority (1.0)

#### Scenario: Change frequency indicated

- **WHEN** crawler reads sitemap entries
- **THEN** each URL SHALL include a `<changefreq>` element
- **AND** values SHALL be "weekly" for static pages