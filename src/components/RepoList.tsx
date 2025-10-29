import { useEffect, useRef, useCallback } from 'react';
import {
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Typography,
  Box,
  Chip,
  Link,
  Divider,
  CircularProgress
} from '@mui/material';
import {
  Star,
  ForkRight,
  Circle,
  OpenInNew,
  Update
} from '@mui/icons-material';
import { useGitHub } from '../context/GitHubContext';

interface LanguageColors {
  [key: string]: string;
}

const RepoList = () => {
  const { repos, loading, hasMoreRepos, loadMoreRepos, userData } = useGitHub();
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const handleObserver = useCallback((entries: IntersectionObserverEntry[]) => {
    const target = entries[0];
    if (target.isIntersecting && hasMoreRepos && !loading) {
      loadMoreRepos();
    }
  }, [hasMoreRepos, loading, loadMoreRepos]);

  useEffect(() => {
    const option: IntersectionObserverInit = {
      root: null,
      rootMargin: '20px',
      threshold: 0
    };

    observerRef.current = new IntersectionObserver(handleObserver, option);
    
    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [handleObserver]);

  if (!userData) {
    return null;
  }

  if (repos.length === 0 && !loading) {
    return (
      <Card>
        <CardContent sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="body1" color="text.secondary">
            No public repositories found
          </Typography>
        </CardContent>
      </Card>
    );
  }

  const languageColors: LanguageColors = {
    JavaScript: '#f1e05a',
    TypeScript: '#2b7489',
    Python: '#3572A5',
    Java: '#b07219',
    Go: '#00ADD8',
    Ruby: '#701516',
    PHP: '#4F5D95',
    CSS: '#563d7c',
    HTML: '#e34c26',
    Shell: '#89e051',
    C: '#555555',
    'C++': '#f34b7d',
    'C#': '#178600',
    Rust: '#dea584',
    Swift: '#ffac45',
    Kotlin: '#F18E33',
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom fontWeight="bold" sx={{ mb: 2 }}>
          Public Repositories ({userData.public_repos})
        </Typography>
        
        <List sx={{ pt: 0 }}>
          {repos.map((repo, index) => (
            <Box key={repo.id}>
              <ListItem
                sx={{
                  px: 0,
                  py: 2,
                  alignItems: 'flex-start',
                  '&:hover': {
                    backgroundColor: 'action.hover',
                    borderRadius: 1,
                    px: 2,
                    mx: -2
                  }
                }}
              >
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Link
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="h6"
                        sx={{
                          fontWeight: 600,
                          fontSize: '1.1rem',
                          textDecoration: 'none',
                          '&:hover': { textDecoration: 'underline' }
                        }}
                      >
                        {repo.name}
                      </Link>
                      <OpenInNew fontSize="small" color="action" />
                      {repo.private && (
                        <Chip label="Private" size="small" color="warning" />
                      )}
                      {repo.fork && (
                        <Chip label="Fork" size="small" variant="outlined" />
                      )}
                    </Box>
                  }
                  secondary={
                    <Box>
                      {repo.description && (
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mb: 1 }}
                        >
                          {repo.description}
                        </Typography>
                      )}
                      
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
                        {repo.language && (
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <Circle
                              sx={{
                                fontSize: 12,
                                color: languageColors[repo.language] || '#858585'
                              }}
                            />
                            <Typography variant="caption" color="text.secondary">
                              {repo.language}
                            </Typography>
                          </Box>
                        )}
                        
                        {repo.stargazers_count > 0 && (
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <Star sx={{ fontSize: 16, color: 'text.secondary' }} />
                            <Typography variant="caption" color="text.secondary">
                              {repo.stargazers_count.toLocaleString()}
                            </Typography>
                          </Box>
                        )}
                        
                        {repo.forks_count > 0 && (
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <ForkRight sx={{ fontSize: 16, color: 'text.secondary' }} />
                            <Typography variant="caption" color="text.secondary">
                              {repo.forks_count.toLocaleString()}
                            </Typography>
                          </Box>
                        )}

                        {repo.updated_at && (
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <Update sx={{ fontSize: 16, color: 'text.secondary' }} />
                            <Typography variant="caption" color="text.secondary">
                              Updated {new Date(repo.updated_at).toLocaleDateString()}
                            </Typography>
                          </Box>
                        )}
                      </Box>

                      {repo.topics && repo.topics.length > 0 && (
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
                          {repo.topics.map((topic) => (
                            <Chip
                              key={topic}
                              label={topic}
                              size="small"
                              variant="outlined"
                              sx={{ fontSize: '0.7rem', height: 20 }}
                            />
                          ))}
                        </Box>
                      )}
                    </Box>
                  }
                />
              </ListItem>
              {index < repos.length - 1 && <Divider />}
            </Box>
          ))}
        </List>

        {hasMoreRepos && (
          <Box
            ref={loadMoreRef}
            sx={{
              display: 'flex',
              justifyContent: 'center',
              py: 2
            }}
          >
            {loading && <CircularProgress size={30} />}
          </Box>
        )}

        {!hasMoreRepos && repos.length > 0 && (
          <Typography
            variant="body2"
            color="text.secondary"
            align="center"
            sx={{ mt: 2 }}
          >
            No more repositories to load
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default RepoList;

