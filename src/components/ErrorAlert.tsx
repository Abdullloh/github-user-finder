import { Alert, AlertTitle, Collapse, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useGitHub } from '../context/GitHubContext';
import { useState, useEffect } from 'react';

const ErrorAlert = () => {
  const { error } = useGitHub();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (error) {
      setOpen(true);
    }
  }, [error]);

  if (!error) return null;

  return (
    <Collapse in={open}>
      <Alert
        severity="error"
        sx={{ mb: 2 }}
        action={
          <IconButton
            aria-label="close"
            color="inherit"
            size="small"
            onClick={() => setOpen(false)}
          >
            <CloseIcon fontSize="inherit" />
          </IconButton>
        }
      >
        <AlertTitle>Error</AlertTitle>
        {error}
      </Alert>
    </Collapse>
  );
};

export default ErrorAlert;

