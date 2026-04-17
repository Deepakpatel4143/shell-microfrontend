import React, { Suspense, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider, createTheme, CssBaseline, CircularProgress, Box } from '@mui/material'
import { Layout } from './components/Layout'
import { useSharedStore } from './stores/sharedStore'
import { THEMES } from './constants'

const DashboardApp = React.lazy(() => import('dashboard/App'))

const theme = createTheme({
  palette: {
    mode: 'light',
  },
})

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
  },
})

function App() {
  const { theme: currentTheme, user, setUser } = useSharedStore()

  // Initialize data sharing on app load
  useEffect(() => {
    // Emit initial user data to dashboard app when it mounts
    if (user) {
      setTimeout(() => {
        // Use timeout to ensure dashboard app has initialized
        setUser(user)
      }, 1000)
    }
  }, [user, setUser])

  return (
    <ThemeProvider theme={currentTheme === THEMES.DARK ? darkTheme : theme}>
      <CssBaseline />
      <Router>
        <Layout>
          <Routes>
            <Route 
              path="/" 
              element={
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <h1>Welcome to Microfrontend Architecture</h1>
                  <p>This is the Main Application that orchestrates all microfrontends.</p>
                </Box>
              } 
            />
            <Route 
              path="/dashboard/*" 
              element={
                <Suspense fallback={
                  <Box display="flex" justifyContent="center" p={4}>
                    <CircularProgress />
                  </Box>
                }>
                  <DashboardApp />
                </Suspense>
              } 
            />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  )
}

export default App