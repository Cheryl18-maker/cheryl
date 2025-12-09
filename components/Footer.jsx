import { Box, Typography, Container } from '@mui/material';

function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <Box sx={{ backgroundColor: '#085773ff', color: 'white', py: 3, mt: 5 }}>
      <Container maxWidth="lg">
        <Typography variant="body1" align="center">
          © {currentYear} - Created by Cheryl Jane P. Geoman
        </Typography>
        <Typography variant="body2" align="center" sx={{ mt: 1 }}>
          All rights reserved
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;