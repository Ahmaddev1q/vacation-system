const followersDal = require("../dal-layer/followers-dal");

// متابعة عطلة
async function followVacation(userId, vacationId) {
    if (!vacationId) throw new Error("vacationId is required.");
    return await followersDal.followVacation(userId, vacationId);
}

// إلغاء متابعة عطلة
async function unfollowVacation(userId, vacationId) {
    if (!vacationId) throw new Error("vacationId is required.");
    return await followersDal.unfollowVacation(userId, vacationId);
}

// جلب عدد المتابعين لعطلة
async function getFollowersCount(vacationId) {
    return await followersDal.getFollowersCount(vacationId);
}

// جلب كل العطلات التي يتابعها المستخدم
async function getMyFollowedVacations(userId) {
    return await followersDal.getMyFollowedVacations(userId);
}

module.exports = {
    followVacation,
    unfollowVacation,
    getFollowersCount,
    getMyFollowedVacations
};
