\# DevOps Internship – Troubleshooting Log



This document records technical issues encountered during the 45-day DevOps internship, their root causes, troubleshooting steps and resolutions.



\---



\## Day 01 – Node.js CI/CD Using GitHub Actions



\*\*Status:\*\* Completed



\- Developed a Node.js Express application.

\- Configured Jest and Supertest.

\- Built a Docker image.

\- Configured GitHub Actions for automated testing and Docker image publishing.



No major unresolved issues documented.



\---



\## Day 02 – Jenkins CI/CD Pipeline



\*\*Status:\*\* Completed



\- Configured Jenkins using Docker.

\- Installed required Jenkins plugins.

\- Configured Node.js as a Jenkins tool.

\- Connected Jenkins to GitHub.

\- Successfully executed the declarative pipeline.



No major unresolved issues documented.



\---



\## Day 03 – Terraform Infrastructure as Code



\*\*Status:\*\* Completed



\### Issue 1: Docker Desktop was not running



\*\*Cause:\*\* Terraform's Docker provider could not connect to the Docker engine.



\*\*Resolution:\*\* Started Docker Desktop and verified Docker engine availability.



\### Issue 2: Terraform state and generated files



\*\*Concern:\*\* Terraform generated local state files and provider directories.



\*\*Resolution:\*\* Configured `.gitignore` to exclude:

\- `.terraform/`

\- `terraform.tfstate`

\- `terraform.tfstate.backup`



Kept `.terraform.lock.hcl` under version control.



\---



\## Day 04 – Git Version Control Workflow



\*\*Status:\*\* Completed



\### Issue 1: GitHub showed "There isn't anything to compare"



\*\*Cause:\*\* The remote `dev` branch had not initially been published.



\*\*Resolution:\*\*

```bash

git push -u origin dev

git fetch origin

```



Verified the branch histories and completed the feature-to-dev merge through GitHub.



\### Issue 2: Windows failed to delete the Day 04 directory



\*\*Error:\*\*

`Deletion of directory 'Day-04-Git-Version-Control' failed.`



\*\*Cause:\*\* Windows could not remove the directory during branch switching, likely because a process was using it.



\*\*Resolution:\*\*

\- Answered `n` to avoid repeated deletion attempts.

\- Checked Git branch status.

\- Verified project files on GitHub.

\- Pulled the merged changes into the local branch.



\### Issue 3: Local dev branch was behind origin/dev



\*\*Cause:\*\* The Pull Request had been merged remotely, but the local branch had not yet been updated.



\*\*Resolution:\*\*

```bash

git fetch origin

git pull --ff-only origin dev

```



Successfully synchronized the local branch.



\---



\## Lessons Learned



\- Always check `git status` before switching branches.

\- Understand local branches versus remote-tracking branches.

\- Use `git fetch` to inspect remote updates.

\- Use `git pull --ff-only` when a safe fast-forward is possible.

\- Avoid unnecessary force pushes and destructive cleanup commands.

\- Verify project files before and after branch switching.

\- Maintain documentation of errors and their resolutions.



\---



\## Future Entries



New troubleshooting issues, root causes and fixes will be documented here throughout the internship.



