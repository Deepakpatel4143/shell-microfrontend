# Shell Application

The Shell application serves as the main orchestrator for the microfrontend architecture. It provides the foundation for hosting and integrating multiple microfrontends.

## Features

- **Module Federation Host**: Dynamically loads remote microfrontends
- **Global State Management**: Zustand stores for shared application state
- **Theme Management**: MUI light/dark theme switching
- **Navigation**: React Router for SPA navigation
- **API Integration**: Custom hooks for API calls with caching
- **Error Boundaries**: Graceful error handling for microfrontends

## Architecture

### Module Federation Configuration
```typescript
federation({
  name: 'shell',
  remotes: {
    profile: 'http://localhost:4002/assets/remoteEntry.js',
  },
  shared: ['react', 'react-dom', '@mui/material', '@emotion/react', '@emotion/styled', 'zustand']
})
```

### State Management

#### Global Store
- User authentication state
- Application theme (light/dark)
- Loading and error states
- Global configuration

#### API Store
- API call tracking and logging
- Response caching with configurable TTL
- Error handling and retry logic

### Key Components

#### Layout Component
- App bar with navigation and theme toggle
- Responsive container for content
- User profile menu integration

#### Error Boundaries
- Microfrontend-specific error boundaries
- Graceful degradation when remotes fail
- Fallback UI components

## Development

### Running the Shell
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at http://localhost:4001

### Environment Configuration
- **Development**: Connects to local microfrontends
- **Production**: Connects to deployed microfrontend URLs

### Adding New Microfrontends

1. Update vite.config.ts with new remote:
```typescript
remotes: {
  profile: 'http://localhost:4002/assets/remoteEntry.js',
  newApp: 'http://localhost:4003/assets/remoteEntry.js',
}
```

2. Add route in App.tsx:
```typescript
<Route 
  path="/new-app/*" 
  element={
    <Suspense fallback={<LoadingSpinner />}>
      <NewApp />
    </Suspense>
  } 
/>
```

3. Import the new microfrontend:
```typescript
const NewApp = React.lazy(() => import('newApp/App'))
```

## API Integration

### useApi Hook
```typescript
const { data, loading, error, execute } = useApi('/api/users', {
  cacheKey: 'users',
  cacheDuration: 300000, // 5 minutes
  immediate: true
})
```

**Features:**
- Automatic caching with configurable TTL
- Loading state management
- Error handling with global error state
- Request deduplication

### Example Usage
```typescript
function UserList() {
  const { data: users, loading, error, refetch } = useApi('/api/users', {
    immediate: true,
    cacheKey: 'users-list'
  })

  if (loading) return <CircularProgress />
  if (error) return <Alert severity="error">{error}</Alert>
  
  return (
    <List>
      {users?.map(user => (
        <ListItem key={user.id}>{user.name}</ListItem>
      ))}
    </List>
  )
}
```

## State Sharing with Microfrontends

### Global State Access
Microfrontends can access global state through Zustand:

```typescript
import { useGlobalStore } from '@microfrontend/shell/stores'

function ProfileComponent() {
  const { user, setUser } = useGlobalStore()
  
  // Use global user state
  return <div>Welcome, {user?.name}</div>
}
```

### Event Communication
For loose coupling, use custom events:

```typescript
// Emit from microfrontend
window.dispatchEvent(new CustomEvent('user:profileUpdated', {
  detail: { userId: '123', changes: {...} }
}))

// Listen in shell
useEffect(() => {
  const handleProfileUpdate = (event) => {
    // Update global state or perform actions
  }
  
  window.addEventListener('user:profileUpdated', handleProfileUpdate)
  return () => window.removeEventListener('user:profileUpdated', handleProfileUpdate)
}, [])
```

## Performance Optimization

### Code Splitting
- Microfrontends are automatically code-split
- Lazy loading with React.lazy()
- Suspense boundaries for loading states

### Caching Strategy
- API response caching in ApiStore
- Shared dependency caching via Module Federation
- Component-level memoization where appropriate

### Bundle Optimization
- Shared dependencies reduce duplication
- Tree shaking for unused code
- Dynamic imports for non-critical features

## Error Handling

### Error Boundary Implementation
```typescript
<ErrorBoundary fallback={<MicrofrontendErrorFallback />}>
  <Suspense fallback={<LoadingSpinner />}>
    <ProfileApp />
  </Suspense>
</ErrorBoundary>
```

### Fallback Strategies
- Component-level fallbacks for individual features
- Microfrontend-level fallbacks for entire apps
- Global error handling with user notifications

## Deployment

### Environment Variables
```bash
VITE_API_BASE_URL=https://api.example.com
VITE_PROFILE_URL=https://profile.example.com
```

### Build Configuration
```bash
npm run build
```

Outputs production-ready assets with:
- Optimized bundles
- Source maps for debugging
- Asset fingerprinting for caching

### Docker Setup
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 4001
CMD ["npm", "run", "preview"]
```

## Testing

### Unit Tests
```bash
npm run test
```

### E2E Tests
```bash
npm run test:e2e
```

### Testing Microfrontend Integration
- Mock remote modules for isolated testing
- Integration tests with real remotes
- Visual regression testing

## Monitoring

### Performance Metrics
- Core Web Vitals tracking
- Microfrontend load times
- Error rates and types

### Error Tracking
- Centralized error logging
- Real-time alerts for critical errors
- Source map support for debugging

### User Analytics
- Navigation patterns
- Feature usage across microfrontends
- Performance impact analysis

## Best Practices

### Code Organization
- Keep components focused and reusable
- Separate business logic from UI components
- Use TypeScript for type safety

### State Management
- Use global state sparingly
- Prefer local state when possible
- Implement proper error boundaries

### Performance
- Lazy load microfrontends
- Implement proper caching strategies
- Monitor bundle sizes

### Security
- Validate all external inputs
- Implement proper CSP headers
- Secure communication with microfrontends

## Troubleshooting

### Common Issues

#### Module Federation Errors
- Check remote URLs are accessible
- Verify shared dependency versions match
- Ensure proper CORS headers

#### State Management Issues
- Verify Zustand store is properly initialized
- Check for circular dependencies
- Validate state update patterns

#### Performance Problems
- Monitor network requests for duplicated calls
- Check for memory leaks in subscriptions
- Optimize re-render patterns

### Debug Mode
Enable debug logging:
```typescript
// In development
if (import.meta.env.DEV) {
  window.__MICROFRONTEND_DEBUG__ = true
}
```

This enables detailed logging for:
- Module Federation loading
- State changes
- API calls and caching
- Error boundaries

---

For more information about the overall architecture, see the main [README.md](../../README.md) and [ARCHITECTURE.md](../../ARCHITECTURE.md).