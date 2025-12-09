import { Card, CardContent, Typography, Chip, Box,Container } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';

function SkillsSection() {
  const skills = [
    'User-Centered Design', 'Figma/Prototyping', 'SQL', 'Database Design', 
    'HTML/CSS', 'Responsive Design', 'Visual Hierarchy'
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <Card sx={{ padding: 3, boxShadow: 3,borderRadius: 4 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <CodeIcon sx={{ mr: 1, color: '#1976d2' }} />
            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
              Skills & Technologies
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
            {skills.map((skill, index) => (
              <Chip 
                key={index} 
                label={skill} 
                color="primary" 
                variant="outlined"
                sx={{ fontSize: '0.9rem' }}
              />
            ))}
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}

export default SkillsSection;