🛡️ Admin Setup Guide

This section explains how to create an Admin user and access the Admin Dashboard in the MERN Task Manager application.

⭐ 1. Create Admin User (Recommended)
🔹 Default Admin

Run the following in the backend folder:

cd backend
npm run create-admin


This creates:

Email: admin@example.com

Password: admin123

Role: admin

🔹 Custom Admin
npm run create-admin "Full Name" "email@example.com" "password"


Example:

npm run create-admin "Nikhil" "admin@task.com" "Admin@123"

⭐ 2. Promote an Existing User (Manual)

If a normal user exists and you want to make them admin:

MongoDB Compass:

Open users collection

Edit the document

Set:

{ "role": "admin" }

Mongo Shell:
db.users.updateOne(
  { email: "user@example.com" },
  { $set: { role: "admin" } }
)

⭐ 3. Login as Admin

Navigate to:

http://localhost:3000/login


Enter admin credentials

After login, an Admin link will appear in the navbar

Click to open the Admin Dashboard:

http://localhost:3000/admin

⭐ 4. Admin Dashboard Features

Admin can:

View all users

View all tasks

See user task counts

View created dates of all tasks

Access admin-only endpoints securely

⭐ 5. Troubleshooting
Issue	Solution
Admin link not showing	Ensure role: "admin" in DB
403 Unauthorized	You're logged in as a normal user
Script error	Check MongoDB connection + .env
Dashboard not loading	Restart backend & frontend
⭐ 6. Security Notes

⚠️ Important:

Change default admin password

Do not give admin access to untrusted users

Admin can see all user data