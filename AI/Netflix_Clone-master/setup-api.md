# 🔑 TMDB API Setup Guide

## Quick Setup (5 minutes)

### Step 1: Get Your Free API Key
1. **Visit**: https://www.themoviedb.org/settings/api
2. **Sign up/Login** (completely free)
3. **Click "Request an API key"**
4. **Choose "Developer"** option
5. **Fill out the form** (you can use your project details)
6. **Copy your API key** (it looks like: `1f54bd990f1cdfb2adb4d3d0067e2c2f`)

### Step 2: Update Your Environment
1. **Open** `.env` file in your project root
2. **Replace** the API key value:
   ```env
   REACT_APP_TMDB_API_KEY=your_actual_api_key_here
   ```
3. **Save** the file
4. **Restart** your development server:
   ```bash
   npm start
   ```

### Step 3: Verify It's Working
- Open your browser console (F12)
- You should see no more API key errors
- The app should load movies and TV shows

## 🆓 Free Tier Limits
- **1,000 requests per day**
- **More than enough** for development and testing
- **No credit card required**

## 🚨 Troubleshooting

### "Invalid API key" Error
- Make sure you copied the full API key
- Check there are no extra spaces in the .env file
- Restart the development server after updating .env

### "Rate limit exceeded" Error
- You've hit the daily limit (1,000 requests)
- Wait 24 hours or upgrade to a paid plan

### Still Not Working?
- Check the browser console for detailed error messages
- Verify your API key at: https://www.themoviedb.org/settings/api
- Make sure the .env file is in the project root directory

## �� What You'll Get
- **High-quality movie/TV data**
- **Poster and backdrop images**
- **Ratings, genres, descriptions**
- **Cast and crew information**
- **Trailer links** (when available)
