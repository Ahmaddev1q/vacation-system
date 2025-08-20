const vacationsDal = require("../dal-layer/vacations-dal");

// إرجاع جميع العطلات (قديمة – لم تعد مستخدمة إذا استخدمت الفلاتر فقط)
async function getAllVacations() {
    return await vacationsDal.getAllVacations();
}

// إرجاع العطلات مع دعم الفلاتر والصفحات (الواجهة الجديدة)
async function getVacationsFiltered(page, filter, userId) {
    const PAGE_SIZE = 10;
    const offset = (page - 1) * PAGE_SIZE;
    return await vacationsDal.getVacationsFiltered(offset, PAGE_SIZE, filter, userId);
}

// إضافة عطلة جديدة
async function addVacation(vacation) {
    try {
        if (!vacation.destination || !vacation.description || !vacation.startDate || !vacation.endDate || !vacation.price || !vacation.imageFileName) {
            throw new Error("All fields are required.");
        }
        if (vacation.price <= 0) {
            throw new Error("Price must be positive.");
        }
        if (new Date(vacation.startDate) > new Date(vacation.endDate)) {
            throw new Error("End date must be after start date.");
        }
        return await vacationsDal.addVacation(vacation);
    } catch (error) {
        console.error("Error in addVacation logic:", error);
        throw error;
    }
}

async function updateVacation(id, vacation) {
    try {
        if (!vacation.destination || !vacation.description || !vacation.startDate || !vacation.endDate || !vacation.price) {
            throw new Error("All fields are required.");
        }
        if (vacation.price <= 0) {
            throw new Error("Price must be positive.");
        }
        if (new Date(vacation.startDate) > new Date(vacation.endDate)) {
            throw new Error("End date must be after start date.");
        }
        return await vacationsDal.updateVacation(id, vacation);
    } catch (error) {
        console.error("Error in updateVacation logic:", error);
        throw error;
    }
}

async function deleteVacation(id) {
    return await vacationsDal.deleteVacation(id);
}

// دالة جديدة: جلب العدد الكلي للعطلات
async function getTotalVacationsCount() {
    return await vacationsDal.getTotalVacationsCount();
}

module.exports = {
    getAllVacations,
    getVacationsFiltered, // دالة الفلاتر والصفحات الجديدة
    addVacation,
    updateVacation,
    deleteVacation,
    getTotalVacationsCount // تصدير الدالة الجديدة
};
