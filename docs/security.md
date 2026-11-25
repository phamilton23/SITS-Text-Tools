# SITS Text Tools Security

## Purpose

SITS Text Tools was developed to provive an internally controlled alternative to third-party text-processing websites (such as Linebeak) to reduce the risk associated with staff submitting potentially sensitive student information to external services

## Data Processing
- User enters data
- Typescript transformations occur
- Output is displayed on screen
- Optional clipboard copy is presented

## Data Storage
- Inputs/Outputs are NOT saved to a database
- Data does not write to SharePoint lists or libraries
- There are no calls to Power Automate flows
- There is no persisting of input/output between sessions
- Does not require a separate application backend

## Network Communications
The SPFx application files are delivered through SharePoint but the transformations themselves do not require sending the entered text into an external processing service