\# Day 04 – Git Version Control Workflow

\## Objective

Manage a DevOps project using Git and GitHub best practices.

\## Tools

\- Git

\- GitHub

\- PowerShell

\## Project Tasks

1\. Initialize and manage a Git repository.

2\. Create and manage main, dev, and feature branches.

3\. Make meaningful commits.

4\. Create and merge Pull Requests.

5\. Configure `.gitignore`.

6\. Create Git tags and releases.

7\. Document the Git workflow.

\## Branching Strategy

| Branch | Purpose |

|---|---|

| main | Stable project version |

| dev | Development and integration |

| feature/\* | Individual feature development |

\## Project Structure

```text

Day-04-Git-Version-Control/

├── README.md

├── .gitignore

├── docs/

│   └── git-workflow.md

└── scripts/

&#x20;   └── health-check.sh

```

\## Learning Outcomes

\- Understanding Git branching and merging.

\- Working with remote repositories.

\- Managing Pull Requests.

\- Following version control best practices.

\- Maintaining project documentation.

---

## Screenshots & Execution Evidence

The following screenshots document the Git version control workflow and successful execution of the system health-check script.

### 1. Git Branching Strategy

![Git branches](screenshots/01-git-branches.png)

### 2. Feature Branch Commit

![Feature commit history](screenshots/02-feature-commit.png)

### 3. Feature Branch Files

![Feature branch files](screenshots/03-feature-files.png)

### 4. Pull Request: Feature to Dev

![Feature to dev pull request](screenshots/04-pr-feature-to-dev.png)

### 5. Pull Request: Dev to Main

![Dev to main pull request](screenshots/05-pr-dev-to-main.png)

### 6. Git Version Tag – v1.0.0

![Git tag](screenshots/06-git-tag.png)

### 7. Final Project on GitHub

![Day 04 GitHub project](screenshots/07-github-project.png)

### 8. Linux Health Check Script Execution

![Health check execution](screenshots/08-health-check-execution.png)

The health-check script was executed successfully in Ubuntu using WSL. It displays hostname, current date, disk usage, memory and swap information.

\## Status

Done
