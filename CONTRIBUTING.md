# Contributing to AUDEX

Thank you for your interest in contributing to AUDEX! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### Reporting Bugs

- Use the [GitHub Issues](https://github.com/shazimjaved/Audex-music-tokenization/issues) page
- Provide a clear and descriptive title
- Include steps to reproduce the issue
- Add screenshots if applicable
- Specify your environment (OS, Node.js version, browser)

### Suggesting Features

- Open an issue with the "enhancement" label
- Provide a clear description of the feature
- Explain why this feature would be valuable
- Consider providing mockups or examples

### Code Contributions

1. **Fork the repository**
   ```bash
   git clone https://github.com/shazimjaved/Audex-music-tokenization.git
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the existing code style
   - Add tests for new functionality
   - Update documentation if needed

4. **Run tests and linting**
   ```bash
   npm run lint
   npm run typecheck
   npm run build
   ```

5. **Commit your changes**
   ```bash
   git commit -m 'feat: add your feature description'
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create a Pull Request**
   - Provide a clear description of your changes
   - Link any related issues
   - Ensure all checks pass

## 📝 Coding Standards

### Code Style

- Use TypeScript for all new code
- Follow the existing naming conventions
- Use descriptive variable and function names
- Add JSDoc comments for complex functions

### Component Guidelines

- Use functional components with hooks
- Follow the existing component structure
- Use Tailwind CSS for styling
- Ensure components are responsive

### Git Commit Messages

Use conventional commits format:
- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation changes
- `style:` for code style changes
- `refactor:` for code refactoring
- `test:` for adding tests
- `chore:` for maintenance tasks

Example:
```
feat: add music tokenization functionality

- Implement token creation endpoint
- Add token validation
- Update marketplace UI
```

## 🧪 Testing

- Write tests for new features
- Ensure all tests pass before submitting
- Use meaningful test descriptions
- Test edge cases and error scenarios

## 📚 Documentation

- Update README.md for major changes
- Add inline comments for complex logic
- Update API documentation if applicable
- Consider adding examples for new features

## 🚀 Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment:
   ```bash
   cp .env.example .env.local
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

## 📋 Review Process

- All contributions require review
- Maintain backward compatibility
- Follow security best practices
- Ensure performance is not degraded

## 🙏 Thank You

Your contributions help make AUDEX better for everyone. We appreciate your time and effort!
