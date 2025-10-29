import { Container, Box } from '@mui/material';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import ProfileCard from './components/ProfileCard';
import UserTabs from './components/UserTabs';
import ErrorAlert from './components/ErrorAlert';
import { GitHubProvider } from './context/GitHubContext';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <GitHubProvider>
        <Box
          sx={{
            minHeight: '100vh',
            backgroundColor: 'background.default'
          }}
        >
          <Navbar />
          
          <Container maxWidth="lg" sx={{ py: 4 }}>
            <SearchBar />
            <ErrorAlert />
            <ProfileCard />
            <UserTabs />
          </Container>

          <Box
            component="footer"
            sx={{
              py: 3,
              px: 2,
              mt: 'auto',
              textAlign: 'center',
              color: 'text.secondary',
              borderTop: 1,
              borderColor: 'divider'
            }}
          >
            Built with React + Material UI | Data from GitHub API
          </Box>
        </Box>
      </GitHubProvider>
    </ThemeProvider>
  );
}

export default App;

