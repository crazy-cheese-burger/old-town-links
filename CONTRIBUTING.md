# Contributing to Old Town Links

Thank you for your interest in contributing! 🎉

## Before You Start

Please read:
- [SECURITY.md](SECURITY.md) - **Critical**: How to handle secrets safely
- [SETUP.md](SETUP.md) - How to set up the project locally

## Security-First Development

**Never commit secrets!** Before every commit:

```bash
# Run the security check script
./check-secrets.sh

# Or manually check
git status
```

Make sure NONE of these appear:
- `backend/.env`
- `backend/*.json` (except config files)
- `frontend/src/environments/environment.ts`
- `.firebaserc`

## Development Workflow

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Set up your local Firebase project** (see SETUP.md)
4. **Make your changes**
5. **Test thoroughly**
   - Test with your own Firebase project
   - Ensure no secrets are in code
6. **Run the security check**
   ```bash
   ./check-secrets.sh
   ```
7. **Commit and push**
   ```bash
   git add .
   git commit -m "Description of changes"
   git push origin feature/your-feature-name
   ```
8. **Create a Pull Request**

## Pull Request Guidelines

- Fill out the PR template completely
- Check all security checklist items
- Include screenshots for UI changes
- Write clear commit messages
- Keep PRs focused (one feature/fix per PR)

## Code Style

### Frontend (TypeScript/Angular)
- Use Angular CLI to generate components: `ng generate component`
- Follow Angular style guide
- Use TypeScript strict mode
- Prefer signals and standalone components

### Backend (Go)
- Follow Go standard formatting: `go fmt`
- Use meaningful variable names
- Add comments for exported functions
- Handle errors properly

## Testing

Currently, the project doesn't have automated tests (contributions welcome!).

Please manually test:
- Anonymous authentication works
- Scorecard loads and displays
- Scores can be entered
- Analytics events fire (check browser console)
- Map markers appear and are clickable

## Questions?

Open an issue or reach out to the maintainers!

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
