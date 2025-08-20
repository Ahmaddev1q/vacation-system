// controllers-layer/followers-controller.js
const express = require("express");
const router = express.Router();
const followersLogic = require("../logic-layer/followers-logic");
const verifyToken = require("../middleware/auth-middleware");
const userOnly = require("../middleware/userOnly-middleware");

// حماية كل المسارات
router.use(verifyToken, userOnly);

/**
 * متابعة عطلة (POST /api/followers/:vacationId)
 * Body: { "vacationId": number }
 */
router.post("/:vacationId", async (req, res) => {
    try {
        const userId = req.user.userId;
        const vacationId = +req.params.vacationId;
        if (!vacationId || isNaN(vacationId)) {
            throw new Error("vacationId is required and must be a number.");
        }
        await followersLogic.followVacation(userId, vacationId);
        res.status(201).json({ message: "Followed!" });
    } catch (error) {
        res.status(400).send("Error: " + error.message);
    }
});

/**
 * إلغاء متابعة عطلة (DELETE /api/followers/:vacationId)
 */
router.delete("/:vacationId", async (req, res) => {
    try {
        const userId = req.user.userId;
        const vacationId = +req.params.vacationId;
        await followersLogic.unfollowVacation(userId, vacationId);
        res.sendStatus(204);
    } catch (error) {
        res.status(400).send("Error: " + error.message);
    }
});

/**
 * جلب كل العطلات التي يتابعها المستخدم الحالي
 */
router.get("/my", async (req, res) => {
    try {
        const userId = req.user.userId;
        const vacations = await followersLogic.getMyFollowedVacations(userId);
        res.json(vacations);
    } catch (error) {
        res.status(400).send("Error: " + error.message);
    }
});

/**
 * جلب عدد المتابعين لعطلة واحدة
 */
router.get("/count/:vacationId", async (req, res) => {
    try {
        const vacationId = +req.params.vacationId;
        const count = await followersLogic.getFollowersCount(vacationId);
        res.json({ vacationId, count });
    } catch (error) {
        res.status(400).send("Error: " + error.message);
    }
});

module.exports = router;
