const express = require("express");
const router = express.Router();
const vacationsLogic = require("../logic-layer/vacations-logic");
const verifyToken = require("../middleware/auth-middleware");
const adminOnly = require("../middleware/adminOnly-middleware");
const upload = require("../middleware/upload-middleware");

// حماية كل المسارات بـ JWT
router.use(verifyToken);

// جلب جميع العطلات مع دعم الفلاتر والصفحات (Pagination + Filters)
router.get("/", async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const filter = req.query.filter || "all";
        const userId = req.user.userId;
        const vacations = await vacationsLogic.getVacationsFiltered(page, filter, userId);
        // جلب العدد الكلي للعطلات (بدون فلترة)
        const totalCount = await vacationsLogic.getTotalVacationsCount();
        res.json({ vacations, totalCount });
    } catch (error) {
        res.status(500).send("Error: " + error.message);
    }
});

// إضافة عطلة جديدة (admin فقط) مع دعم رفع صورة vacation
router.post("/", adminOnly, upload.single("image"), async (req, res) => {
    try {
        if (!req.file) throw new Error("Vacation image is required.");
        const vacation = {
            destination: req.body.destination,
            description: req.body.description,
            startDate: req.body.startDate,
            endDate: req.body.endDate,
            price: Number(req.body.price),
            imageFileName: req.file.filename
        };
        const result = await vacationsLogic.addVacation(vacation);
        res.status(201).json(result);
    } catch (error) {
        console.error("Error adding vacation:", error);
        res.status(500).json({ error: error.message });
    }
});

// تعديل عطلة (admin فقط) مع دعم رفع صورة جديدة اختيارية
router.put("/:id", adminOnly, upload.single("image"), async (req, res) => {
    try {
        const vacationId = +req.params.id;
        
        // إذا كانت هناك صورة جديدة، استخدمها
        if (req.file) {
            const vacation = {
                destination: req.body.destination,
                description: req.body.description,
                startDate: req.body.startDate,
                endDate: req.body.endDate,
                price: Number(req.body.price),
                imageFileName: req.file.filename
            };
            const updatedVacation = await vacationsLogic.updateVacation(vacationId, vacation);
            res.json(updatedVacation);
        } else {
            // إذا لم تكن هناك صورة جديدة، احتفظ بالصورة القديمة
            const vacation = {
                destination: req.body.destination,
                description: req.body.description,
                startDate: req.body.startDate,
                endDate: req.body.endDate,
                price: Number(req.body.price),
                imageFileName: req.body.imageFileName // أضف هذا السطر
            };
            const updatedVacation = await vacationsLogic.updateVacation(vacationId, vacation);
            res.json(updatedVacation);
        }
    } catch (error) {
        console.error("Error updating vacation:", error);
        res.status(500).json({ error: error.message });
    }
});

// حذف عطلة (admin فقط)
router.delete("/:id", adminOnly, async (req, res) => {
    try {
        const vacationId = +req.params.id;
        await vacationsLogic.deleteVacation(vacationId);
        res.sendStatus(204);
    } catch (error) {
        console.error("Error deleting vacation:", error);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
