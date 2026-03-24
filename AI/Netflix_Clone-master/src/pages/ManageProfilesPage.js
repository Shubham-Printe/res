import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Avatar,
  Grid,
  Card,
  CardContent,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Stack,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Person as PersonIcon,
  Face as ChildIcon,
  Lock as LockIcon,
  Visibility as VisibilityIcon,
} from '@mui/icons-material';
import Header from '../ui/Header';
import { useAuth } from '../contexts/AuthContext';
import { getUserAvatar } from '../utils/userUtils';

function ManageProfilesPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profiles, setProfiles] = useState([
    {
      id: 1,
      name: user?.name || 'Main Profile',
      avatar: getUserAvatar(user),
      type: 'adult',
      isMain: true,
      restrictions: 'none',
      language: 'English',
      autoplay: true,
    },
    {
      id: 2,
      name: 'Kids Profile',
      avatar: 'KP',
      type: 'kids',
      isMain: false,
      restrictions: 'kids',
      language: 'English',
      autoplay: false,
    },
    {
      id: 3,
      name: 'Guest',
      avatar: 'GU',
      type: 'adult',
      isMain: false,
      restrictions: 'teen',
      language: 'English',
      autoplay: true,
    },
  ]);
  
  const [openDialog, setOpenDialog] = useState(false);
  const [editingProfile, setEditingProfile] = useState(null);
  const [newProfile, setNewProfile] = useState({
    name: '',
    avatar: '',
    type: 'adult',
    restrictions: 'none',
    language: 'English',
    autoplay: true,
  });

  const handleCreateProfile = () => {
    setEditingProfile(null);
    setNewProfile({
      name: '',
      avatar: '',
      type: 'adult',
      restrictions: 'none',
      language: 'English',
      autoplay: true,
    });
    setOpenDialog(true);
  };

  const handleEditProfile = (profile) => {
    setEditingProfile(profile);
    setNewProfile({ ...profile });
    setOpenDialog(true);
  };

  const handleSaveProfile = () => {
    if (editingProfile) {
      // Update existing profile
      setProfiles(profiles.map(p => 
        p.id === editingProfile.id ? { ...newProfile, id: editingProfile.id } : p
      ));
    } else {
      // Create new profile
      const avatar = newProfile.name.split(' ').map(n => n[0]).join('').toUpperCase();
      setProfiles([...profiles, {
        ...newProfile,
        id: Date.now(),
        avatar: avatar,
        isMain: false,
      }]);
    }
    setOpenDialog(false);
  };

  const handleDeleteProfile = (profileId) => {
    setProfiles(profiles.filter(p => p.id !== profileId));
  };

  const getTypeIcon = (type) => {
    return type === 'kids' ? <ChildIcon /> : <PersonIcon />;
  };

  const getRestrictionChip = (restriction) => {
    const colors = {
      none: 'success',
      teen: 'warning',
      kids: 'info',
    };
    
    const labels = {
      none: 'All Content',
      teen: 'Teen & Below',
      kids: 'Kids Only',
    };

    return (
      <Chip
        size="small"
        label={labels[restriction]}
        color={colors[restriction]}
        icon={restriction !== 'none' ? <LockIcon /> : <VisibilityIcon />}
      />
    );
  };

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
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold' }}>
              Manage Profiles
            </Typography>
            
            <Button
              startIcon={<AddIcon />}
              onClick={handleCreateProfile}
              variant="contained"
              size="large"
            >
              Add Profile
            </Button>
          </Box>
          
          <Typography variant="body1" color="text.secondary">
            Create profiles for different family members with customized content and restrictions
          </Typography>
        </Box>

        {/* Profiles Grid */}
        <Grid container spacing={3}>
          {profiles.map((profile) => (
            <Grid item xs={12} sm={6} md={4} key={profile.id}>
              <Card
                elevation={2}
                sx={{
                  height: '100%',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4,
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  {/* Profile Header */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Avatar
                      sx={{
                        width: 64,
                        height: 64,
                        fontSize: '1.5rem',
                        backgroundColor: profile.type === 'kids' ? 'secondary.main' : 'primary.main',
                        fontWeight: 'bold',
                      }}
                    >
                      {profile.avatar}
                    </Avatar>
                    
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      {!profile.isMain && (
                        <IconButton
                          size="small"
                          onClick={() => handleDeleteProfile(profile.id)}
                          sx={{ color: 'error.main' }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      )}
                      <IconButton
                        size="small"
                        onClick={() => handleEditProfile(profile)}
                      >
                        <EditIcon />
                      </IconButton>
                    </Box>
                  </Box>

                  {/* Profile Info */}
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    {profile.name}
                    {profile.isMain && (
                      <Chip
                        label="Main"
                        size="small"
                        color="primary"
                        sx={{ ml: 1 }}
                      />
                    )}
                  </Typography>

                  <Stack spacing={1} sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      {getTypeIcon(profile.type)}
                      <Typography variant="body2" color="text.secondary">
                        {profile.type === 'kids' ? 'Kids Profile' : 'Adult Profile'}
                      </Typography>
                    </Box>
                    
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      {getRestrictionChip(profile.restrictions)}
                    </Box>
                  </Stack>

                  {/* Profile Settings Summary */}
                  <Box sx={{ pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                    <Grid container spacing={1} sx={{ fontSize: '0.875rem' }}>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Language
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {profile.language}
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Autoplay
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {profile.autoplay ? 'On' : 'Off'}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Profile Dialog */}
        <Dialog
          open={openDialog}
          onClose={() => setOpenDialog(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              backgroundColor: 'background.paper',
            }
          }}
        >
          <DialogTitle>
            {editingProfile ? 'Edit Profile' : 'Create New Profile'}
          </DialogTitle>
          
          <DialogContent>
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Profile Name"
                  value={newProfile.name}
                  onChange={(e) => setNewProfile({ ...newProfile, name: e.target.value })}
                  variant="outlined"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>Profile Type</InputLabel>
                  <Select
                    value={newProfile.type}
                    onChange={(e) => setNewProfile({ ...newProfile, type: e.target.value })}
                    label="Profile Type"
                  >
                    <MenuItem value="adult">Adult Profile</MenuItem>
                    <MenuItem value="kids">Kids Profile</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>Content Restrictions</InputLabel>
                  <Select
                    value={newProfile.restrictions}
                    onChange={(e) => setNewProfile({ ...newProfile, restrictions: e.target.value })}
                    label="Content Restrictions"
                  >
                    <MenuItem value="none">All Content</MenuItem>
                    <MenuItem value="teen">Teen & Below</MenuItem>
                    <MenuItem value="kids">Kids Only</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>Language</InputLabel>
                  <Select
                    value={newProfile.language}
                    onChange={(e) => setNewProfile({ ...newProfile, language: e.target.value })}
                    label="Language"
                  >
                    <MenuItem value="English">English</MenuItem>
                    <MenuItem value="Spanish">Spanish</MenuItem>
                    <MenuItem value="French">French</MenuItem>
                    <MenuItem value="German">German</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>Autoplay</InputLabel>
                  <Select
                    value={newProfile.autoplay}
                    onChange={(e) => setNewProfile({ ...newProfile, autoplay: e.target.value })}
                    label="Autoplay"
                  >
                    <MenuItem value={true}>On</MenuItem>
                    <MenuItem value={false}>Off</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </DialogContent>
          
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleSaveProfile}
              variant="contained"
              disabled={!newProfile.name.trim()}
            >
              {editingProfile ? 'Update' : 'Create'} Profile
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
}

export default ManageProfilesPage;
