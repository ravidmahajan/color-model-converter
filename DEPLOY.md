# Deploying to Netlify

This guide will help you deploy the Color Model Converter to Netlify.

## Method 1: Drag and Drop (Easiest)

1. **Prepare your files**: Make sure all these files are in your project folder:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `color-conversions.js`
   - `netlify.toml` (optional but recommended)

2. **Go to Netlify**:
   - Visit [https://app.netlify.com](https://app.netlify.com)
   - Sign up or log in

3. **Deploy**:
   - On the Netlify dashboard, find the "Sites" section
   - Drag and drop your entire project folder onto the deployment area
   - Wait for the deployment to complete (usually takes 10-30 seconds)

4. **Your site is live!**:
   - Netlify will provide you with a random URL like `https://random-name-123.netlify.app`
   - You can customize the site name in Site settings → Change site name

## Method 2: Git Integration (Recommended for updates)

1. **Create a Git repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Push to GitHub/GitLab/Bitbucket**:
   - Create a new repository on GitHub (or GitLab/Bitbucket)
   - Push your code:
   ```bash
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

3. **Connect to Netlify**:
   - Go to [https://app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose your Git provider (GitHub, GitLab, or Bitbucket)
   - Authorize Netlify to access your repositories
   - Select your repository

4. **Configure build settings**:
   - Build command: (leave empty - no build needed)
   - Publish directory: `.` (current directory)
   - Click "Deploy site"

5. **Automatic deployments**:
   - Every time you push to your repository, Netlify will automatically redeploy your site

## Method 3: Netlify CLI

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**:
   ```bash
   netlify login
   ```

3. **Deploy**:
   ```bash
   netlify deploy
   ```
   - For production: `netlify deploy --prod`

## Custom Domain (Optional)

1. Go to your site's dashboard on Netlify
2. Navigate to "Domain settings"
3. Click "Add custom domain"
4. Follow the instructions to configure your domain

## Important Notes

- ✅ All processing happens in the browser (client-side)
- ✅ No server-side code needed
- ✅ No API keys or environment variables required
- ✅ Works perfectly on Netlify's free tier

## Troubleshooting

- **404 errors**: Make sure `netlify.toml` is in your project root
- **Files not loading**: Check that all file paths are relative (they should be)
- **CORS issues**: Not applicable - all code runs client-side

Your Color Model Converter is now live! 🎉

