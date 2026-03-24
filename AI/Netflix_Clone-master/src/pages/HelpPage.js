import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  InputAdornment,
  Chip,
  Stack,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Search as SearchIcon,
  ExpandMore as ExpandMoreIcon,
  Help as HelpIcon,
  Phone as PhoneIcon,
  Chat as ChatIcon,
  PlayCircleOutline as PlayIcon,
  Settings as SettingsIcon,
  Payment as PaymentIcon,
  Devices as DevicesIcon,
  Security as SecurityIcon,
  Movie as MovieIcon,
  Download as DownloadIcon,
  ContactSupport as ContactIcon,
  Schedule as ScheduleIcon,
} from '@mui/icons-material';
import Header from '../ui/Header';

function HelpPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [contactDialog, setContactDialog] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Topics', icon: <HelpIcon /> },
    { id: 'account', label: 'Account & Billing', icon: <PaymentIcon /> },
    { id: 'streaming', label: 'Streaming Issues', icon: <PlayIcon /> },
    { id: 'devices', label: 'Devices & Apps', icon: <DevicesIcon /> },
    { id: 'content', label: 'Movies & TV Shows', icon: <MovieIcon /> },
    { id: 'downloads', label: 'Downloads', icon: <DownloadIcon /> },
    { id: 'security', label: 'Security & Privacy', icon: <SecurityIcon /> },
  ];

  const faqs = [
    {
      id: 1,
      category: 'account',
      question: 'How do I change my Netflix plan?',
      answer: 'You can change your Netflix plan at any time by visiting your Account page. Click on "Change plan" in the Plan Details section. Changes take effect immediately, and you\'ll be charged the new amount on your next billing date.',
      popular: true,
    },
    {
      id: 2,
      category: 'account',
      question: 'How do I cancel my Netflix subscription?',
      answer: 'To cancel your Netflix subscription, go to your Account page and click "Cancel Membership" in the Membership & Billing section. Your account will remain active until the end of your current billing period.',
      popular: true,
    },
    {
      id: 3,
      category: 'streaming',
      question: 'Netflix is not working or loading',
      answer: 'If Netflix isn\'t working, try these steps: 1) Check your internet connection, 2) Restart your device, 3) Sign out and back in to Netflix, 4) Clear your browser cache, 5) Try a different device.',
      popular: true,
    },
    {
      id: 4,
      category: 'streaming',
      question: 'Video quality is poor or pixelated',
      answer: 'Poor video quality can be caused by a slow internet connection, device limitations, or account settings. Check your internet speed (minimum 25 Mbps for 4K), adjust playback settings in your account, and ensure your device supports the desired quality.',
      popular: false,
    },
    {
      id: 5,
      category: 'devices',
      question: 'How many devices can I use with Netflix?',
      answer: 'You can use Netflix on multiple devices, but the number of simultaneous streams depends on your plan: Basic (1 stream), Standard (2 streams), Premium (4 streams). You can download content on up to 6 devices.',
      popular: true,
    },
    {
      id: 6,
      category: 'content',
      question: 'Why did a movie or TV show disappear?',
      answer: 'Netflix licenses content from studios and distributors. When these licenses expire, content may be removed. We constantly add new titles, so check back regularly for fresh content.',
      popular: false,
    },
    {
      id: 7,
      category: 'downloads',
      question: 'How do I download movies and TV shows?',
      answer: 'Look for the download icon on titles that support offline viewing. Tap the icon to start downloading. You can find your downloads in the Downloads section of the app. Note that downloads are only available on mobile devices.',
      popular: true,
    },
    {
      id: 8,
      category: 'security',
      question: 'How do I secure my Netflix account?',
      answer: 'Keep your account secure by: 1) Using a strong, unique password, 2) Not sharing your account details, 3) Signing out of devices you no longer use, 4) Monitoring your viewing activity for unusual content.',
      popular: false,
    },
    {
      id: 9,
      category: 'account',
      question: 'How do I update my payment method?',
      answer: 'Go to your Account page and select "Manage payment info" in the Membership & Billing section. You can add, remove, or update payment methods. Changes take effect on your next billing date.',
      popular: true,
    },
    {
      id: 10,
      category: 'streaming',
      question: 'Audio and video are out of sync',
      answer: 'Audio sync issues can be caused by device problems or network issues. Try: 1) Restarting the title, 2) Checking other titles for the same issue, 3) Restarting your device, 4) Checking your internet connection.',
      popular: false,
    },
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const popularFaqs = faqs.filter(faq => faq.popular);

  return (
    <Box sx={{ backgroundColor: 'background.default', minHeight: '100vh' }}>
      <Header />
      
      <Container maxWidth="lg" sx={{ pt: 16, pb: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(-1)}
            sx={{ mb: 2 }}
          >
            Back
          </Button>
          
          <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', mb: 1 }}>
            Help Center
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Find answers to common questions and get support
          </Typography>
        </Box>

        {/* Search Bar */}
        <Paper elevation={2} sx={{ p: 3, mb: 4 }}>
          <TextField
            fullWidth
            placeholder="Search for help topics, error codes, or questions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 2 }}
          />
          
          <Typography variant="body2" color="text.secondary">
            Popular searches: streaming problems, cancel subscription, download issues, payment methods
          </Typography>
        </Paper>

        <Grid container spacing={4}>
          {/* Categories Sidebar */}
          <Grid item xs={12} md={3}>
            <Paper elevation={2} sx={{ p: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Browse Topics
              </Typography>
              
              <List dense>
                {categories.map((category) => (
                  <ListItem
                    key={category.id}
                    button
                    selected={selectedCategory === category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    sx={{
                      borderRadius: 1,
                      mb: 0.5,
                      '&.Mui-selected': {
                        backgroundColor: 'primary.main',
                        color: 'primary.contrastText',
                        '&:hover': {
                          backgroundColor: 'primary.dark',
                        },
                      },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 36, color: 'inherit' }}>
                      {category.icon}
                    </ListItemIcon>
                    <ListItemText primary={category.label} />
                  </ListItem>
                ))}
              </List>

              {/* Contact Support */}
              <Box sx={{ mt: 3, pt: 3, borderTop: 1, borderColor: 'divider' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Need More Help?
                </Typography>
                
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<ContactIcon />}
                  onClick={() => setContactDialog(true)}
                  sx={{ mb: 1 }}
                >
                  Contact Support
                </Button>
                
                <Typography variant="caption" color="text.secondary">
                  Available 24/7 to help you
                </Typography>
              </Box>
            </Paper>
          </Grid>

          {/* Main Content */}
          <Grid item xs={12} md={9}>
            {/* Quick Actions */}
            {!searchQuery && selectedCategory === 'all' && (
              <Box sx={{ mb: 4 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Quick Actions
                </Typography>
                
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6} md={4}>
                    <Card
                      sx={{
                        cursor: 'pointer',
                        transition: 'transform 0.2s ease',
                        '&:hover': { transform: 'translateY(-2px)' },
                      }}
                      onClick={() => navigate('/settings')}
                    >
                      <CardContent sx={{ textAlign: 'center', py: 3 }}>
                        <SettingsIcon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                          Account Settings
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Manage your account
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  
                  <Grid item xs={12} sm={6} md={4}>
                    <Card
                      sx={{
                        cursor: 'pointer',
                        transition: 'transform 0.2s ease',
                        '&:hover': { transform: 'translateY(-2px)' },
                      }}
                      onClick={() => setSelectedCategory('account')}
                    >
                      <CardContent sx={{ textAlign: 'center', py: 3 }}>
                        <PaymentIcon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                          Billing Help
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Payment and plans
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  
                  <Grid item xs={12} sm={6} md={4}>
                    <Card
                      sx={{
                        cursor: 'pointer',
                        transition: 'transform 0.2s ease',
                        '&:hover': { transform: 'translateY(-2px)' },
                      }}
                      onClick={() => setSelectedCategory('streaming')}
                    >
                      <CardContent sx={{ textAlign: 'center', py: 3 }}>
                        <PlayIcon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                          Streaming Issues
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Playback problems
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </Box>
            )}

            {/* Popular FAQs */}
            {!searchQuery && selectedCategory === 'all' && (
              <Box sx={{ mb: 4 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Popular Questions
                </Typography>
                
                {popularFaqs.slice(0, 3).map((faq) => (
                  <Accordion key={faq.id} sx={{ mb: 1 }}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="subtitle1">{faq.question}</Typography>
                        <Chip label="Popular" size="small" color="primary" />
                      </Box>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography>{faq.answer}</Typography>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Box>
            )}

            {/* FAQ Results */}
            <Paper elevation={2} sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                {searchQuery ? `Search Results (${filteredFaqs.length})` : 
                 selectedCategory === 'all' ? 'All Questions' : 
                 categories.find(c => c.id === selectedCategory)?.label}
              </Typography>

              {filteredFaqs.length === 0 ? (
                <Alert severity="info">
                  No questions found. Try a different search term or browse by category.
                </Alert>
              ) : (
                filteredFaqs.map((faq) => (
                  <Accordion key={faq.id} sx={{ mb: 1 }}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="subtitle1">{faq.question}</Typography>
                        {faq.popular && <Chip label="Popular" size="small" color="primary" />}
                      </Box>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography>{faq.answer}</Typography>
                    </AccordionDetails>
                  </Accordion>
                ))
              )}
            </Paper>
          </Grid>
        </Grid>

        {/* Contact Support Dialog */}
        <Dialog
          open={contactDialog}
          onClose={() => setContactDialog(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>Contact Support</DialogTitle>
          <DialogContent>
            <Typography variant="body1" sx={{ mb: 3 }}>
              Choose how you'd like to get in touch with our support team:
            </Typography>
            
            <Stack spacing={2}>
              <Card
                sx={{
                  p: 2,
                  cursor: 'pointer',
                  border: '1px solid',
                  borderColor: 'divider',
                  '&:hover': {
                    borderColor: 'primary.main',
                    backgroundColor: 'action.hover',
                  },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <ChatIcon color="primary" />
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      Live Chat
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Chat with our support team • Available 24/7
                    </Typography>
                  </Box>
                </Box>
              </Card>
              
              <Card
                sx={{
                  p: 2,
                  cursor: 'pointer',
                  border: '1px solid',
                  borderColor: 'divider',
                  '&:hover': {
                    borderColor: 'primary.main',
                    backgroundColor: 'action.hover',
                  },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <PhoneIcon color="primary" />
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      Phone Support
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Call us at 1-866-579-7172 • Available 24/7
                    </Typography>
                  </Box>
                </Box>
              </Card>
              
              <Card
                sx={{
                  p: 2,
                  cursor: 'pointer',
                  border: '1px solid',
                  borderColor: 'divider',
                  '&:hover': {
                    borderColor: 'primary.main',
                    backgroundColor: 'action.hover',
                  },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <ScheduleIcon color="primary" />
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      Schedule a Call
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      We'll call you back at your preferred time
                    </Typography>
                  </Box>
                </Box>
              </Card>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setContactDialog(false)}>Close</Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
}

export default HelpPage;
