# FIX MIGRATION SYSTEM

## Step 1: Install Umzug (Migration Runner)
```bash
cd hmsbackend
npm install umzug
```

## Step 2: Run Migrations
```bash
npm run migrate
```

## What This Does:
- Runs all JavaScript migration files in `src/migrations/`
- Creates/updates all tables including `grn_details` with `grn_id` column
- Tracks which migrations have been run

## If You Get Errors:
Check that your `.env` file has correct database credentials:
```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=hospital_db
```

## Alternative: Manual SQL Fix
If migrations still don't work, run this SQL directly:

```sql
ALTER TABLE grn_details 
ADD COLUMN grn_id INT NOT NULL 
AFTER grn_detail_id;
```
