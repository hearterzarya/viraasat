# Fixing JWT Session Errors

## The Issue

You're seeing `JWEDecryptionFailed` errors in the console. This happens when:
- Browser has old/invalid session cookies
- `NEXTAUTH_SECRET` changed
- Session cookies are corrupted

## Solution

### Quick Fix (Recommended)

1. **Clear your browser cookies** for `localhost:3000`:
   - Open browser DevTools (F12)
   - Go to Application/Storage tab
   - Clear all cookies for localhost:3000
   - Refresh the page

2. **Or use Incognito/Private window** to test

### Permanent Fix

The code has been updated to:
- Handle JWT errors gracefully
- Suppress JWT decryption error logs
- Clear invalid sessions automatically on login page

### If Errors Persist

1. **Check your `.env` file**:
   ```env
   NEXTAUTH_SECRET="8r75hLPwDE2IfmG9sUpv41ueM3kZTCaB"
   ```
   Make sure this matches what's in your `.env` file.

2. **Restart the dev server**:
   ```bash
   # Stop the server (Ctrl+C)
   # Then restart
   pnpm dev
   ```

3. **Clear Next.js cache**:
   ```bash
   rm -rf .next
   pnpm dev
   ```

## What Was Fixed

✅ JWT decryption errors are now handled gracefully
✅ Invalid sessions redirect to login without errors
✅ Error logging suppressed for expected JWT errors
✅ Login page clears invalid sessions on load

The website should now work without console errors!
