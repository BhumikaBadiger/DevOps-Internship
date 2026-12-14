# Day 03 – Infrastructure as Code with Terraform

## Project Overview

Provisioned and managed a local Docker container using Terraform, demonstrating Infrastructure as Code (IaC) without requiring cloud infrastructure.

## Objective

Automate the creation and removal of a Docker container using Terraform.

## Technologies Used

- Terraform
- Docker Desktop
- Docker Provider (`kreuzwerker/docker`)
- Nginx Alpine

## Architecture

```text
Terraform Configuration (main.tf)
             |
             v
Terraform Docker Provider
             |
             v
Docker Desktop
             |
             v
Nginx Docker Container
             |
             v
http://localhost:8082
```

## Implementation

1. Configured the Terraform Docker provider.
2. Declared the Nginx Docker image resource.
3. Declared a Docker container resource.
4. Initialized Terraform using `terraform init`.
5. Validated the configuration using `terraform validate`.
6. Reviewed infrastructure changes using `terraform plan`.
7. Provisioned resources using `terraform apply`.
8. Verified the container and Terraform state.
9. Removed the test infrastructure using `terraform destroy`.

## Terraform Resources

| Resource                 | Purpose                     |
| ------------------------ | --------------------------- |
| `docker_image.nginx`     | Manages the Nginx image     |
| `docker_container.nginx` | Manages the Nginx container |

## Execution Results

- Terraform initialization: Successful
- Configuration validation: Successful
- Plan: 2 resources to add
- Apply: 2 resources added
- Nginx: Successfully accessible on port 8082
- Terraform state: Verified
- Destroy: Completed

## Screenshots

See the `screenshots/` directory for execution evidence.

## Key Learnings

- Understanding Infrastructure as Code.
- Terraform providers and resources.
- Terraform initialization, validation and planning.
- Infrastructure provisioning and state management.
- Destroying infrastructure safely.
- Managing local Docker infrastructure through Terraform.

## Interview Preparation

Topics covered:

- What is IaC?
- How does Terraform work?
- What is a Terraform provider?
- What is a Terraform state file?
- Difference between `terraform plan` and `terraform apply`.
- How does `terraform destroy` work?
- What is resource dependency?

## Project Status

Completed – Local Docker infrastructure successfully provisioned and destroyed using Terraform.
