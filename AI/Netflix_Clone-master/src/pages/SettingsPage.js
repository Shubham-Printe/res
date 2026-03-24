import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
  Grid,
  Switch,
  FormControlLabel,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
  Alert,
  Slider,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Tabs,
  Tab,
  Card,
  CardContent,
  Chip,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Save as SaveIcon,
  Security as SecurityIcon,
  Notifications as NotificationsIcon,
  Language as LanguageIcon,
  Security as PrivacyIcon,
  Download as DownloadIcon,
} from '@mui/icons-material';
import Header from '../ui/Header';
import { useAuth } from '../contexts/AuthContext';

function SettingsPage() {
  const { user, updateUserProfile } = useAuth();
  const navigate = useNavigate();
  const [currentTab, setCurrentTab] = useState(0);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [changePasswordDialog, setChangePasswordDialog] = useState(false);
  
  const [settings, setSettings] = useState({
    // Playback Settings
    autoplay: user?.profile?.preferences?.autoplay ?? true,
    autoplayPreviews: user?.profile?.preferences?.autoplayPreviews ?? true,
    skipIntros: user?.profile?.preferences?.skipIntros ?? true,
    skipCredits: user?.profile?.preferences?.skipCredits ?? false,
    dataUsage: user?.profile?.preferences?.dataUsage ?? 'auto',
    videoQuality: user?.profile?.preferences?.videoQuality ?? 'auto',
    audioQuality: user?.profile?.preferences?.audioQuality ?? 'high',
    
    // Notifications
    emailNotifications: user?.profile?.preferences?.emailNotifications ?? true,
    pushNotifications: user?.profile?.preferences?.pushNotifications ?? true,
    newReleasesEmail: user?.profile?.preferences?.newReleasesEmail ?? true,
    recommendationsEmail: user?.profile?.preferences?.recommendationsEmail ?? false,
    marketingEmail: user?.profile?.preferences?.marketingEmail ?? false,
    
    // Privacy
    watchHistory: user?.profile?.preferences?.watchHistory ?? true,
    shareWatching: user?.profile?.preferences?.shareWatching ?? false,
    adultContent: user?.profile?.preferences?.adultContent ?? false,
    
    // Language & Accessibility
    language: user?.profile?.preferences?.language ?? 'English',
    subtitlesLanguage: user?.profile?.preferences?.subtitlesLanguage ?? 'English',
    audioLanguage: user?.profile?.preferences?.audioLanguage ?? 'English',
    subtitlesSize: user?.profile?.preferences?.subtitlesSize ?? 100,
    
    // Downloads
    downloadQuality: user?.profile?.preferences?.downloadQuality ?? 'standard',
    downloadOnlyWifi: user?.profile?.preferences?.downloadOnlyWifi ?? true,
    smartDownloads: user?.profile?.preferences?.smartDownloads ?? true,
  });

  const handleSettingChange = (setting, value) => {
    setSettings(prev => ({ ...prev, [setting]: value }));
  };

  const handleSaveSettings = () => {
    updateUserProfile({
      ...user.profile,
      preferences: {
        ...user.profile.preferences,
        ...settings,
      }
    });
    
    setShowSuccessAlert(true);
    setTimeout(() => setShowSuccessAlert(false), 3000);
  };

  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
  };

  const TabPanel = ({ children, value, index }) => (
    <div hidden={value !== index} style={{ width: '100%' }}>
      {value === index && (
        <Box sx={{ p: 3, width: '100%', overflow: 'hidden' }}>
          {children}
        </Box>
      )}
    </div>
  );

  return (
    <Box sx={{ backgroundColor: 'background.default', minHeight: '100vh' }}>
      <Header />
      
      <Container maxWidth="lg" sx={{ pt: 12, pb: 4 }}>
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
            Account Settings
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your account preferences and privacy settings
          </Typography>
        </Box>

        {showSuccessAlert && (
          <Alert severity="success" sx={{ mb: 3 }}>
            Settings saved successfully!
          </Alert>
        )}

        <Paper elevation={2} sx={{ overflow: 'hidden', width: '100%' }}>
          {/* Tabs */}
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs
              value={currentTab}
              onChange={handleTabChange}
              variant="scrollable"
              scrollButtons="auto"
              sx={{ minHeight: 48 }}
            >
              <Tab icon={<NotificationsIcon />} label="Playback" />
              <Tab icon={<NotificationsIcon />} label="Notifications" />
              <Tab icon={<PrivacyIcon />} label="Privacy" />
              <Tab icon={<LanguageIcon />} label="Language" />
              <Tab icon={<DownloadIcon />} label="Downloads" />
              <Tab icon={<SecurityIcon />} label="Security" />
            </Tabs>
          </Box>

          {/* Playback Settings */}
          <TabPanel value={currentTab} index={0}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Playback Preferences
            </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.autoplay}
                        onChange={(e) => handleSettingChange('autoplay', e.target.checked)}
                      />
                    }
                    label="Autoplay next episode"
                  />
                  <Typography variant="body2" color="text.secondary">
                    Automatically play the next episode in a series
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.autoplayPreviews}
                        onChange={(e) => handleSettingChange('autoplayPreviews', e.target.checked)}
                      />
                    }
                    label="Autoplay previews"
                  />
                  <Typography variant="body2" color="text.secondary">
                    Automatically play previews while browsing
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.skipIntros}
                        onChange={(e) => handleSettingChange('skipIntros', e.target.checked)}
                      />
                    }
                    label="Skip intros"
                  />
                  <Typography variant="body2" color="text.secondary">
                    Automatically skip episode intros when available
                  </Typography>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Video Quality</InputLabel>
                    <Select
                      value={settings.videoQuality}
                      onChange={(e) => handleSettingChange('videoQuality', e.target.value)}
                      label="Video Quality"
                    >
                      <MenuItem value="auto">Auto</MenuItem>
                      <MenuItem value="low">Low</MenuItem>
                      <MenuItem value="medium">Medium</MenuItem>
                      <MenuItem value="high">High</MenuItem>
                      <MenuItem value="ultra">Ultra HD</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Data Usage</InputLabel>
                    <Select
                      value={settings.dataUsage}
                      onChange={(e) => handleSettingChange('dataUsage', e.target.value)}
                      label="Data Usage"
                    >
                      <MenuItem value="auto">Auto</MenuItem>
                      <MenuItem value="low">Save Data</MenuItem>
                      <MenuItem value="medium">Balanced</MenuItem>
                      <MenuItem value="high">High Quality</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
          </TabPanel>

          {/* Notifications */}
          <TabPanel value={currentTab} index={1}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Notification Preferences
            </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                    General Notifications
                  </Typography>
                  
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.emailNotifications}
                        onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                      />
                    }
                    label="Email notifications"
                    sx={{ display: 'block', mb: 1 }}
                  />
                  
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.pushNotifications}
                        onChange={(e) => handleSettingChange('pushNotifications', e.target.checked)}
                      />
                    }
                    label="Push notifications"
                    sx={{ display: 'block' }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Divider sx={{ my: 2 }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                    Email Preferences
                  </Typography>
                  
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.newReleasesEmail}
                        onChange={(e) => handleSettingChange('newReleasesEmail', e.target.checked)}
                        disabled={!settings.emailNotifications}
                      />
                    }
                    label="New releases and recommendations"
                    sx={{ display: 'block', mb: 1 }}
                  />
                  
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.marketingEmail}
                        onChange={(e) => handleSettingChange('marketingEmail', e.target.checked)}
                        disabled={!settings.emailNotifications}
                      />
                    }
                    label="Special offers and promotions"
                    sx={{ display: 'block' }}
                  />
                </Grid>
              </Grid>
          </TabPanel>

          {/* Privacy Settings */}
          <TabPanel value={currentTab} index={2}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Privacy & Safety
            </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.watchHistory}
                        onChange={(e) => handleSettingChange('watchHistory', e.target.checked)}
                      />
                    }
                    label="Save viewing history"
                  />
                  <Typography variant="body2" color="text.secondary">
                    Allow Netflix to save your viewing history for recommendations
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.shareWatching}
                        onChange={(e) => handleSettingChange('shareWatching', e.target.checked)}
                      />
                    }
                    label="Share what I'm watching"
                  />
                  <Typography variant="body2" color="text.secondary">
                    Let others see what you're currently watching
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.adultContent}
                        onChange={(e) => handleSettingChange('adultContent', e.target.checked)}
                      />
                    }
                    label="Show adult content"
                  />
                  <Typography variant="body2" color="text.secondary">
                    Include mature content in search results and recommendations
                  </Typography>
                </Grid>
              </Grid>
          </TabPanel>

          {/* Language Settings */}
          <TabPanel value={currentTab} index={3}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Language & Accessibility
            </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Display Language</InputLabel>
                    <Select
                      value={settings.language}
                      onChange={(e) => handleSettingChange('language', e.target.value)}
                      label="Display Language"
                    >
                      <MenuItem value="English">English</MenuItem>
                      <MenuItem value="Spanish">Español</MenuItem>
                      <MenuItem value="French">Français</MenuItem>
                      <MenuItem value="German">Deutsch</MenuItem>
                      <MenuItem value="Italian">Italiano</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Audio Language</InputLabel>
                    <Select
                      value={settings.audioLanguage}
                      onChange={(e) => handleSettingChange('audioLanguage', e.target.value)}
                      label="Audio Language"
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
                    <InputLabel>Subtitles Language</InputLabel>
                    <Select
                      value={settings.subtitlesLanguage}
                      onChange={(e) => handleSettingChange('subtitlesLanguage', e.target.value)}
                      label="Subtitles Language"
                    >
                      <MenuItem value="Off">Off</MenuItem>
                      <MenuItem value="English">English</MenuItem>
                      <MenuItem value="Spanish">Spanish</MenuItem>
                      <MenuItem value="French">French</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Typography gutterBottom>
                    Subtitle Size: {settings.subtitlesSize}%
                  </Typography>
                  <Slider
                    value={settings.subtitlesSize}
                    onChange={(e, value) => handleSettingChange('subtitlesSize', value)}
                    min={75}
                    max={200}
                    step={25}
                    marks={[
                      { value: 75, label: '75%' },
                      { value: 100, label: '100%' },
                      { value: 125, label: '125%' },
                      { value: 150, label: '150%' },
                      { value: 200, label: '200%' },
                    ]}
                  />
                </Grid>
              </Grid>
          </TabPanel>

          {/* Downloads */}
          <TabPanel value={currentTab} index={4}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Download Settings
            </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Download Quality</InputLabel>
                    <Select
                      value={settings.downloadQuality}
                      onChange={(e) => handleSettingChange('downloadQuality', e.target.value)}
                      label="Download Quality"
                    >
                      <MenuItem value="standard">Standard</MenuItem>
                      <MenuItem value="high">High</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.downloadOnlyWifi}
                        onChange={(e) => handleSettingChange('downloadOnlyWifi', e.target.checked)}
                      />
                    }
                    label="Wi-Fi only downloads"
                  />
                  <Typography variant="body2" color="text.secondary">
                    Only download content when connected to Wi-Fi
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.smartDownloads}
                        onChange={(e) => handleSettingChange('smartDownloads', e.target.checked)}
                      />
                    }
                    label="Smart Downloads"
                  />
                  <Typography variant="body2" color="text.secondary">
                    Automatically download the next episode and delete watched episodes
                  </Typography>
                </Grid>
              </Grid>
          </TabPanel>

          {/* Security */}
          <TabPanel value={currentTab} index={5}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Security Settings
            </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Card variant="outlined">
                    <CardContent>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                        Password
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Last changed: 3 months ago
                      </Typography>
                      <Button
                        variant="outlined"
                        onClick={() => setChangePasswordDialog(true)}
                      >
                        Change Password
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>

                <Grid item xs={12}>
                  <Card variant="outlined">
                    <CardContent>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                        Active Devices
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Manage devices that have access to your account
                      </Typography>
                      <List dense>
                        <ListItem>
                          <ListItemText
                            primary="Chrome on MacBook Pro"
                            secondary="Current device • Active now"
                          />
                          <ListItemSecondaryAction>
                            <Chip label="Current" color="primary" size="small" />
                          </ListItemSecondaryAction>
                        </ListItem>
                        <ListItem>
                          <ListItemText
                            primary="Netflix iOS App"
                            secondary="iPhone 15 • Last active 2 hours ago"
                          />
                          <ListItemSecondaryAction>
                            <Button size="small" color="error">
                              Sign Out
                            </Button>
                          </ListItemSecondaryAction>
                        </ListItem>
                      </List>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
          </TabPanel>

          {/* Save Button */}
          <Box sx={{ p: 3, borderTop: 1, borderColor: 'divider' }}>
            <Button
              variant="contained"
              size="large"
              startIcon={<SaveIcon />}
              onClick={handleSaveSettings}
            >
              Save Settings
            </Button>
          </Box>
        </Paper>

        {/* Change Password Dialog */}
        <Dialog
          open={changePasswordDialog}
          onClose={() => setChangePasswordDialog(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>Change Password</DialogTitle>
          <DialogContent>
            <TextField
              fullWidth
              type="password"
              label="Current Password"
              margin="normal"
            />
            <TextField
              fullWidth
              type="password"
              label="New Password"
              margin="normal"
            />
            <TextField
              fullWidth
              type="password"
              label="Confirm New Password"
              margin="normal"
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setChangePasswordDialog(false)}>
              Cancel
            </Button>
            <Button variant="contained">
              Update Password
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
}

export default SettingsPage;
