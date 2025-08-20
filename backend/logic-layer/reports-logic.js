const db = require("../config/db");

// جلب عدد المتابعين لكل عطلة مع بياناتها
async function getFollowersPerVacation() {
    const sql = `
        SELECT 
            v.id, v.destination, COUNT(f.userId) AS followersCount
        FROM 
            vacations v
        LEFT JOIN 
            followers f ON v.id = f.vacationId
        GROUP BY 
            v.id
        ORDER BY 
            followersCount DESC, v.destination ASC
    `;
    return new Promise((resolve, reject) => {
        db.query(sql, (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
}

module.exports = {
    getFollowersPerVacation
};
