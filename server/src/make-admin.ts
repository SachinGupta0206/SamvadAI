import { connectDB } from "./config/db";
import { User } from "./models";
import { ROLE_PRESETS } from "./permissions";

async function makeAdmin() {
  try {
    await connectDB();
    console.log("Connected to database");

    const email = "sgupta80903@gmail.com";
    
    const user = await User.findOne({ email });
    
    if (!user) {
      console.log(`❌ User not found: ${email}`);
      console.log("Please create user first or check email spelling.");
      process.exit(1);
    }
    
    console.log(`\n📋 Current Status:`);
    console.log(`   Email: ${user.email}`);
    console.log(`   Name: ${user.name}`);
    console.log(`   Role: ${user.role}`);
    console.log(`   Active: ${user.active}`);
    console.log(`   Permissions: ${user.permissions?.length || 0}`);
    
    // Make admin with all permissions
    user.role = "admin";
    user.permissions = ROLE_PRESETS.admin;
    user.active = true;
    await user.save();
    
    console.log(`\n✅ Successfully Made Admin:`);
    console.log(`   Email: ${user.email}`);
    console.log(`   Role: ${user.role}`);
    console.log(`   Permissions: ${user.permissions.length} (full access)`);
    console.log(`   Status: Active`);
    console.log(`\n🎉 ${user.email} is now an ADMIN with full access!`);
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

makeAdmin();
