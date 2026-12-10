import { connectDB } from "./config/db";
import { User } from "./models";
import { env } from "./config/env";
import bcrypt from "bcryptjs";
import { ROLE_PRESETS } from "./permissions";

async function resetAdminPassword() {
  try {
    await connectDB();
    console.log("Connected to database");

    const admin = await User.findOne({ email: env.adminEmail });

    if (!admin) {
      console.log(`No user found with email: ${env.adminEmail}`);
      console.log("Creating new admin user...");

      const passwordHash = await bcrypt.hash(env.adminPassword, 10);
      await User.create({
        email: env.adminEmail,
        passwordHash,
        name: "Admin",
        role: "admin",
        active: true,
        permissions: ROLE_PRESETS.admin, // ← All permissions
      });

      console.log(`✓ Created admin user: ${env.adminEmail}`);
      console.log(`✓ Password: ${env.adminPassword}`);
      console.log(`✓ Permissions: ALL (admin)`);
    } else {
      console.log(`Found user: ${admin.email} (role: ${admin.role})`);
      console.log(`Current permissions: ${admin.permissions?.length || 0}`);
      console.log("Updating password and permissions...");

      admin.passwordHash = await bcrypt.hash(env.adminPassword, 10);
      admin.active = true;
      admin.role = "admin";
      admin.permissions = ROLE_PRESETS.admin; // ← Fix permissions
      await admin.save();

      console.log(`✓ Password updated for: ${env.adminEmail}`);
      console.log(`✓ New password: ${env.adminPassword}`);
      console.log(`✓ Role: admin`);
      console.log(`✓ Permissions: ${admin.permissions.length} (full access)`);
    }

    process.exit(0);
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

resetAdminPassword();
