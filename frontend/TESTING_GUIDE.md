# Frontend Testing Guide

## Setup Complete [OK]

Your React frontend is now configured with **Vitest** and **React Testing Library**.

### Available Commands

```bash
npm test              # Run tests in watch mode
npm run test:ui       # Run tests with UI dashboard
npm run test:run      # Run tests once and exit
```

## Testing Your Components

### 1. Basic Component Test

```javascript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import MyComponent from '../MyComponent';

describe('MyComponent', () => {
  it('renders the component', () => {
    render(<MyComponent />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });
});
```

### 2. Testing User Interactions

```javascript
import userEvent from '@testing-library/user-event';

it('handles button clicks', async () => {
  const user = userEvent.setup();
  render(<MyComponent />);
  
  const button = screen.getByRole('button', { name: /click me/i });
  await user.click(button);
  
  expect(screen.getByText(/clicked/i)).toBeInTheDocument();
});
```

### 3. Testing with Props

```javascript
it('renders with different props', () => {
  render(<MyComponent title="Test Title" disabled={true} />);
  expect(screen.getByText('Test Title')).toBeInTheDocument();
  expect(screen.getByRole('button')).toBeDisabled();
});
```

### 4. Testing API Calls

```javascript
import { vi } from 'vitest';

it('fetches and displays data', async () => {
  vi.mock('../api', () => ({
    resourcesApi: {
      getAll: vi.fn(() => Promise.resolve({
        data: [{ id: 1, name: 'Resource' }]
      }))
    }
  }));
  
  render(<MyComponent />);
  expect(await screen.findByText('Resource')).toBeInTheDocument();
});
```

## Recommended Test Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   └── Header.test.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   └── Dashboard.test.jsx
│   └── test/
│       ├── setup.js
│       └── [test files]
└── vitest.config.js
```

## Testing Best Practices

1. **Test user behavior, not implementation details**
   - Use `getByRole()`, `getByLabelText()`, `getByText()`
   - Avoid `getByTestId()` unless necessary

2. **Use describe blocks to organize tests**
   ```javascript
   describe('Login Component', () => {
     describe('rendering', () => { /* ... */ });
     describe('form submission', () => { /* ... */ });
   });
   ```

3. **Mock external APIs**
   - Mock API calls to avoid external dependencies
   - Use `vi.mock()` for module mocking

4. **Test accessibility**
   - Use semantic HTML elements
   - Test with `getByRole()` to ensure accessibility

## Common Testing Utilities

### Query Methods (in order of preference)
- `getByRole()` - Query by accessible role
- `getByLabelText()` - Query by label (for form inputs)
- `getByPlaceholderText()` - Query by placeholder text
- `getByText()` - Query by visible text
- `getByTestId()` - Query by data-testid (last resort)

### Async Queries
- `findByRole()` - Wait for element to appear
- `findByText()` - Wait for text to appear
- `waitFor()` - Custom wait conditions

## Creating Tests for Your Components

### For `App.jsx` (Dashboard)
```javascript
describe('App Dashboard', () => {
  it('displays resources section', () => {
    render(<App />);
    expect(screen.getByText(/resources/i)).toBeInTheDocument();
  });
});
```

### For `booking.jsx`
```javascript
describe('Booking Component', () => {
  it('allows users to book a resource', async () => {
    const user = userEvent.setup();
    render(<Booking resourceId={1} />);
    // Test booking flow
  });
});
```

### For `Login.jsx`
```javascript
describe('Login Component', () => {
  it('submits login form', async () => {
    const user = userEvent.setup();
    render(<Login />);
    
    await user.type(screen.getByLabelText(/email/i), 'test@example.com');
    await user.type(screen.getByLabelText(/password/i), 'password');
    await user.click(screen.getByRole('button', { name: /login/i }));
    
    // Assert successful login
  });
});
```

## Troubleshooting

**Tests not running?**
- Ensure `npm install` completed successfully
- Check that test files have `.test.jsx` extension

**Import errors?**
- Verify vitest config has `@vitejs/plugin-react`
- Check that `jsdom` environment is set in vitest.config.js

**Component not rendering?**
- Ensure component file extensions are `.jsx`
- Check for async/await in component initialization

---

Next Steps: Create test files for your React components!
