## Issue 5: Jenkins Suggested Plugin Installation Failure

**Problem:** Some plugins, including Pipeline, failed during initial setup.

**Resolution:** Completed Jenkins setup and installed the missing plugins through Plugin Manager.

## Issue 6: Jenkins Pipeline Command Compatibility

**Problem:** The initial Jenkinsfile used Windows bat commands.

**Cause:** Jenkins was running inside a Linux Docker container.

**Resolution:** Replaced Windows bat commands with Linux sh commands.

## Final Verification

- Jenkins container started successfully.
- Git and Pipeline plugins configured.
- NodeJS tool configured.
- GitHub repository connected.
- Jenkins Build #1 completed successfully.
- Console output showed: Finished: SUCCESS.
