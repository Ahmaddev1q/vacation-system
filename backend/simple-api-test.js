const axios = require('axios');

const BASE_URL = 'http://localhost:4000/api';

async function testApi() {
    try {
        console.log("🔍 Testing API connection...");
        
        // اختبار الاتصال الأساسي
        const response = await axios.get(`${BASE_URL}/vacations`, {
            headers: {
                'Authorization': 'Bearer test-token'
            }
        });
        
        console.log("✅ API is responding");
        console.log("📊 Status:", response.status);
        
    } catch (error) {
        console.log("📊 Error status:", error.response?.status);
        console.log("📊 Error data:", error.response?.data);
        
        if (error.response?.status === 401) {
            console.log("✅ API is working (401 is expected for invalid token)");
        } else {
            console.log("❌ API connection failed");
        }
    }
}

// انتظار قليلاً ثم تشغيل الاختبار
setTimeout(() => {
    testApi().then(() => {
        console.log("🏁 Test completed");
        process.exit();
    });
}, 1000); 