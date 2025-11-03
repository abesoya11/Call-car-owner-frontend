# AWS Amplify Deployment Guide

## Quick Start with Amplify Console (Recommended)

### Prerequisites
- AWS Account
- Git repository (GitHub, GitLab, or Bitbucket)
- Your React app pushed to the repository

### Step-by-Step Deployment

#### 1. Prepare Your Repository
Ensure your `package.json` has the build script:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

#### 2. Access AWS Amplify Console
- Go to: https://console.aws.amazon.com/amplify
- Click "New app" → "Host web app"

#### 3. Connect Repository
- Select your Git provider (GitHub/GitLab/Bitbucket)
- Click "Continue"
- Authorize AWS Amplify to access your repositories
- Select your repository
- Select the branch to deploy (e.g., `main` or `master`)

#### 4. Configure Build Settings
Amplify auto-detects Vite. Verify the configuration:

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: dist
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

#### 5. Add Environment Variables
- Go to: App settings → Environment variables
- Click "Manage variables"
- Add:
  - Key: `VITE_API_BASE_URL`
  - Value: `https://your-backend-api.example.com/api`

#### 6. Deploy
- Review settings
- Click "Save and deploy"
- Wait for build to complete (usually 2-5 minutes)

#### 7. Access Your App
Your app will be available at:
```
https://[branch-name].[app-id].amplifyapp.com
```

---

## Using Amplify CLI (Advanced)

### Installation

```bash
# Install Amplify CLI globally
npm install -g @aws-amplify/cli

# Configure Amplify with your AWS credentials
amplify configure
```

### Initialize Amplify in Your Project

```bash
# Navigate to your project directory
cd /path/to/your/react-app

# Initialize Amplify
amplify init
```

You'll be asked:
- Enter a name for the project: `your-app-name`
- Enter a name for the environment: `dev` (or `prod`)
- Choose your default editor: VS Code
- Choose the type of app: `javascript`
- Framework: `react`
- Source directory path: `src`
- Distribution directory path: `dist`
- Build command: `npm run build`
- Start command: `npm run dev`

### Add Hosting

```bash
# Add hosting capability
amplify add hosting

# Select: Hosting with Amplify Console (Managed hosting with custom domains, SSL)
# Choose: Manual deployment
```

### Deploy

```bash
# Build and publish your app
amplify publish
```

This will:
1. Build your app (`npm run build`)
2. Upload to Amplify
3. Provide you with a URL

---

## Custom Domain Setup

### 1. In Amplify Console
- Go to: App settings → Domain management
- Click "Add domain"

### 2. Choose Domain Provider
- **Domain purchased through Route 53**: Automatic setup
- **External domain**: Follow DNS instructions

### 3. Configure DNS
Add the CNAME records provided by Amplify to your domain provider:
```
Type: CNAME
Name: www (or your subdomain)
Value: [provided by Amplify]
```

### 4. SSL Certificate
- Amplify automatically provisions and manages SSL certificates
- Usually takes 5-15 minutes to verify

---

## Branch Deployments (Multiple Environments)

### Setup Multiple Branches

1. In Amplify Console, go to your app
2. Click "Connect branch"
3. Select branch (e.g., `develop`, `staging`)
4. Each branch gets its own URL:
   - `main`: `https://main.[app-id].amplifyapp.com`
   - `develop`: `https://develop.[app-id].amplifyapp.com`

### Different Environment Variables per Branch

1. App settings → Environment variables
2. Click "Manage variables"
3. Set different values per branch:
   - Branch: `main` → `VITE_API_BASE_URL`: `https://api.prod.com`
   - Branch: `develop` → `VITE_API_BASE_URL`: `https://api.dev.com`

---

## Environment Variables

### Setting Variables in Amplify Console

```
Key: VITE_API_BASE_URL
Value: https://your-api.example.com/api
```

**Important**: All variables must be prefixed with `VITE_` to be accessible in your Vite app.

### Accessing in Your Code

```javascript
const apiUrl = import.meta.env.VITE_API_BASE_URL;
```

---

## Continuous Deployment

### Automatic Deploys

Once connected to Git:
1. Push code to your repository
2. Amplify automatically detects the push
3. Builds and deploys your app
4. Updates the live site

### Build Notifications

Setup notifications:
1. App settings → Notifications
2. Choose: Email, SMS, or Slack
3. Get notified on build success/failure

---

## Monitoring & Logs

### Access Logs

1. In Amplify Console
2. Select your app
3. Click on a deployment
4. View:
   - Provision logs
   - Build logs
   - Deploy logs

### Troubleshooting Build Failures

