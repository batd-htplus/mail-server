# Docker Mail Server - Local Development

Quickly set up a local mail server for development and testing using Docker.

## 1. Configure `/etc/hosts` (Windows / macOS)
To access the `mail.localhost` domain, add the following entry to your hosts file:

### macOS / Linux
Open your terminal and run:
```bash
sudo vi /etc/hosts
```
Add this line at the end of the file:
```
127.0.0.1   mail.localhost
```

### Windows
Open Notepad as Administrator and open the file:
```
C:\Windows\System32\drivers\etc\hosts
```
Add this line at the end of the file:
```
127.0.0.1   mail.localhost
```

## 2. Start the Mail Server

### Option 1: Using start.sh (Recommended)
Automatically starts the server and creates Postfix database files:
```bash
./start.sh
```

### Option 2: Manual Start
Start the mail server:
```bash
docker compose up -d
```

After starting, create Postfix database files (required after container restart):
```bash
./fix-postfix-db.sh
```

**Note:** The database files are required for Postfix to work correctly. They are automatically created when using `./start.sh`.

## 3. Create Email Accounts
Run the following commands to create test email users:
```bash
docker exec -it mailserver-local setup email add admin@mail.localhost password123
docker exec -it mailserver-local setup email add portalmail@mail.localhost password123
docker exec -it mailserver-local setup email add dev02@mail.localhost password123
docker exec -it mailserver-local setup email add dev06@mail.localhost password123
```
You can replace the email addresses and passwords as needed.

## 4. Test Sending Email
Use `swaks` inside the container to send a test email between accounts:
```bash
docker exec -it mailserver-local swaks \
  --to admin@mail.localhost \
  --from dev02@mail.localhost \
  --server localhost
```
If you see `250 2.0.0 Ok: queued`, the email was sent successfully!

## 5. Access Webmail (Optional)
If you have Roundcube enabled, you can access webmail via your browser:
- Open: [http://localhost:8888](http://localhost:8888)
- Log in using one of the email accounts and passwords you created above.

## 6. Mail Server Configuration Verification

### Test Local Email (Should Work)
```bash
# Local development (Windows/macOS)
docker exec -it mailserver-local swaks \
  --to admin@mail.localhost \
  --from noreply@mail.localhost \
  --server localhost --port 25

# CentOS Server
docker exec -it mailserver-local swaks \
  --to admin@mail.localhost \
  --from noreply@mail.localhost \
  --server localhost --port 25
```
**Expected Result:** `250 2.1.5 Ok` - Email accepted ✅

### Test External Email (Should Be Blocked)
```bash
# Local development (Windows/macOS)
docker exec -it mailserver-local swaks \
  --to batd@htplus.software \
  --from noreply@mail.localhost \
  --server localhost --port 25

# CentOS Server
docker exec -it mailserver-local swaks \
  --to batd@htplus.software \
  --from noreply@mail.localhost \
  --server localhost --port 25
```
**Expected Result:** `554 5.7.1 Relay access denied` - Email rejected ❌

### Check Postfix Configuration
```bash
# Local development (Windows/macOS)
docker exec -it mailserver-local postconf smtpd_recipient_restrictions

# CentOS Server
docker exec -it mailserver-local postconf smtpd_recipient_restrictions
```
**Expected Result:** Should include `reject_unauth_destination` and `check_recipient_access`

## 7. Useful Commands

### Scripts
- **Start server (auto-create database files):**
  ```bash
  ./start.sh
  ```
- **Fix Postfix database files (after restart):**
  ```bash
  ./fix-postfix-db.sh
  ```
- **Test mail server:**
  ```bash
  cd test && node test-mail.js
  ```

### Docker Commands
- **List all email accounts:**
  ```bash
  docker exec -it mailserver-local doveadm user '*'
  ```
- **View mail server logs:**
  ```bash
  docker logs -f mailserver-local
  ```
- **Reload Postfix configuration:**
  ```bash
  docker exec -it mailserver-local postfix reload
  ```
- **Check mail queue:**
  ```bash
  docker exec -it mailserver-local postqueue -p
  ```

