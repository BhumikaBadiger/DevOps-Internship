# Day 02 – Jenkins CI/CD Pipeline

## Overview

This project demonstrates Continuous Integration (CI) using Jenkins to automate the testing and validation of a Node.js application.

The pipeline retrieves source code from GitHub, installs dependencies, executes automated tests, and validates application files.

## Objectives

- Understand Jenkins architecture and CI/CD.
- Create a declarative Jenkins pipeline.
- Integrate Jenkins with GitHub.
- Automate Node.js dependency installation.
- Execute automated tests through Jenkins.
- Understand pipeline stages and build failures.

## Technology Stack

- Jenkins
- Docker
- Node.js 24
- Express.js
- Jest
- Supertest
- Git and GitHub

## Project Structure

```text
nodejs-demo-app/
├── Jenkinsfile
├── Dockerfile
├── package.json
├── package-lock.json
├── server.js
├── server.test.js
├── .dockerignore
├── .gitignore
└── README.md
```

## CI Pipeline Stages

1. Checkout – Retrieve source code from GitHub.
2. Install Dependencies – Install packages using npm ci.
3. Run Tests – Execute Jest automated tests.
4. Build Application – Validate required application files.

## Local Testing

Run the application tests:

```bash
npm test
```

Expected result: 2 tests passing.

## Jenkins Execution

The Jenkins pipeline is configured using a declarative Jenkinsfile.

Pipeline execution and screenshots will be added after successful verification.

## Learning Outcomes

- Jenkins installation and configuration.
- Declarative pipeline syntax.
- GitHub integration.
- Automated testing.
- CI/CD troubleshooting.

## Project Status

In progress – Jenkins pipeline verification pending.
