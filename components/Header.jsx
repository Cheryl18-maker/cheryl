import { AppBar, Toolbar, Typography, Box } from '@mui/material'; // Removed Container
import PersonIcon from '@mui/icons-material/Person';

function Header() {
  return (
    <AppBar position="static" sx={{ backgroundColor: '#085773ff' }}>
      
      {/* 1. Container is removed entirely. */}
      {/* The Toolbar now spans 100% of the AppBar. */}
      <Toolbar disableGutters> 
          
        {/* 2. Set ml: 2 to reintroduce a small margin from the *very* edge. 
           If you want NO padding at all, remove this ml property. */}
        <PersonIcon sx={{ ml: 2, mr: 1, fontSize: 30, color: 'white' }} />
          
        <Typography 
          variant="h5" 
          component="div" 
          sx={{ 
              flexGrow: 0, 
              fontWeight: 'bold', 
              color: 'white',
              mr: 4 
          }}
        >
          My Professional Portfolio
        </Typography>
          
        {/* Empty Box consumes remaining space and pushes the nav box to the right */}
        <Box sx={{ flexGrow: 1 }} /> 
          
        {/* The navigation box */}
        <Box sx={{ display: 'flex', gap: 2, mr: 2 }}> 
          {/* Add mr: 2 here to give a margin on the far right edge */}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;