Common issues:
- **Missing dependencies**: Check `package.json`
- **Build command fails**: Verify in `amplify.yml`
- **Environment variables**: Ensure they're set correctly

---

## Cost

### Pricing (as of 2025)

**Build & Deploy:**
- $0.01 per build minute
- First 1,000 build minutes/month free

**Hosting:**
- $0.15 per GB stored
- $0.15 per GB served
- First 15 GB served/month free

**For a typical small app:**
- Estimated: $0-5/month
- Free tier usually covers small projects

---

## Rollback to Previous Version

### In Amplify Console

1. Go to your app
2. Click "Deployments"
3. Find the previous successful deployment
4. Click "Redeploy this version"
5. Confirm

Instant rollback! No code changes needed.

---

## Security Best Practices

### 1. Use Environment Variables
Never hardcode API URLs or keys in your code.

### 2. Enable Branch Protection
- Require PR reviews before merging to main
- Amplify will build preview deployments for PRs

### 3. Access Control
- Restrict access to your app during development:
  - App settings → Access control
  - Enable password protection
  - Set username/password

### 4. HTTPS Only
- Amplify enforces HTTPS by default
- Automatic SSL certificate management

---

## Preview Deployments (Pull Requests)

### Enable PR Previews

1. App settings → Previews
2. Enable previews
3. When someone creates a PR:
   - Amplify builds a preview deployment
   - Adds a comment to PR with preview URL
   - Test changes before merging

---

## Performance Optimization

### 1. Compression
Amplify automatically enables Gzip/Brotli compression

### 2. CDN
Built-in CloudFront CDN for global distribution

### 3. Caching
Configure in `amplify.yml`:
```yaml
customHeaders:
  - pattern: '**/*.js'
    headers:
      - key: 'Cache-Control'
        value: 'public, max-age=31536000, immutable'
  - pattern: '**/*.css'
    headers:
      - key: 'Cache-Control'
        value: 'public, max-age=31536000, immutable'
```

---

## Troubleshooting

### Build Fails

**Error: "npm: command not found"**
- Solution: Ensure Node.js is specified in build settings

**Error: "Module not found"**
- Solution: Check all dependencies are in `package.json`
- Use `npm ci` instead of `npm install` for consistency

### Route 404 Errors

**Problem**: Direct navigation to routes fails (404 error)

**Solution**: Amplify handles this automatically for React Router, but verify:
1. App settings → Rewrites and redirects
2. Should have a rule:
   - Source: `</^[^.]+$|\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|woff2|ttf|map|json)$)([^.]+$)/>`
   - Target: `/index.html`
   - Type: `200 (Rewrite)`

### Environment Variables Not Working

- Ensure prefixed with `VITE_`
- Redeploy after changing variables
- Check build logs to see if variables are loaded

---

## Comparison: Amplify vs Other AWS Services

| Feature | Amplify | S3+CloudFront | EC2 |
|---------|---------|---------------|-----|
| **Setup Complexity** | ⭐ Easy | ⭐⭐ Moderate | ⭐⭐⭐ Complex |
| **CI/CD Built-in** | ✅ Yes | ❌ No | ❌ No |
| **Auto Scaling** | ✅ Yes | ✅ Yes | Manual |
| **SSL Certificate** | ✅ Auto | Manual | Manual |
| **Cost** | $ | $$ | $$$ |
| **Best For** | Frontend apps | Static sites | Full control |

---

## Next Steps After Deployment

1. **Setup Custom Domain**
2. **Enable Branch Previews**
3. **Configure Monitoring**
4. **Setup Backend API** (Lambda, EC2, or other)
5. **Connect to Backend** using environment variables

---

## Useful Commands

```bash
# Install Amplify CLI
npm install -g @aws-amplify/cli

# Initialize project
amplify init

# Add hosting
amplify add hosting

# Build and deploy
amplify publish

# Check status
amplify status

# View app in browser
amplify console

# Remove hosting
amplify remove hosting

# Delete all Amplify resources
amplify delete
```

---

## Resources

- **AWS Amplify Docs**: https://docs.amplify.aws/
- **Amplify Console**: https://console.aws.amazon.com/amplify
- **Pricing**: https://aws.amazon.com/amplify/pricing/
- **Community**: https://github.com/aws-amplify/amplify-js

---

## Summary

AWS Amplify is the **recommended choice** for deploying your React app because:
- ✅ Easiest setup
- ✅ Built-in CI/CD
- ✅ Automatic SSL
- ✅ Environment variable management
- ✅ Branch deployments
- ✅ Cost-effective for small to medium apps
- ✅ Scales automatically

Simply push to GitHub and let Amplify handle the rest!
