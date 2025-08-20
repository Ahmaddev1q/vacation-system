const db = require("../config/db");

// جلب العطلات مع دعم الفلاتر والصفحات وعدد المتابعين وحالة المتابعة (isFollowed)
function getVacationsFiltered(offset = 0, limit = 10, filter = "all", userId = null) {
    let sql = `
        SELECT v.*,
            (SELECT COUNT(*) FROM followers f WHERE f.vacationId = v.id) AS followersCount,
            (SELECT COUNT(*) FROM followers f WHERE f.vacationId = v.id AND f.userId = ?) > 0 AS isFollowed
        FROM vacations v
    `;
    let params = [userId];

    if (filter === "followed") {
        sql += `
            WHERE EXISTS (
                SELECT 1 FROM followers f2 WHERE f2.vacationId = v.id AND f2.userId = ?
            )
        `;
        params.push(userId); // يجب وضع userId مرتين في params
    } else if (filter === "upcoming") {
        sql += " WHERE v.startDate > NOW()";
    } else if (filter === "active") {
        sql += " WHERE v.startDate <= NOW() AND v.endDate >= NOW()";
    }
    sql += " ORDER BY v.startDate ASC LIMIT ? OFFSET ?";
    params.push(limit, offset);

    return new Promise((resolve, reject) => {
        db.query(sql, params, (err, results) => {
            if (err) return reject(err);
            // تحويل isFollowed إلى boolean (0/1)
            const mapped = results.map(row => ({
                ...row,
                followersCount: Number(row.followersCount) || 0,
                isFollowed: !!row.isFollowed
            }));
            resolve(mapped);
        });
    });
}

// جلب كل العطلات (بدون فلترة)
function getAllVacations() {
    return new Promise((resolve, reject) => {
        db.query("SELECT * FROM vacations", (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

// إضافة عطلة جديدة
function addVacation(vacation) {
    const sql = `
        INSERT INTO vacations (destination, description, startDate, endDate, price, imageFileName)
        VALUES (?, ?, ?, ?, ?, ?)
    `;
    const values = [
        vacation.destination,
        vacation.description,
        vacation.startDate,
        vacation.endDate,
        vacation.price,
        vacation.imageFileName
    ];
    return new Promise((resolve, reject) => {
        db.query(sql, values, (err, result) => {
            if (err) {
                console.error("Database error in addVacation:", err);
                return reject(err);
            }
            resolve({
                id: result.insertId,
                ...vacation
            });
        });
    });
}

// تعديل عطلة
function updateVacation(id, vacation) {
    let sql, values;
    
    // إذا كان هناك imageFileName، قم بتحديثه أيضاً
    if (vacation.imageFileName) {
        sql = `
            UPDATE vacations
            SET destination=?, description=?, startDate=?, endDate=?, price=?, imageFileName=?
            WHERE id=?
        `;
        values = [
            vacation.destination,
            vacation.description,
            vacation.startDate,
            vacation.endDate,
            vacation.price,
            vacation.imageFileName,
            id
        ];
    } else {
        // إذا لم يكن هناك imageFileName، لا تقم بتحديثه
        sql = `
            UPDATE vacations
            SET destination=?, description=?, startDate=?, endDate=?, price=?
            WHERE id=?
        `;
        values = [
            vacation.destination,
            vacation.description,
            vacation.startDate,
            vacation.endDate,
            vacation.price,
            id
        ];
    }
    
    return new Promise((resolve, reject) => {
        db.query(sql, values, (err, result) => {
            if (err) {
                console.error("Database error in updateVacation:", err);
                return reject(err);
            }
            if (result.affectedRows === 0) return reject(new Error("Vacation not found."));
            resolve({ id, ...vacation });
        });
    });
}

// حذف عطلة
function deleteVacation(id) {
    const sql = "DELETE FROM vacations WHERE id = ?";
    return new Promise((resolve, reject) => {
        db.query(sql, [id], (err, result) => {
            if (err) return reject(err);
            if (result.affectedRows === 0) return reject(new Error("Vacation not found."));
            resolve();
        });
    });
}

// جلب العدد الكلي للعطلات
function getTotalVacationsCount() {
    return new Promise((resolve, reject) => {
        db.query("SELECT COUNT(*) AS count FROM vacations", (err, results) => {
            if (err) return reject(err);
            resolve(results[0].count);
        });
    });
}

module.exports = {
    getAllVacations,
    getVacationsFiltered,
    addVacation,
    updateVacation,
    deleteVacation,
    getTotalVacationsCount // تصدير الدالة الجديدة
};
