# OpenDeck Backend Deployment Guide

## Critical Configuration Requirements

### 1. Redis Configuration (REQUIRED for Google OAuth)

**Issue**: Google OAuth requires Redis for CSRF state token management. The application will crash on OAuth initialization if Redis is not available.

**Solution**:
```bash
# Install Redis
# macOS
brew install redis
brew services start redis

# Ubuntu/Debian
sudo apt-get install redis-server
sudo systemctl enable redis-server
sudo systemctl start redis-server

# Docker
docker run -d -p 6379:6379 --name redis redis:alpine
```

**Environment Variable**:
```bash
REDIS_URL=redis://localhost:6379/0
```

**Verify Redis Connection**:
```bash
redis-cli ping
# Should return: PONG
```

### 2. Persistent Storage Configuration (REQUIRED for Profile Pictures)

**Issue**: Default configuration used `/tmp/opendeck/uploads/` which is cleared on system reboot, causing users to lose their profile pictures.

**Solution**: Use persistent directories that survive reboots.

**Development Configuration** (`.env`):
```bash
UPLOAD_DIR=./storage/uploads
PROFILE_PICTURES_DIR=./storage/uploads/profile_pictures
```

**Production Configuration**:

The directories will be created automatically by the application. However, for production deployments:

1. **Docker**: Mount persistent volumes
```yaml
# docker-compose.yml
services:
  app:
    volumes:
      - ./storage:/app/storage
      - uploaded-files:/app/storage/uploads
volumes:
  uploaded-files:
```

2. **Kubernetes**: Use PersistentVolumeClaims
```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: opendeck-uploads
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 10Gi
---
apiVersion: apps/v1
kind: Deployment
spec:
  template:
    spec:
      containers:
      - name: opendeck-backend
        volumeMounts:
        - name: uploads
          mountPath: /app/storage/uploads
      volumes:
      - name: uploads
        persistentVolumeClaim:
          claimName: opendeck-uploads
```

3. **AWS/Cloud**: Use EFS or persistent block storage

**Important**: Never use `/tmp` for user-uploaded files in production.

### 3. Google OAuth Account Linking

**Enhancement**: The system now automatically links Google OAuth accounts to existing local accounts when:

1. A user with an existing local account (email + password) signs in with Google
2. The email addresses match
3. Google reports the email as verified (`verified_email=true`)

**Behavior**:

- **Before**: Users would receive an error: "An account with this email already exists. Please sign in with your password."
- **After**: The Google account is automatically linked, allowing users to sign in with either:
  - Email + password (original method)
  - Google OAuth (newly linked)

**Security**:
- Only verified Google email addresses can be linked
- The link is permanent and stored in the database
- Password authentication remains available after linking

**Database Schema**:
```sql
-- Users can have BOTH password_hash AND oauth credentials after linking
users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE,
  password_hash VARCHAR NULL,      -- Local auth (can coexist with OAuth)
  oauth_provider VARCHAR NULL,      -- 'google' after linking
  oauth_id VARCHAR NULL,            -- Google user ID
  CONSTRAINT check_auth_method CHECK (
    (password_hash IS NOT NULL) OR
    (oauth_provider IS NOT NULL AND oauth_id IS NOT NULL)
  )
)
```

## Pre-Deployment Checklist

- [ ] Redis is installed and running
- [ ] `REDIS_URL` is configured in `.env`
- [ ] Persistent storage directories are configured
- [ ] Storage volumes are mounted (Docker/K8s)
- [ ] Google OAuth credentials are configured
- [ ] Database migrations are applied (`alembic upgrade head`)
- [ ] Environment variables are set correctly
- [ ] Health check endpoint returns 200 (`GET /health`)

## Environment Variables Summary

### Required for Google OAuth
```bash
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret
GOOGLE_REDIRECT_URI=https://yourdomain.com/auth/google/callback
REDIS_URL=redis://localhost:6379/0
```

### Required for Profile Pictures
```bash
UPLOAD_DIR=./storage/uploads
PROFILE_PICTURES_DIR=./storage/uploads/profile_pictures
PROFILE_PICTURE_MAX_SIZE_MB=5
BASE_URL=https://yourdomain.com  # For generating profile picture URLs
```

### Database
```bash
DATABASE_URL=postgresql://user:pass@host:5432/opendeck
```

## Health Checks

### Application Health
```bash
curl http://localhost:8000/health
# Should return: {"status": "healthy", "database": "connected"}
```

### Redis Health
```bash
redis-cli ping
# Should return: PONG
```

### Storage Permissions
```bash
# Verify directories exist and are writable
ls -la ./storage/uploads/profile_pictures
# Should show directory with write permissions
```

## Troubleshooting

### OAuth Fails with "Failed to connect to Redis"
**Cause**: Redis is not running or `REDIS_URL` is incorrect.

**Solution**:
```bash
# Check Redis status
redis-cli ping

# Check Redis URL
echo $REDIS_URL

# Restart Redis
brew services restart redis  # macOS
sudo systemctl restart redis-server  # Linux
```

### Profile Pictures Disappear After Restart
**Cause**: Storage is using `/tmp` or ephemeral filesystem.

**Solution**:
1. Update `.env` to use persistent directory:
   ```bash
   PROFILE_PICTURES_DIR=./storage/uploads/profile_pictures
   ```
2. Mount persistent volume in production
3. Restart application

### "Cannot link account: Google email address is not verified"
**Cause**: Google account email is not verified.

**Solution**: User must verify their email in Google account settings before linking.

### Database Constraint Violation on Account Linking
**Cause**: Database migrations not applied or schema mismatch.

**Solution**:
```bash
# Apply latest migrations
alembic upgrade head

# Verify migrations
alembic current
# Should show: 35cfa399d989 (or latest)
```

## Migration Notes

### Upgrading from Previous Versions

If you're upgrading from a version before these fixes:

1. **Update environment variables**:
   ```bash
   # Add to .env
   REDIS_URL=redis://localhost:6379/0
   PROFILE_PICTURES_DIR=./storage/uploads/profile_pictures
   ```

2. **Install Redis**:
   ```bash
   brew install redis && brew services start redis  # macOS
   ```

3. **Migrate existing profile pictures** (if any):
   ```bash
   # If you had pictures in /tmp/opendeck/uploads/profile_pictures
   mkdir -p ./storage/uploads/profile_pictures
   cp -r /tmp/opendeck/uploads/profile_pictures/* ./storage/uploads/profile_pictures/
   ```

4. **Apply database migrations**:
   ```bash
   alembic upgrade head
   ```

5. **Restart application**:
   ```bash
   docker-compose restart  # Docker
   # or
   systemctl restart opendeck  # Systemd
   ```

## Security Considerations

1. **Redis Access**: Secure Redis with authentication in production:
   ```bash
   REDIS_URL=redis://:password@localhost:6379/0
   ```

2. **File Permissions**: Ensure upload directories have restricted permissions:
   ```bash
   chmod 750 ./storage/uploads
   chown app:app ./storage/uploads
   ```

3. **Google OAuth**: Keep client secret secure and never commit to version control.

4. **Account Linking**: Only verified Google emails can link to existing accounts, preventing account takeover attacks.

## Support

For issues or questions:
- Check logs: `docker-compose logs -f app`
- Verify configuration: Review `.env` file
- Test endpoints: Use `/health` endpoint
- Database status: Check `alembic current`
