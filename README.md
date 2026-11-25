# SITS Text Tools

## Overview

SITS Text Tools is an internally developed SharePoint
Framework application designed to help Abertay staff
format and compare lists of text for use in SITS.

The application provides an internally controlled
alternative to the third-party Linebeak website.

## Features

### Text Tools
- SITS OR Wildcards
- Remove /1, /2...
- Add /*
- Semicolons
- Commas with Quotes
- Star and Bar
- Gold Semicolons
- eVision Bars
- SITS Exclusion
- Remove Blank Rows
- Remove Spaces
- Remove Duplicates
- Find Duplicates

### Compare Lists
- Identify values unique to List 1
- Identify values unique to List 2
- Identify values shared between both lists

## Technology

- SharePoint Framework 1.24.x
- React
- TypeScript
- SCSS

## Development

### Prerequisites

- Node.js 26 LTS
- Visual Studio Code
- Git
- Access to a SharePoint development site

### Running Locally

1. Clone the repository.
2. Run npm install.
3. Configure SPFX_SERVE_TENANT_DOMAIN.
4. Run npm run start.
5. Open the configured SharePoint development page.

## Security

Text processing occurs locally in the user's browser.

See docs/security.md for further information.

## Deployment

See docs/deployment.md.

## Ownership

Application owner: Phil Hamilton