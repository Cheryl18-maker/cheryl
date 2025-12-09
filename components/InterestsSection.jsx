import { Card, CardContent, Typography, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';

function InterestsSection() {
  const interests = [
    'Web Development & Modern Frameworks',
    'Data Visualization',
    'Creating Interactive User Experiences (UX/UI) ',
    'Problem Solving & Algorithm Design'
  ];

  return (
    <Card sx={{ maxWidth: '100%', margin: 3, padding: 2,borderRadius: 4 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
          Interests
        </Typography>
        
        <List>
          {interests.map((interest, index) => (
            <ListItem key={index}>
              <ListItemIcon>
                <FavoriteIcon color="error" />
              </ListItemIcon>
              <ListItemText primary={interest} />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}

export default InterestsSection;