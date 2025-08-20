const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken"); // أضف هذا السطر

// تسجيل مستخدم جديد
async function registerUser(user) {
    // 1. Validation: جميع الحقول إلزامية
    if (!user.firstName || !user.lastName || !user.email || !user.password)
        throw new Error("All fields are required: firstName, lastName, email, password");

    // 2. Validation: كلمة السر ≥ 4 أحرف
    if (user.password.length < 4)
        throw new Error("Password must be at least 4 characters");

    // 3. Validation: فحص بسيط لصيغة الإيميل
    if (!user.email.includes("@") || !user.email.includes("."))
        throw new Error("Invalid email format");

    // 4. Uniqueness Check: هل الإيميل موجود مسبقًا؟
    const sql = "SELECT * FROM users WHERE email = ?";
    const emailExists = await new Promise((resolve, reject) => {
        db.query(sql, [user.email], (err, results) => {
            if (err) return reject(new Error("DB Error: " + err.message));
            resolve(results.length > 0);
        });
    });

    if (emailExists) throw new Error("Email already exists");

    // 5. Hash the password
    const hash = await bcrypt.hash(user.password, 10);

    // 6. Insert user into DB
    const insertSql = `
        INSERT INTO users (firstName, lastName, email, password, role)
        VALUES (?, ?, ?, ?, 'user')
    `;
    await new Promise((resolve, reject) => {
        db.query(
            insertSql,
            [user.firstName, user.lastName, user.email, hash],
            (err, result) => {
                if (err) return reject(new Error("DB Error: " + err.message));
                resolve();
            }
        );
    });

    return "Registration successful!";
}

// تسجيل الدخول مع توليد JWT
async function loginUser(credentials) {
    if (!credentials.email || !credentials.password)
        throw new Error("Email and password are required");

    const sql = "SELECT * FROM users WHERE email = ?";
    const user = await new Promise((resolve, reject) => {
        db.query(sql, [credentials.email], (err, results) => {
            if (err) return reject(new Error("DB Error: " + err.message));
            if (results.length === 0) return reject(new Error("Invalid email or password"));
            resolve(results[0]);
        });
    });

    const isMatch = await bcrypt.compare(credentials.password, user.password);
    if (!isMatch) throw new Error("Invalid email or password");

    // توليد التوكن
    const payload = {
        userId: user.id,
        fullName: user.firstName + " " + user.lastName,
        email: user.email,
        role: user.role
    };

    const token = jwt.sign(
        payload,
        process.env.JWT_SECRET,
        { expiresIn: "6h" }
    );

    // إعادة التوكن مع معلومات المستخدم
    return {
        token,
        user: {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            role: user.role
        }
    };
}

module.exports = {
    registerUser,
    loginUser
};
