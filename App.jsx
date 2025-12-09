import { Container, Box } from '@mui/material';
import Header from './components/Header';
import Footer from './components/Footer';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import InterestsSection from './components/InterestsSection';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import ProjectsSection from './components/ProjectsSection';

function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      
      <Container maxWidth="lg" sx={{ flexGrow: 1, py: 4 }}>
        <AboutSection />
        <SkillsSection />
        <InterestsSection />
        <ExperienceSection />
        <EducationSection />
        <ProjectsSection />
      </Container>
      
      <Footer />
    </Box>
  );
}

export default App;