import React, { Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider, createTheme, CssBaseline, CircularProgress, Box } from '@mui/material'
import { Layout } from './components/Layout'
import { useGlobalStore } from './stores/globalStore'

const ProfileApp = React.lazy(() => import('profile/App'))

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
  const { theme: currentTheme } = useGlobalStore()

  return (
    <ThemeProvider theme={currentTheme === 'dark' ? darkTheme : theme}>
      <CssBaseline />
      <Router>
        <Layout>
          <Routes>
            <Route 
              path="/" 
              element={
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <h1>Welcome to Microfrontend Architecture</h1>
                  <p>This is the Shell application that orchestrates all microfrontends.</p>
                </Box>
              } 
            />
            <Route 
              path="/profile/*" 
              element={
                <Suspense fallback={
                  <Box display="flex" justifyContent="center" p={4}>
                    <CircularProgress />
                  </Box>
                }>
                  <ProfileApp />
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