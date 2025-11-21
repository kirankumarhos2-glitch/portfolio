import React, { useState } from 'react';
import { 
  createTheme, 
  ThemeProvider, 
  CssBaseline, 
  Container, 
  Box, 
  Typography, 
  AppBar, 
  Toolbar, 
  IconButton, 
  Tabs, 
  Tab, 
  Grid, 
  Card, 
  CardContent, 
  Chip, 
  Stack,
  Button
} from '@mui/material';

// Icons
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import TerminalIcon from '@mui/icons-material/Terminal';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import MemoryIcon from '@mui/icons-material/Memory';
import WebIcon from '@mui/icons-material/Web';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import WorkIcon from '@mui/icons-material/Work';

// 1. Create a Custom Dark Theme
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#22d3ee', // Cyan color
    },
    background: {
      default: '#0f172a', // Dark Slate (Background)
      paper: '#1e293b',   // Lighter Slate (Cards)
    },
    text: {
      primary: '#f1f5f9',
      secondary: '#94a3b8',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h2: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 600,
    }
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          transition: '0.3s',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 8px 20px rgba(34, 211, 238, 0.15)',
            borderColor: '#22d3ee',
          },
          border: '1px solid rgba(255, 255, 255, 0.05)',
        },
      },
    },
  },
});

