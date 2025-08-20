const db = require("./config/db");
const bcrypt = require("bcrypt");

async function addAdminUser() {
    try {
        console.log("🔐 Adding admin user...");
        
        const adminUser = {
            firstName: "Admin",
            lastName: "User",
            email: "admin@test.com",
            password: "123456",
            role: "admin"
        };

        // Hash the password
        const hash = await bcrypt.hash(adminUser.password, 10);

        // Check if admin already exists
        const checkSql = "SELECT * FROM users WHERE email = ?";
        const existingUser = await new Promise((resolve, reject) => {
            db.query(checkSql, [adminUser.email], (err, results) => {
                if (err) return reject(err);
                resolve(results[0]);
            });
        });

        if (existingUser) {
            console.log("⚠️  Admin user already exists");
            return;
        }

        // Insert admin user
        const insertSql = `
            INSERT INTO users (firstName, lastName, email, password, role)
            VALUES (?, ?, ?, ?, ?)
        `;
        
        await new Promise((resolve, reject) => {
            db.query(
                insertSql,
                [adminUser.firstName, adminUser.lastName, adminUser.email, hash, adminUser.role],
                (err, result) => {
                    if (err) return reject(err);
                    resolve(result);
                }
            );
        });

        console.log("✅ Admin user added successfully");
        console.log("📧 Email:", adminUser.email);
        console.log("🔑 Password:", adminUser.password);
        
    } catch (error) {
        console.error("❌ Error adding admin user:", error);
    } finally {
        process.exit();
    }
}

addAdminUser(); 