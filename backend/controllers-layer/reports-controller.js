const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/auth-middleware");
const adminOnly = require("../middleware/adminOnly-middleware");
const reportsLogic = require("../logic-layer/reports-logic");
const { Parser } = require("json2csv");

// الحماية: JWT أولاً ثم admin فقط
router.use(verifyToken);
router.use(adminOnly);

// جلب بيانات عدد المتابعين لكل عطلة (JSON)
router.get("/followers", async (req, res) => {
    try {
        const data = await reportsLogic.getFollowersPerVacation();
        res.json(data);
    } catch (error) {
        res.status(500).send("Error: " + error.message);
    }
});

// تحميل تقرير CSV
router.get("/followers/csv", async (req, res) => {
    try {
        const data = await reportsLogic.getFollowersPerVacation();
        const fields = [
            { label: "Vacation ID", value: "id" },
            { label: "Destination", value: "destination" },
            { label: "Followers Count", value: "followersCount" }
        ];
        const json2csvParser = new Parser({ fields });
        const csv = json2csvParser.parse(data);

        res.header("Content-Type", "text/csv");
        res.attachment("vacations-followers-report.csv");
        res.send(csv);
    } catch (error) {
        res.status(500).send("Error generating CSV: " + error.message);
    }
});

module.exports = router;
