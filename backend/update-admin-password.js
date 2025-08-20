const db = require("./config/db");
const bcrypt = require("bcrypt");

async function updateAdminPassword() {
    try {
        console.log("🔐 Updating admin password...");
        
        const newPassword = "123456";
        const hash = await bcrypt.hash(newPassword, 10);

        const updateSql = "UPDATE users SET password = ? WHERE email = 'admin@test.com'";
        
        await new Promise((resolve, reject) => {
            db.query(updateSql, [hash], (err, result) => {
                if (err) return reject(err);
                resolve(result);
            });
        });

        console.log("✅ Admin password updated successfully");
        console.log("📧 Email: admin@test.com");
        console.log("🔑 New Password:", newPassword);
        
    } catch (error) {
        console.error("❌ Error updating admin password:", error);
    } finally {
        process.exit();
    }
}

updateAdminPassword(); 