## ADDED Requirements

### Requirement: Robots.txt File Presence

The website SHALL have a robots.txt file in the public root directory.

#### Scenario: Robots.txt accessible

- **WHEN** search engine crawler requests robots.txt
- **THEN** the file SHALL be accessible at the root URL
- **AND** the file SHALL return HTTP 200 status

### Requirement: Allow Googlebot Access

The robots.txt SHALL allow Googlebot to crawl all public pages.

#### Scenario: Googlebot allowed

- **WHEN** Googlebot reads robots.txt
- **THEN** the directive "User-agent: Googlebot" SHALL be present
- **AND** Googlebot SHALL be allowed to crawl the site with "Allow: /"

### Requirement: Sitemap Declaration

The robots.txt SHALL declare the location of the sitemap.xml.

#### Scenario: Sitemap referenced

- **WHEN** search engine crawler reads robots.txt
- **THEN** a Sitemap directive SHALL be present pointing to the sitemap URL

### Requirement: Disallowed Paths

The robots.txt SHALL disallow only non-content paths such as API endpoints.

#### Scenario: API paths blocked

- **WHEN** crawler reads robots.txt
- **THEN** paths like /api/ SHALL be disallowed
- **AND** public content paths SHALL be allowed