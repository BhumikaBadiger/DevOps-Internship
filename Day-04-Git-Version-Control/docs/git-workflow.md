# Git Workflow Documentation

## 1. Branching Strategy

This project follows a three-level branching strategy.

| Branch               | Purpose                                |
| -------------------- | -------------------------------------- |
| main                 | Stable version of the project          |
| dev                  | Integration and development            |
| feature/health-check | Development of the health-check script |

## 2. Feature Development Workflow

1. Switch to the development branch.
2. Create a feature branch.
3. Implement the required changes.
4. Test the implementation.
5. Commit the changes.
6. Push the feature branch to GitHub.
7. Create a Pull Request into dev.
8. Review and merge the Pull Request.

## 3. Git Commands Used

```bash
git switch dev
git switch -c feature/health-check
git status
git add .
git commit -m "Add system health check script"
git push -u origin feature/health-check
```

## 4. Best Practices

- Use meaningful commit messages.
- Keep feature branches focused.
- Never commit secrets or credentials.
- Review changes before merging.
- Keep the main branch stable.
- Document project changes.
