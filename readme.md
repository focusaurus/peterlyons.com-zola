# peterlyons.com static site generator

**Tech stack**

- zola static site generator
  - tera templates
- node/npm for some client side javascript apps and bundling
- reveal.js for slides in markdown
- typescript for plus party app

## How to run locally: initial setup

- Install the prerequisites
  - bash
  - git
  - node
    - (see .nvmrc for correct version)
- `git clone` the repo
- `cp .env.example .env`. Edit `.env` if necessary but usually it's fine as is.
- Run `bin/build.sh`
  - This will install zola and run npm if needed
- Run `bin/serve.sh` for normal development
  - Site opens to http://localhost:3333 by default

## How to run unit tests

- `bin/test.sh`

## How to run content tests

We have some content smoke tests (using node's built-in test runner) that:

- build the static site
- start a transient web server to serve the files
- load lots of pages, parse HTML, and check for particular content keywords or CSSselectors being present in the HTML

`bin/test-content.sh`

## How to run redirect integration tests

- These should be run against a working server, which could be local development server, a netlify deploy preview, or production
- `URI=http://localhost:3333 node --test tests/redirects.test.js`
- or `bin/test-redirects.sh` for local development

## How to stub out a new blog post

- `mise run new-post "Post Title Goes Here"`

## How to run javascript tests

`npm test`

## How to update dependencies: npm

`npx npm-check-updates -u`

## How to update zola

`mise upgrade --bump`
