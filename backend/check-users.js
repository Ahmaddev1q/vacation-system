const db = require("./config/db");

function checkExistingUsers() {
    const sql = "SELECT id, firstName, lastName, email, role FROM users";
    
    db.query(sql, (err, results) => {
        if (err) {
            console.error("خطأ في قراءة قاعدة البيانات:", err);
            return;
        }

        console.log("👥 المستخدمون الموجودون في قاعدة البيانات:");
        console.log("=" .repeat(50));
        
        if (results.length === 0) {
            console.log("❌ لا يوجد مستخدمون في قاعدة البيانات");
        } else {
            results.forEach((user, index) => {
                console.log(`${index + 1}. 👤 ${user.firstName} ${user.lastName}`);
                console.log(`   📧 الإيميل: ${user.email}`);
                console.log(`   👥 الدور: ${user.role}`);
                console.log(`   🆔 المعرف: ${user.id}`);
                console.log("   " + "-".repeat(40));
            });
        }

        // البحث عن مستخدمين عاديين
        const regularUsers = results.filter(user => user.role === 'user');
        if (regularUsers.length > 0) {
            console.log("\n✅ المستخدمون العاديون المتاحون للتسجيل:");
            regularUsers.forEach((user, index) => {
                console.log(`${index + 1}. ${user.firstName} ${user.lastName} - ${user.email}`);
            });
        } else {
            console.log("\n❌ لا يوجد مستخدمون عاديون في قاعدة البيانات");
        }

        process.exit(0);
    });
}

checkExistingUsers(); 