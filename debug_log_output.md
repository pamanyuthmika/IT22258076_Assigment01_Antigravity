Debug Log & Fixes Documentation
Overview
This document summarizes the bugs and issues identified in the authentication system and the fixes applied to resolve them.

Identified Issues
1. Inconsistent Input Handling
Issue: The system did not consistently handle whitespace in usernames and passwords.
A user could register as "  user  " but the system might treat it differently than "user".
This could lead to login failures if a user accidentally added a space during registration or login.
Fix: Implemented strict input trimming in both /register and /login endpoints.
username and password are now automatically trimmed of leading/trailing whitespace before any processing or validation.
2. Missing Environment Variable Validation
Issue: The server would start even if JWT_SECRET was missing from the 
.env
 file.
This would cause jwt.sign to fail with runtime errors during login, or potentially use an insecure default if code was poorly structured (though in this case it would just crash/error later).
Fix: Added a startup check. The server now checks for process.env.JWT_SECRET immediately.
Result: If the secret is missing, the server logs a "FATAL ERROR" and exits, preventing the application from running in an invalid state.
3. Weak User ID Generation
Issue: User IDs were generated using users.length + 1.
While acceptable for a simple array, this is prone to collision if users are ever deleted from the array, and reveals the total number of users.
Fix: Changed ID generation to use Date.now().toString().
This generates a unique timestamp-based ID for each user, which is more robust for a simple in-memory store.
4. Logic Bug in Login Route
Issue: The /login route did not originally trim inputs, meaning a user who registered with a trimmed username (if they typed it correctly) but tried to login with a space (e.g., auto-correct or paste error) would fail authentication unnecessarily.
Fix: Applied the same trimming logic to the /login route.
5. Port Consistency
Issue: content of 
.env
 specified port 3000, while 
server.js
 defaulted to 5000, and frontend pointed to 3000.
Fix: Standardized everything to port 5000.
Updated 
.env
 to PORT=5000.
Updated 
frontend/script.js
 to point to http://localhost:5000.
Verification Results
Automated tests were run to verify the fixes:

✅ Registration with spaces: Successfully registers "  user  " as "user".
✅ Login with spaces: Successfully logs in "  user  " as "user".
✅ Token Generation: JWT tokens are correctly generated and returned.
✅ ID Generation: User IDs are now unique strings (timestamps).
Required Action
IMPORTANT

Since the 
.env
 file and 
server.js
 have been modified, you MUST restart your backend server for the changes to take effect.

Stop the currently running server (Ctrl+C).
Run npm start again.