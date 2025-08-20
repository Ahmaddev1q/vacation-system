const multer = require("multer");
const path = require("path");

// إعداد مكان تخزين الصور
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/images"); // يجب أن يكون موجودًا (أنشأناه سابقًا)
    },
    filename: function (req, file, cb) {
        // اسم فريد للصورة: timestamp-originalname
        const uniqueName = Date.now() + "-" + file.originalname.replace(/\s+/g, "_");
        cb(null, uniqueName);
    }
});

// التحقق من نوع الملف (صور فقط)
function fileFilter(req, file, cb) {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext === ".png" || ext === ".jpg" || ext === ".jpeg") {
        cb(null, true);
    } else {
        cb(new Error("Only .png, .jpg, .jpeg images are allowed!"));
    }
}

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB max
});

module.exports = upload;
