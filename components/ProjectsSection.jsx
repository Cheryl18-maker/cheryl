import { Card, CardContent, Typography, Grid, Paper, Box, Chip } from '@mui/material';
import FolderIcon from '@mui/icons-material/Folder';

function ProjectsSection() {
  const projects = [
    {
      title: 'Online Student Enrollment Platform', 
      description: 'A comprehensive system allowing students to register, select courses, and manage academic records. Focused on secure data handling and implementing a clear, multi-step **User Interface (UI)** for registration flow.',
      technologies: ['PHP', 'SQL (MySQL)', 'JavaScript', 'CSS', 'Github'],
      type: 'Group Project'
    },
    {
      title: 'Baryo Tap: Community Service App',
      description: 'A mobile-first application connecting citizens with community service requests (reporting issues, volunteer coordination). Utilized **SQL database design** for efficient tracking and applied **User-Centered Design (UCD)** principles for accessibility.',
      technologies: ['Figma', 'SQL Database', 'HTML/CSS'],
      type: 'Mini Capstone Project'
    },
    {
      title: 'Online Pet Appointment Clinic',
      description: 'A platform for veterinary clinics to manage client and pet appointments, allowing owners to book and view schedules. Emphasis on **responsive front-end development** and relational database integration for client records.',
      technologies: ['HTML/CSS/JS', 'SQL' , 'Backend Language (e.g., PHP or Python)'],
      type: 'Paired Project'
    }
  ];
  

  return (
    <Card sx={{ maxWidth: '100%', margin: 3, padding: 2,borderRadius: 4 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <FolderIcon sx={{ mr: 1, color: '#1976d2' }} />
          <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
            Featured Projects
          </Typography>
        </Box>
        
        <Grid container spacing={3}>
          {projects.map((project, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Paper elevation={3} sx={{ padding: 2, height: '100%' }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  {project.title}
                </Typography>
                <Chip 
                  label={project.type} 
                  size="small" 
                  color="secondary" 
                  sx={{ mb: 2 }}
                />
                <Typography variant="body2" paragraph>
                  {project.description}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {project.technologies.map((tech, idx) => (
                    <Chip 
                      key={idx} 
                      label={tech} 
                      size="small" 
                      variant="outlined"
                    />
                  ))}
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );
}

export default ProjectsSection;