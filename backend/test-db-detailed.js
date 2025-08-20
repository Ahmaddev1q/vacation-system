const db = require("./config/db");

async function testDatabaseConnection() {
    console.log("=== Testing Database Connection ===");
    
    // اختبار الاتصال الأساسي
    try {
        const result = await new Promise((resolve, reject) => {
            db.query("SELECT 1 + 1 AS result", (err, results) => {
                if (err) reject(err);
                else resolve(results);
            });
        });
        console.log("✅ Database connection successful:", result[0].result);
    } catch (error) {
        console.error("❌ Database connection failed:", error);
        return;
    }

    // اختبار قاعدة البيانات vacations_db
    try {
        const result = await new Promise((resolve, reject) => {
            db.query("SELECT DATABASE() as current_db", (err, results) => {
                if (err) reject(err);
                else resolve(results);
            });
        });
        console.log("✅ Current database:", result[0].current_db);
        
        if (result[0].current_db !== 'vacations_db') {
            console.log("⚠️  Warning: Not connected to vacations_db database");
        } else {
            console.log("✅ Connected to vacations_db database");
        }
    } catch (error) {
        console.error("❌ Error checking database:", error);
    }

    // اختبار وجود الجداول
    try {
        const tables = await new Promise((resolve, reject) => {
            db.query("SHOW TABLES", (err, results) => {
                if (err) reject(err);
                else resolve(results);
            });
        });
        
        console.log("📋 Available tables:");
        tables.forEach(table => {
            const tableName = Object.values(table)[0];
            console.log(`   - ${tableName}`);
        });

        // اختبار جدول vacations
        if (tables.some(table => Object.values(table)[0] === 'vacations')) {
            console.log("✅ vacations table exists");
            
            // عد السجلات في جدول vacations
            const countResult = await new Promise((resolve, reject) => {
                db.query("SELECT COUNT(*) as count FROM vacations", (err, results) => {
                    if (err) reject(err);
                    else resolve(results);
                });
            });
            console.log(`📊 Number of vacations: ${countResult[0].count}`);
            
            // عرض عينة من البيانات
            const sampleData = await new Promise((resolve, reject) => {
                db.query("SELECT id, destination, price FROM vacations LIMIT 3", (err, results) => {
                    if (err) reject(err);
                    else resolve(results);
                });
            });
            console.log("📝 Sample vacations:");
            sampleData.forEach(vacation => {
                console.log(`   - ID: ${vacation.id}, Destination: ${vacation.destination}, Price: $${vacation.price}`);
            });
        } else {
            console.log("❌ vacations table does not exist");
        }

        // اختبار جدول users
        if (tables.some(table => Object.values(table)[0] === 'users')) {
            console.log("✅ users table exists");
            
            const userCount = await new Promise((resolve, reject) => {
                db.query("SELECT COUNT(*) as count FROM users", (err, results) => {
                    if (err) reject(err);
                    else resolve(results);
                });
            });
            console.log(`👥 Number of users: ${userCount[0].count}`);
        } else {
            console.log("❌ users table does not exist");
        }

        // اختبار جدول followers
        if (tables.some(table => Object.values(table)[0] === 'followers')) {
            console.log("✅ followers table exists");
            
            const followerCount = await new Promise((resolve, reject) => {
                db.query("SELECT COUNT(*) as count FROM followers", (err, results) => {
                    if (err) reject(err);
                    else resolve(results);
                });
            });
            console.log(`❤️  Number of followers: ${followerCount[0].count}`);
        } else {
            console.log("❌ followers table does not exist");
        }

    } catch (error) {
        console.error("❌ Error checking tables:", error);
    }

    console.log("\n=== Database Test Completed ===");
}

testDatabaseConnection().then(() => {
    process.exit(0);
}).catch(error => {
    console.error("Test failed:", error);
    process.exit(1);
}); 