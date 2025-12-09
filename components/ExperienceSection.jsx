import { Card, CardContent, Typography, Box, Divider } from '@mui/material';
import WorkIcon from '@mui/icons-material/Work';

function ExperienceSection() {
  const experiences = [
    {
      title: 'Baryo Tap: Community Service App',
      project_type: 'Mini Capstone Project',
      period: '2025',
      description: 'A mobile-first application designed to connect local citizens with community service requests (e.g., reporting issues, viewing vegetable prices). Implemented **SQL database design** for efficient citizen and request tracking, and utilized **User-Centered Design (UCD)** principles to create an accessible and intuitive UI.'
    },
    {
      title: 'Online Pet Appointment Clinic',
      project_type: 'Web Application Development',
      period: '2024',
      description: 'Developed a comprehensive web platform for veterinary clinics, allowing pet owners to book, reschedule, and view appointments. Focused on **responsive front-end development** (HTML/CSS/JS) and integration with a **relational database** for managing client records and availability.'
    }
  ];

  return (
    <Card sx={{ maxWidth: '100%', margin: 3, padding: 2,borderRadius: 4 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <WorkIcon sx={{ mr: 1, color: '#1976d2' }} />
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
            Professional Experience
          </Typography>
        </Box>
        
        {experiences.map((exp, index) => (
          <Box key={index} sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              {exp.title}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              {exp.company} | {exp.period}
            </Typography>
            <Typography variant="body2" paragraph sx={{ mt: 1 }}>
              {exp.description}
            </Typography>
            {index < experiences.length - 1 && <Divider sx={{ mt: 2 }} />}
          </Box>
        ))}
      </CardContent>
    </Card>
  );
}

export default ExperienceSection;