import { Card, CardContent, Typography, Avatar, Box } from '@mui/material';
import profileImage from '../assets/profile.jpg';  // Import your image

function AboutSection() {
  return (
    <Card sx={{ maxWidth: '100%', margin: 3, padding: 2,borderRadius: 4  }}>
      <CardContent>
        
        {/* Profile Info Row */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Avatar 
            src={profileImage}
            alt="Cheryl Jane Geoman" // Improved alt text
            sx={{ width: 120, height: 120, mr: 3 }}
          >
            {/* Fallback initials, only visible if profileImage fails to load */}
            CJ
          </Avatar>
          <Box>
            {/* Removed square brackets from around the name */}
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
              Cheryl Jane Geoman
            </Typography>
            {/* Removed square brackets from around the title */}
            <Typography variant="h6" color="text.secondary">
              BSIT Student/Youth Leader
            </Typography>
          </Box>
        </Box>
        
        {/* About Me Title */}
        <Typography variant="h5" gutterBottom sx={{ mt: 3, fontWeight: 'bold' }}>
          About Me
        </Typography>
        
        {/* About Me Paragraph */}
        <Typography variant="body1" paragraph>
          I am a passionate BSIT student exploring web technology with expertise in front-end development. 
          I love creating innovative solutions and learning new technologies. 
          With a strong foundation in user interface (UI) principles, I strive to 
          deliver quality work in every project I undertake.
        </Typography>
        
      </CardContent>
    </Card>
  );
}

export default AboutSection;