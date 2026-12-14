# Day 02 – Jenkins CI/CD Pipeline

## Project Overview

Implemented a Continuous Integration pipeline using Jenkins to automate testing and validation of a Node.js application.

Jenkins retrieves source code from GitHub, installs dependencies, executes automated tests, and validates application files.

## Technology Stack

- Jenkins (Docker)
- Node.js 24
- Express.js
- Jest and Supertest
- Docker
- Git and GitHub

## Architecture

```text
Developer
    |
    v
GitHub Repository
    |
    v
Jenkins Pipeline
    |
    +--> Checkout
    |
    +--> Install Dependencies (npm ci)
    |
    +--> Run Automated Tests (npm test)
    |
    +--> Build Application Validation
    |
    v
Pipeline Success
```

## Pipeline Stages

| Stage                | Description                          |
| -------------------- | ------------------------------------ |
| Checkout             | Retrieves source code from GitHub    |
| Install Dependencies | Installs npm packages                |
| Run Tests            | Executes Jest automated tests        |
| Build Application    | Validates required application files |

## Test Results

Local test execution:

- Test suites passed: 1
- Tests passed: 2
- Tests failed: 0

## Jenkins Execution

- Jenkins job: `NodeJS-CI-Pipeline`
- Build number: #1
- Final status: SUCCESS

The Jenkins console confirmed:

`Finished: SUCCESS`

## Key Learnings

- Installing and configuring Jenkins using Docker.
- Understanding Jenkins plugins and tools.
- Creating declarative Jenkins pipelines.
- Integrating Jenkins with GitHub.
- Automating Node.js testing.
- Understanding pipeline execution and console logs.

## Repository

https://github.com/BhumikaBadiger/jenkins-nodejs-cicd

## Status

Completed – Jenkins pipeline executed successfully.

## Project Screenshots

### Jenkins Dashboard

![Jenkins Dashboard](screenshots/01-jenkins-dashboard.png)

### Pipeline Stages

![Pipeline Stages](screenshots/02-pipeline-stages.png)

### Successful Build

![Successful Build](screenshots/03-build-success.png)

### Jenkinsfile

![Jenkinsfile](screenshots/04-pipeline-success.png)