const Portfolio = () => {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  // DATA FROM RESUME
  const personalInfo = {
    name: "Kiran Kumar",
    role: "Full Stack Developer | Java & React Specialist",
    email: "kirankumarhos2@gmail.com",
    linkedin: "https://linkedin.com/in/kiran-kumar-98bab4320",
  };

  const projects = [
    {
      title: "School Management System",
      tech: ["React", "Laravel", "SQL"],
      desc: "A comprehensive web system managing students, staff, attendance, and transportation mapping.",
      type: "Full Stack"
    },
    {
      title: "Crop Disease Detection",
      tech: ["Python", "CNN", "Deep Learning"],
      desc: "AI model implementing Convolutional Neural Networks to detect plant diseases from leaf imagery.",
      type: "AI / ML"
    },
    {
      title: "Auto Purchase Approval",
      tech: ["Power Automate", "D365"],
      desc: "Automated workflow integrating Teams and Outlook for real-time purchase order approvals.",
      type: "Automation"
    },
    {
      title: "Smart Gardening System",
      tech: ["IoT", "Raspberry Pi"],
      desc: "IoT-based system for automated plant care and real-time monitoring of soil conditions.",
      type: "IoT"
    }
  ];

  const experience = [
    {
      role: "Microsoft Azure Intern",
      company: "iTree Dynamics Solution",
      date: "Feb 2025 - May 2025",
      desc: "Worked on Real-time Industrial Applications using Microsoft Power Platforms."
    },
    {
      role: "Java Full Stack Intern",
      company: "Jay Blues Technology",
      date: "Internship",
      desc: "Developed modules for both frontend and backend integration."
    }
  ];

  const skills = [
    { category: "Frontend", icon: <WebIcon color="primary" />, items: ["ReactJS", "JavaScript", "HTML5/CSS3"] },
    { category: "Backend", icon: <StorageIcon color="primary" />, items: ["Java", "Spring Boot", "PHP Laravel"] },
    { category: "Database", icon: <StorageIcon color="primary" />, items: ["SQL", "MySQL"] },
    { category: "Emerging Tech", icon: <MemoryIcon color="primary" />, items: ["IoT", "Deep Learning", "Azure"] }
  ];

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline /> {/* Resets CSS for Dark Mode */}
      
      {/* Navbar */}
      <AppBar position="sticky" color="transparent" elevation={0} sx={{ backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters>
            <TerminalIcon sx={{ display: { xs: 'flex' }, mr: 1, color: 'primary.main' }} />
            <Typography
              variant="h6"
              noWrap
              component="a"
              href="/"
              sx={{
                mr: 2,
                flexGrow: 1,
                fontFamily: 'monospace',
                fontWeight: 700,
                letterSpacing: '.2rem',
                color: 'inherit',
                textDecoration: 'none',
              }}
            >
              Kiran.dev
            </Typography>

            <Box>
              <IconButton color="primary" href={personalInfo.linkedin} target="_blank">
                <LinkedInIcon />
              </IconButton>
              <IconButton color="primary" href={`mailto:${personalInfo.email}`}>
                <EmailIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Hero Section */}
      <Container maxWidth="lg" sx={{ mt: 8, mb: 8 }}>
        <Chip 
          label="Open to Work" 
          color="primary" 
          variant="outlined" 
          sx={{ mb: 3, borderRadius: 1 }} 
        />
        <Typography variant="h2" component="h1" gutterBottom>
          Building <span style={{ color: '#22d3ee' }}>Scalable</span> Solutions.
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph sx={{ maxWidth: 700 }}>
          Hi, I'm {personalInfo.name}. An enthusiastic {personalInfo.role} focused on solving real-world challenges through code.
        </Typography>

        <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mt: 4 }}>
          {["Java", "React", "Spring Boot", "IoT", "Azure"].map((skill) => (
             <Chip key={skill} label={skill} sx={{ backgroundColor: 'rgba(255,255,255,0.05)', color: 'text.secondary' }} />
          ))}
        </Stack>
      </Container>

      {/* Tabs Section */}
      <Container maxWidth="lg" sx={{ mb: 10 }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
          <Tabs value={tabValue} onChange={handleTabChange} textColor="primary" indicatorColor="primary">
            <Tab label="Projects" />
            <Tab label="Experience" />
            <Tab label="Skills" />
          </Tabs>
        </Box>

        {/* TAB 1: PROJECTS */}
        {tabValue === 0 && (
          <Grid container spacing={4}>
            {projects.map((project, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: 1 }}>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box display="flex" justifyContent="space-between" mb={2}>
                      <Chip label={project.type} size="small" color="primary" variant="outlined" />
                      <OpenInNewIcon color="disabled" fontSize="small" />
                    </Box>
                    <Typography gutterBottom variant="h5" component="h2">
                      {project.title}
                    </Typography>
                    <Typography color="text.secondary" paragraph>
                      {project.desc}
                    </Typography>
                    <Stack direction="row" spacing={1} mt={2}>
                      <CodeIcon fontSize="small" color="primary" />
                      <Typography variant="caption" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
                        {project.tech.join(' • ')}
                      </Typography>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {/* TAB 2: EXPERIENCE */}
        {tabValue === 1 && (
          <Box maxWidth="md">
            {experience.map((job, index) => (
              <Box key={index} sx={{ position: 'relative', borderLeft: '2px solid #334155', pl: 4, pb: 6 }}>
                <Box 
                  sx={{ 
                    position: 'absolute', 
                    left: -9, 
                    top: 0, 
                    width: 16, 
                    height: 16, 
                    borderRadius: '50%', 
                    bgcolor: 'primary.main',
                    boxShadow: '0 0 10px #22d3ee'
                  }} 
                />
                <Typography variant="h5" component="h3" gutterBottom>
                  {job.role}
                </Typography>
                <Typography variant="subtitle1" color="primary" gutterBottom>
                  {job.company}
                </Typography>
                <Typography variant="caption" display="block" sx={{ mb: 2, color: 'text.secondary', fontFamily: 'monospace' }}>
                  {job.date}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {job.desc}
                </Typography>
              </Box>
            ))}
          </Box>
        )}

        {/* TAB 3: SKILLS */}
        {tabValue === 2 && (
          <Grid container spacing={3}>
            {skills.map((skillGroup, index) => (
              <Grid item xs={12} sm={6} key={index}>
                <Card sx={{ height: '100%', bgcolor: 'background.paper' }}>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                      {skillGroup.icon}
                      <Typography variant="h6">{skillGroup.category}</Typography>
                    </Stack>
                    <Box display="flex" flexWrap="wrap" gap={1}>
                      {skillGroup.items.map((item) => (
                        <Chip key={item} label={item} sx={{ bgcolor: 'rgba(34, 211, 238, 0.1)', color: '#22d3ee' }} />
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

      </Container>
    </ThemeProvider>
  );
};

export default Portfolio;