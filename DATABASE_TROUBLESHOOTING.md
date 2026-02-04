# Database Connection Troubleshooting

## Issue: "Can't reach database server"

If you're seeing database connection errors, here are the most common causes and solutions:

### 1. Neon Database is Paused (Most Common)

**Free tier Neon databases pause after inactivity.**

**Solution:**
1. Go to your [Neon Dashboard](https://console.neon.tech)
2. Find your database project
3. Click on it to "wake it up"
4. Wait a few seconds for it to become active
5. Try accessing the admin panel again

### 2. Check Your Connection String

Verify your `.env` file has the correct `DATABASE_URL`:

```env
DATABASE_URL="postgresql://user:password@host:5432/database?sslmode=require"
```

**For Neon:**
- Make sure you're using the **pooler** connection string (ends with `-pooler`)
- Include `?sslmode=require` at the end
- The connection string should look like:
  ```
  postgresql://user:password@ep-xxx-xxx-pooler.region.aws.neon.tech/dbname?sslmode=require
  ```

### 3. Test Database Connection

You can test your connection using Prisma Studio:

```bash
pnpm db:studio
```

If Prisma Studio can't connect, the issue is with your database connection string or database status.

### 4. Regenerate Connection String

If your connection string is old or incorrect:

1. Go to Neon Dashboard
2. Select your database
3. Go to "Connection Details"
4. Copy the **newest** connection string
5. Update your `.env` file
6. Restart your dev server

### 5. Check Database Status

In Neon Dashboard, check:
- Database is **Active** (not paused)
- No errors or warnings
- Connection pooling is enabled (recommended)

### 6. Alternative: Use Local PostgreSQL

If Neon continues to have issues, you can use a local PostgreSQL database:

1. Install PostgreSQL locally
2. Create a database: `CREATE DATABASE viraasat;`
3. Update `.env`:
   ```env
   DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/viraasat?schema=public"
   ```
4. Run: `pnpm db:push` and `pnpm db:seed`

## Quick Fix Checklist

- [ ] Database is active in Neon dashboard (not paused)
- [ ] Connection string in `.env` is correct and up-to-date
- [ ] Connection string includes `?sslmode=require` for Neon
- [ ] Using pooler connection string (for Neon)
- [ ] Restarted dev server after changing `.env`
- [ ] Ran `pnpm db:push` after setting up database

## Still Having Issues?

1. Check the terminal/console for specific error messages
2. Verify your `.env` file is in the project root
3. Make sure no other application is using the database connection
4. Try creating a new Neon database and updating the connection string
