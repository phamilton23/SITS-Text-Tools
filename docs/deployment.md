# Deployment

## Prerequisites

- SharePoint App Catalog deployment permissions
- Approved production release
- Supported Node.js version
- SPFx development dependencies

## Build

From the project root:

npm ci
npm run build

## Package

Generate the production SPFx package using
the project's supported Heft packaging command.

## Output

sharepoint/solution/sits-text-tools.sppkg

## Deployment

1. Upload the package to the tenant App Catalog.
2. Review and approve the deployment.
3. Update the existing application if applicable.
4. Test on the designated SharePoint site.
5. Confirm the deployed version.