---
description: Start and Manage Civio Development Environment
---

This workflow helps you start the development servers and perform common maintenance tasks.

### 1. Start Development Servers
// turbo
Run the following command to start both the Laravel backend and Vite frontend:
```powershell
make start
```

### 2. Update Environment
If you update the `.env` file, you may need to clear the config cache:
```powershell
php artisan config:clear
```

### 3. Database Management
To run new migrations:
```powershell
make migrate
```
To reset the database with seed data:
```powershell
make fresh
```

### 4. Internationalization
When adding new text, update `resources/js/i18n.js`. Remember to add keys to both `en` and `ar`.
