const db = require("./config/db");

// اختبار إضافة عطلة مع تسجيل مفصل
async function testAddVacation() {
    console.log("=== Testing Add Vacation ===");
    
    const testVacation = {
        destination: "Test Destination",
        description: "Test Description",
        startDate: "2024-12-01",
        endDate: "2024-12-07",
        price: 1000,
        imageFileName: "test-image.jpg"
    };

    console.log("📝 Test data:", testVacation);

    const sql = `
        INSERT INTO vacations (destination, description, startDate, endDate, price, imageFileName)
        VALUES (?, ?, ?, ?, ?, ?)
    `;
    const values = [
        testVacation.destination,
        testVacation.description,
        testVacation.startDate,
        testVacation.endDate,
        testVacation.price,
        testVacation.imageFileName
    ];

    console.log("🔍 SQL Query:", sql);
    console.log("📊 Values:", values);

    return new Promise((resolve, reject) => {
        db.query(sql, values, (err, result) => {
            if (err) {
                console.error("❌ Error adding vacation:", err);
                console.error("❌ Error code:", err.code);
                console.error("❌ Error message:", err.message);
                reject(err);
            } else {
                console.log("✅ Vacation added successfully");
                console.log("📊 Insert ID:", result.insertId);
                console.log("📊 Affected rows:", result.affectedRows);
                resolve(result.insertId);
            }
        });
    });
}

// اختبار تحديث عطلة مع تسجيل مفصل
async function testUpdateVacation(id) {
    console.log("\n=== Testing Update Vacation ===");
    
    const updateData = {
        destination: "Updated Destination",
        description: "Updated Description",
        startDate: "2024-12-02",
        endDate: "2024-12-08",
        price: 1200,
        imageFileName: "updated-image.jpg"
    };

    console.log("📝 Update data:", updateData);
    console.log("🆔 Vacation ID to update:", id);

    const sql = `
        UPDATE vacations
        SET destination=?, description=?, startDate=?, endDate=?, price=?, imageFileName=?
        WHERE id=?
    `;
    const values = [
        updateData.destination,
        updateData.description,
        updateData.startDate,
        updateData.endDate,
        updateData.price,
        updateData.imageFileName,
        id
    ];

    console.log("🔍 SQL Query:", sql);
    console.log("📊 Values:", values);

    return new Promise((resolve, reject) => {
        db.query(sql, values, (err, result) => {
            if (err) {
                console.error("❌ Error updating vacation:", err);
                console.error("❌ Error code:", err.code);
                console.error("❌ Error message:", err.message);
                reject(err);
            } else {
                console.log("✅ Vacation updated successfully");
                console.log("📊 Affected rows:", result.affectedRows);
                resolve(result);
            }
        });
    });
}

// اختبار حذف عطلة مع تسجيل مفصل
async function testDeleteVacation(id) {
    console.log("\n=== Testing Delete Vacation ===");
    
    console.log("🆔 Vacation ID to delete:", id);

    const sql = "DELETE FROM vacations WHERE id = ?";
    const values = [id];

    console.log("🔍 SQL Query:", sql);
    console.log("📊 Values:", values);

    return new Promise((resolve, reject) => {
        db.query(sql, values, (err, result) => {
            if (err) {
                console.error("❌ Error deleting vacation:", err);
                console.error("❌ Error code:", err.code);
                console.error("❌ Error message:", err.message);
                reject(err);
            } else {
                console.log("✅ Vacation deleted successfully");
                console.log("📊 Affected rows:", result.affectedRows);
                resolve(result);
            }
        });
    });
}

// اختبار جلب عطلة واحدة
async function testGetVacation(id) {
    console.log("\n=== Testing Get Vacation ===");
    
    console.log("🆔 Vacation ID to get:", id);

    const sql = "SELECT * FROM vacations WHERE id = ?";
    const values = [id];

    console.log("🔍 SQL Query:", sql);
    console.log("📊 Values:", values);

    return new Promise((resolve, reject) => {
        db.query(sql, values, (err, results) => {
            if (err) {
                console.error("❌ Error getting vacation:", err);
                console.error("❌ Error code:", err.code);
                console.error("❌ Error message:", err.message);
                reject(err);
            } else {
                console.log("✅ Vacation retrieved successfully");
                console.log("📊 Results:", results);
                if (results.length > 0) {
                    console.log("📝 Vacation data:", results[0]);
                } else {
                    console.log("⚠️  No vacation found with this ID");
                }
                resolve(results);
            }
        });
    });
}

// تشغيل جميع الاختبارات
async function runAllTests() {
    try {
        console.log("🚀 Starting comprehensive vacation operations test...\n");
        
        // اختبار الإضافة
        const newId = await testAddVacation();
        
        // اختبار الجلب
        await testGetVacation(newId);
        
        // اختبار التحديث
        await testUpdateVacation(newId);
        
        // اختبار الجلب بعد التحديث
        await testGetVacation(newId);
        
        // اختبار الحذف
        await testDeleteVacation(newId);
        
        // اختبار الجلب بعد الحذف
        await testGetVacation(newId);
        
        console.log("\n🎉 All tests completed successfully!");
        
    } catch (error) {
        console.error("\n💥 Test failed:", error);
        console.error("💥 Error stack:", error.stack);
    } finally {
        console.log("\n🏁 Test suite finished");
        process.exit();
    }
}

runAllTests(); 