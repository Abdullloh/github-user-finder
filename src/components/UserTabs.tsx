import { useState, SyntheticEvent, ReactNode } from 'react';
import {
  Box,
  Tabs,
  Tab,
  Card,
  CardContent,
  Typography,
  Grid,
  Divider
} from '@mui/material';
import {
  Book,
  Info,
  Star,
  ForkRight,
  Visibility
} from '@mui/icons-material';
import RepoList from './RepoList';
import { useGitHub } from '../context/GitHubContext';

interface TabPanelProps {
  children?: ReactNode;
  value: number;
  index: number;
}

function TabPanel({ children, value, index, ...other }: TabPanelProps) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`user-tabpanel-${index}`}
      aria-labelledby={`user-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

const UserTabs = () => {
  const [value, setValue] = useState(0);
  const { userData, repos } = useGitHub();

  const handleChange = (_event: SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  if (!userData) {
    return null;
  }

  const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
  const totalForks = repos.reduce((sum, repo) => sum + repo.forks_count, 0);
  const totalWatchers = repos.reduce((sum, repo) => sum + repo.watchers_count, 0);
  const languages = [...new Set(repos.map(repo => repo.language).filter(Boolean))];

  return (
    <Box>
      <Card sx={{ mb: 2 }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="user information tabs"
          variant="fullWidth"
          sx={{
            borderBottom: 1,
            borderColor: 'divider',
            '& .MuiTab-root': {
              fontWeight: 600,
              fontSize: '1rem'
            }
          }}
        >
          <Tab icon={<Book />} iconPosition="start" label="Repositories" />
          <Tab icon={<Info />} iconPosition="start" label="Statistics" />
        </Tabs>
      </Card>

      <TabPanel value={value} index={0}>
        <RepoList />
      </TabPanel>

      <TabPanel value={value} index={1}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom fontWeight="bold" sx={{ mb: 3 }}>
              Repository Statistics
            </Typography>
            
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6} md={3}>
                <Box
                  sx={{
                    textAlign: 'center',
                    p: 2,
                    borderRadius: 2,
                    backgroundColor: 'action.hover'
                  }}
                >
                  <Book sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                  <Typography variant="h4" fontWeight="bold">
                    {userData.public_repos}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Repositories
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Box
                  sx={{
                    textAlign: 'center',
                    p: 2,
                    borderRadius: 2,
                    backgroundColor: 'action.hover'
                  }}
                >
                  <Star sx={{ fontSize: 40, color: 'warning.main', mb: 1 }} />
                  <Typography variant="h4" fontWeight="bold">
                    {totalStars.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Stars
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Box
                  sx={{
                    textAlign: 'center',
                    p: 2,
                    borderRadius: 2,
                    backgroundColor: 'action.hover'
                  }}
                >
                  <ForkRight sx={{ fontSize: 40, color: 'info.main', mb: 1 }} />
                  <Typography variant="h4" fontWeight="bold">
                    {totalForks.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Forks
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Box
                  sx={{
                    textAlign: 'center',
                    p: 2,
                    borderRadius: 2,
                    backgroundColor: 'action.hover'
                  }}
                >
                  <Visibility sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
                  <Typography variant="h4" fontWeight="bold">
                    {totalWatchers.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Watchers
                  </Typography>
                </Box>
              </Grid>
            </Grid>

            <Divider sx={{ my: 3 }} />

            <Typography variant="h6" gutterBottom fontWeight="bold" sx={{ mb: 2 }}>
              Programming Languages
            </Typography>
            
            {languages.length > 0 ? (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {languages.map((lang) => (
                  <Box
                    key={lang}
                    sx={{
                      px: 2,
                      py: 1,
                      borderRadius: 1,
                      backgroundColor: 'action.hover',
                      border: 1,
                      borderColor: 'divider'
                    }}
                  >
                    <Typography variant="body2" fontWeight="medium">
                      {lang}
                    </Typography>
                  </Box>
                ))}
              </Box>
            ) : (
              <Typography variant="body2" color="text.secondary">
                No language data available
              </Typography>
            )}

            <Divider sx={{ my: 3 }} />

            <Typography variant="h6" gutterBottom fontWeight="bold" sx={{ mb: 2 }}>
              Account Overview
            </Typography>
            
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">
                  Public Repositories
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {userData.public_repos}
                </Typography>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">
                  Public Gists
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {userData.public_gists}
                </Typography>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">
                  Followers
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {userData.followers.toLocaleString()}
                </Typography>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">
                  Following
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {userData.following.toLocaleString()}
                </Typography>
              </Grid>

              <Grid item xs={12}>
                <Typography variant="body2" color="text.secondary">
                  Member Since
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {new Date(userData.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </TabPanel>
    </Box>
  );
};

export default UserTabs;

