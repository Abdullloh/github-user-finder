import {
  Card,
  CardContent,
  Avatar,
  Typography,
  Box,
  Chip,
  Button,
  Grid,
  Divider,
  Link,
  Skeleton
} from '@mui/material';
import {
  LocationOn,
  Link as LinkIcon,
  Business,
  Email,
  Twitter,
  GitHub,
  People,
  Book
} from '@mui/icons-material';
import { useGitHub } from '../context/GitHubContext';

const ProfileCard = () => {
  const { userData, loading } = useGitHub();

  if (loading && !userData) {
    return (
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
            <Skeleton variant="circular" width={120} height={120} />
            <Skeleton variant="text" width={200} height={40} />
            <Skeleton variant="text" width={150} height={30} />
            <Skeleton variant="rectangular" width="100%" height={100} />
          </Box>
        </CardContent>
      </Card>
    );
  }

  if (!userData) {
    return (
      <Card
        sx={{
          mb: 3,
          textAlign: 'center',
          py: 8,
          background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.05) 0%, rgba(124, 58, 237, 0.05) 100%)'
        }}
      >
        <CardContent>
          <GitHub sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h5" gutterBottom color="text.secondary">
            Search for a GitHub User
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Enter a username above to view their profile and repositories
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Avatar
                src={userData.avatar_url}
                alt={userData.name || userData.login}
                sx={{
                  width: 120,
                  height: 120,
                  mb: 2,
                  border: '4px solid',
                  borderColor: 'primary.main'
                }}
              />
              <Typography variant="h5" gutterBottom fontWeight="bold">
                {userData.name || userData.login}
              </Typography>
              <Typography variant="body1" color="text.secondary" gutterBottom>
                @{userData.login}
              </Typography>
              
              {userData.bio && (
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1, textAlign: 'center' }}
                >
                  {userData.bio}
                </Typography>
              )}

              <Button
                variant="contained"
                startIcon={<GitHub />}
                href={userData.html_url}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ mt: 2 }}
                fullWidth
              >
                View on GitHub
              </Button>
            </Box>
          </Grid>

          <Grid item xs={12} md={8}>
            <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
              <Chip
                icon={<People />}
                label={`${userData.followers} Followers`}
                color="primary"
                variant="outlined"
              />
              <Chip
                icon={<People />}
                label={`${userData.following} Following`}
                color="primary"
                variant="outlined"
              />
              <Chip
                icon={<Book />}
                label={`${userData.public_repos} Repositories`}
                color="secondary"
                variant="outlined"
              />
            </Box>

            <Divider sx={{ my: 2 }} />

            <Grid container spacing={2}>
              {userData.company && (
                <Grid item xs={12} sm={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Business color="action" fontSize="small" />
                    <Typography variant="body2">{userData.company}</Typography>
                  </Box>
                </Grid>
              )}

              {userData.location && (
                <Grid item xs={12} sm={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LocationOn color="action" fontSize="small" />
                    <Typography variant="body2">{userData.location}</Typography>
                  </Box>
                </Grid>
              )}

              {userData.email && (
                <Grid item xs={12} sm={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Email color="action" fontSize="small" />
                    <Link
                      href={`mailto:${userData.email}`}
                      variant="body2"
                      underline="hover"
                    >
                      {userData.email}
                    </Link>
                  </Box>
                </Grid>
              )}

              {userData.blog && (
                <Grid item xs={12} sm={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LinkIcon color="action" fontSize="small" />
                    <Link
                      href={userData.blog.startsWith('http') ? userData.blog : `https://${userData.blog}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="body2"
                      underline="hover"
                    >
                      {userData.blog}
                    </Link>
                  </Box>
                </Grid>
              )}

              {userData.twitter_username && (
                <Grid item xs={12} sm={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Twitter color="action" fontSize="small" />
                    <Link
                      href={`https://twitter.com/${userData.twitter_username}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="body2"
                      underline="hover"
                    >
                      @{userData.twitter_username}
                    </Link>
                  </Box>
                </Grid>
              )}

              {userData.created_at && (
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">
                    Member since {new Date(userData.created_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </Typography>
                </Grid>
              )}
            </Grid>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default ProfileCard;

