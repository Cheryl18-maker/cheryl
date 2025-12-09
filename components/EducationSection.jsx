import { Card, CardContent, Typography, Box, Divider } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';

function EducationSection() {
  const education = [
    {
      degree: 'Bachelor of Science in Information Technology',
      school: 'CTU-Argao',
      period: '2023 - present',
      details: 'Currently a 3rd year student'
    },
    {
      degree: 'Senior High School - ABM',
      school: 'Mantalongon National High School',
      period: '2022 - 2023',
      details: 'With High Honors.'
    }
  ];

  return (
    <Card sx={{ maxWidth: '100%', margin: 3, padding: 2 ,borderRadius: 4,}}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <SchoolIcon sx={{ mr: 1, color: '#1976d2' }} />
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
            Education
          </Typography>
        </Box>
        
        {education.map((edu, index) => (
          <Box key={index} sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              {edu.degree}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              {edu.school} | {edu.period}
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              {edu.details}
            </Typography>
            {index < education.length - 1 && <Divider sx={{ mt: 2 }} />}
          </Box>
        ))}
      </CardContent>
    </Card>
  );
}

export default EducationSection;