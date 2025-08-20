const db = require("../config/db");

// متابعة عطلة
function followVacation(userId, vacationId) {
    const sql = `
        INSERT INTO followers (userId, vacationId)
        VALUES (?, ?)
    `;
    return new Promise((resolve, reject) => {
        db.query(sql, [userId, vacationId], (err, result) => {
            if (err) {
                if (err.code === "ER_DUP_ENTRY") {
                    return reject(new Error("You already follow this vacation."));
                }
                return reject(err);
            }
            resolve({ userId, vacationId });
        });
    });
}

// إلغاء متابعة عطلة
function unfollowVacation(userId, vacationId) {
    const sql = `
        DELETE FROM followers WHERE userId = ? AND vacationId = ?
    `;
    return new Promise((resolve, reject) => {
        db.query(sql, [userId, vacationId], (err, result) => {
            if (err) return reject(err);
            if (result.affectedRows === 0) return reject(new Error("Not following this vacation."));
            resolve();
        });
    });
}

// جلب عدد المتابعين لعطلة واحدة
function getFollowersCount(vacationId) {
    const sql = `
        SELECT COUNT(*) AS count FROM followers WHERE vacationId = ?
    `;
    return new Promise((resolve, reject) => {
        db.query(sql, [vacationId], (err, results) => {
            if (err) return reject(err);
            resolve(results[0].count);
        });
    });
}

// جلب كل العطلات التي يتابعها المستخدم الحالي
function getMyFollowedVacations(userId) {
    const sql = `
        SELECT vacationId FROM followers WHERE userId = ?
    `;
    return new Promise((resolve, reject) => {
        db.query(sql, [userId], (err, results) => {
            if (err) return reject(err);
            // يرجع مصفوفة من vacationId فقط
            resolve(results.map(row => row.vacationId));
        });
    });
}

module.exports = {
    followVacation,
    unfollowVacation,
    getFollowersCount,
    getMyFollowedVacations
};
