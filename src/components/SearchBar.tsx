import { useState, useRef, FormEvent, ChangeEvent } from 'react';
import {
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Paper,
  Tooltip
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import { useGitHub } from '../context/GitHubContext';
import { debounce } from '../utils/debounce';

const SearchBar = () => {
  const [username, setUsername] = useState('');
  const { fetchUser, fetchRepos, clearData } = useGitHub();

  const debouncedSearchRef = useRef(
    debounce((value: string, fetchUserFn: typeof fetchUser, fetchReposFn: typeof fetchRepos) => {
      if (value.trim()) {
        fetchUserFn(value.trim())
          .then(() => fetchReposFn(value.trim()))
          .catch(() => {});
      }
    }, 500)
  );

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setUsername(value);
    
    if (value.trim()) {
      debouncedSearchRef.current(value, fetchUser, fetchRepos);
    } else {
      clearData();
    }
  };

  const handleClear = () => {
    setUsername('');
    clearData();
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (username.trim()) {
      fetchUser(username.trim())
        .then(() => fetchRepos(username.trim()))
        .catch(() => {});
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        mb: 3,
        borderRadius: 2,
        background: 'transparent'
      }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ width: '100%' }}
      >
        <TextField
          fullWidth
          value={username}
          onChange={handleInputChange}
          placeholder="Search GitHub username..."
          variant="outlined"
          autoComplete="off"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
            endAdornment: username && (
              <InputAdornment position="end">
                <Tooltip title="Clear search">
                  <IconButton
                    onClick={handleClear}
                    edge="end"
                    size="small"
                  >
                    <ClearIcon />
                  </IconButton>
                </Tooltip>
              </InputAdornment>
            ),
            sx: {
              borderRadius: 3,
              backgroundColor: 'background.paper',
              '& fieldset': {
                borderWidth: 2,
              },
              '&:hover fieldset': {
                borderColor: 'primary.main',
              },
              '&.Mui-focused fieldset': {
                borderWidth: 2,
              }
            }
          }}
        />
      </Box>
    </Paper>
  );
};

export default SearchBar;

