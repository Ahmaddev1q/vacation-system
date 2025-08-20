const axios = require('axios');

const BASE_URL = 'http://localhost:4000/api';

// اختبار تسجيل الدخول كأدمن
async function loginAsAdmin() {
    try {
        console.log("🔐 Logging in as admin...");
        const response = await axios.post(`${BASE_URL}/users/login`, {
            email: 'admin@test.com',
            password: '123456'
        });
        
        console.log("✅ Admin login successful");
        console.log("🔑 Token received");
        return response.data.token;
    } catch (error) {
        console.error("❌ Admin login failed:", error.response?.data || error.message);
        throw error;
    }
}

// اختبار إضافة عطلة جديدة
async function testAddVacation(token) {
    try {
        console.log("\n📝 Testing add vacation...");
        
        // إنشاء FormData
        const FormData = require('form-data');
        const formData = new FormData();
        
        formData.append('destination', 'Test Vacation API');
        formData.append('description', 'This is a test vacation from API');
        formData.append('startDate', '2024-12-15');
        formData.append('endDate', '2024-12-22');
        formData.append('price', '1500');
        
        // إضافة ملف صورة وهمي
        const fs = require('fs');
        const path = require('path');
        
        // البحث عن صورة موجودة في مجلد uploads/images
        const imagesDir = path.join(__dirname, 'uploads', 'images');
        const files = fs.readdirSync(imagesDir);
        const imageFile = files[0]; // استخدام أول صورة موجودة
        
        if (imageFile) {
            const imagePath = path.join(imagesDir, imageFile);
            formData.append('image', fs.createReadStream(imagePath));
            console.log("📸 Using existing image:", imageFile);
        } else {
            console.log("⚠️  No image found, creating dummy image data");
            // إنشاء ملف صورة وهمي
            const dummyImagePath = path.join(__dirname, 'dummy-image.jpg');
            fs.writeFileSync(dummyImagePath, 'dummy image data');
            formData.append('image', fs.createReadStream(dummyImagePath));
        }
        
        const response = await axios.post(`${BASE_URL}/vacations`, formData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                ...formData.getHeaders()
            }
        });
        
        console.log("✅ Vacation added successfully");
        console.log("📊 Response:", response.data);
        return response.data.id;
        
    } catch (error) {
        console.error("❌ Add vacation failed:");
        console.error("Status:", error.response?.status);
        console.error("Data:", error.response?.data);
        console.error("Message:", error.message);
        throw error;
    }
}

// اختبار تحديث عطلة
async function testUpdateVacation(token, vacationId) {
    try {
        console.log(`\n🔄 Testing update vacation (ID: ${vacationId})...`);
        
        const FormData = require('form-data');
        const formData = new FormData();
        
        formData.append('destination', 'Updated Vacation API');
        formData.append('description', 'This is an updated test vacation from API');
        formData.append('startDate', '2024-12-16');
        formData.append('endDate', '2024-12-23');
        formData.append('price', '1800');
        formData.append('imageFileName', 'existing-image.jpg'); // استخدام صورة موجودة
        
        const response = await axios.put(`${BASE_URL}/vacations/${vacationId}`, formData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                ...formData.getHeaders()
            }
        });
        
        console.log("✅ Vacation updated successfully");
        console.log("📊 Response:", response.data);
        
    } catch (error) {
        console.error("❌ Update vacation failed:");
        console.error("Status:", error.response?.status);
        console.error("Data:", error.response?.data);
        console.error("Message:", error.message);
        throw error;
    }
}

// اختبار جلب العطلات
async function testGetVacations(token) {
    try {
        console.log("\n📋 Testing get vacations...");
        
        const response = await axios.get(`${BASE_URL}/vacations`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        console.log("✅ Get vacations successful");
        console.log("📊 Total vacations:", response.data.totalCount);
        console.log("📝 Vacations:", response.data.vacations.length);
        
    } catch (error) {
        console.error("❌ Get vacations failed:");
        console.error("Status:", error.response?.status);
        console.error("Data:", error.response?.data);
        console.error("Message:", error.message);
        throw error;
    }
}

// اختبار حذف عطلة
async function testDeleteVacation(token, vacationId) {
    try {
        console.log(`\n🗑️  Testing delete vacation (ID: ${vacationId})...`);
        
        const response = await axios.delete(`${BASE_URL}/vacations/${vacationId}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        console.log("✅ Vacation deleted successfully");
        console.log("📊 Status:", response.status);
        
    } catch (error) {
        console.error("❌ Delete vacation failed:");
        console.error("Status:", error.response?.status);
        console.error("Data:", error.response?.data);
        console.error("Message:", error.message);
        throw error;
    }
}

// تشغيل جميع الاختبارات
async function runApiTests() {
    try {
        console.log("🚀 Starting API tests...\n");
        
        // تسجيل الدخول كأدمن
        const token = await loginAsAdmin();
        
        // اختبار جلب العطلات
        await testGetVacations(token);
        
        // اختبار إضافة عطلة
        const newVacationId = await testAddVacation(token);
        
        // اختبار تحديث عطلة
        await testUpdateVacation(token, newVacationId);
        
        // اختبار حذف عطلة
        await testDeleteVacation(token, newVacationId);
        
        console.log("\n🎉 All API tests completed successfully!");
        
    } catch (error) {
        console.error("\n💥 API test failed:", error.message);
    } finally {
        console.log("\n🏁 API test suite finished");
        process.exit();
    }
}

// انتظار قليلاً للتأكد من أن الباك إند يعمل
setTimeout(() => {
    runApiTests();
}, 2000); 