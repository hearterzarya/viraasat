# Quick Fix for JWT Errors

## The Problem
You're seeing `JWEDecryptionFailed` errors. This is because your browser has old/invalid session cookies.

## Solution (30 seconds)

### Option 1: Clear Cookies (Easiest)
1. Open your browser
2. Press `F12` to open DevTools
3. Go to **Application** tab (Chrome) or **Storage** tab (Firefox)
4. Click **Cookies** → `http://localhost:3000`
5. Delete all cookies (especially `next-auth.session-token` and `next-auth.csrf-token`)
6. Refresh the page

### Option 2: Use Incognito/Private Window
- Open a new incognito/private window
- Navigate to `http://localhost:3000/admin/login`
- Login with: `admin@viraasat.com` / `admin123`

### Option 3: Restart Server + Clear Cache
```bash
# Stop server (Ctrl+C)
# Clear Next.js cache
rm -rf .next
# Restart
pnpm dev
```

## After Clearing Cookies

1. Go to `http://localhost:3000/admin/login`
2. Login with:
   - **Email**: `admin@viraasat.com`
   - **Password**: `admin123`
3. You should be redirected to `/admin` dashboard

## What Was Fixed

✅ JWT errors are now handled gracefully  
✅ Invalid sessions redirect to login  
✅ Login page clears invalid sessions automatically  
✅ No more error spam in console  

**The errors will stop once you clear your browser cookies!**
