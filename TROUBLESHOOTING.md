# Day 02 – Troubleshooting Log

## Issue 1: GitHub Repository Not Found

**Problem:** Git push failed with repository not found.

**Cause:** The remote GitHub repository had not yet been created.

**Resolution:** Created the repository on GitHub and pushed the existing local commit.

## Issue 2: Missing Node.js Application Files

**Problem:** package.json was missing from the Day 02 folder.

**Cause:** Only Jenkinsfile and README.md had initially been created.

**Resolution:** Copied the application source files from Day 01 into the separate Day 02 project folder.

## Issue 3: Jenkins Container Setup

**Problem:** Jenkins was not initially available locally.

**Resolution:** Downloaded the Jenkins Docker image and started the container using a persistent Docker volume.

## Issue 4: Linux and Windows Pipeline Commands

**Problem:** Initial Jenkinsfile used Windows bat commands.

**Cause:** Jenkins runs inside a Linux Docker container.

**Resolution:** Replaced bat commands with Linux sh commands.
