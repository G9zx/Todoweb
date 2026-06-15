# 📝 Todo App with SQLite

Web application สำหรับจัดการรายการสิ่งที่ต้องทำ (Todo List) พร้อมฐานข้อมูล SQLite

## ✨ Features (ฟีเจอร์)

- ✅ เพิ่ม แก้ไข และลบรายการ Todo
- ✅ ทำเครื่องหมายรายการเสร็จแล้ว/ยังไม่เสร็จ
- ✅ กรองรายการตามสถานะ (ทั้งหมด, ยังไม่เสร็จ, เสร็จแล้ว)
- ✅ เก็บข้อมูลในฐานข้อมูล SQLite
- ✅ RESTful API Backend
- ✅ Responsive Design
- ✅ สวยงามด้วย Modern UI/UX

## 🛠️ เทคโนโลยีที่ใช้

### Backend
- **Flask** - Python Web Framework
- **SQLite** - ฐานข้อมูล

### Frontend
- **HTML5**
- **CSS3** (Modern Design with Gradients & Animations)
- **JavaScript** (Vanilla JS with Fetch API)

## 📋 โครงสร้างโปรเจค

```
Ryu port/
├── app.py                 # Flask backend application
├── requirements.txt       # Python dependencies
├── todo.db               # SQLite database (สร้างอัตโนมัติ)
├── templates/
│   └── index.html        # Frontend HTML template
└── static/
    ├── style.css         # Styling
    └── script.js         # Frontend JavaScript
```

## 🚀 วิธีการติดตั้งและรัน

### 1. ติดตั้ง Dependencies

```bash
pip install -r requirements.txt
```

### 2. รันโปรแกรม

```bash
python app.py
```

### 3. เปิดเว็บเบราว์เซอร์

เปิดเว็บเบราว์เซอร์และไปที่: `http://localhost:5000`

## 📡 API Endpoints

### GET /api/todos
ดึงรายการ todos ทั้งหมด

**Response:**
```json
[
  {
    "id": 1,
    "title": "ทำงานบ้าน",
    "description": "ทำความสะอาดบ้าน",
    "completed": 0,
    "created_at": "2026-06-15 14:30:00",
    "updated_at": "2026-06-15 14:30:00"
  }
]
```

### POST /api/todos
สร้าง todo ใหม่

**Request Body:**
```json
{
  "title": "ชื่อรายการ",
  "description": "รายละเอียด (optional)"
}
```

### PUT /api/todos/{id}
แก้ไข todo

**Request Body:**
```json
{
  "title": "ชื่อรายการใหม่",
  "description": "รายละเอียดใหม่",
  "completed": true
}
```

### DELETE /api/todos/{id}
ลบ todo

### PATCH /api/todos/{id}/toggle
สลับสถานะ completed ของ todo

## 🗄️ โครงสร้างฐานข้อมูล

### ตาราง: todos

| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary Key (Auto Increment) |
| title | TEXT | ชื่อรายการ (จำเป็น) |
| description | TEXT | รายละเอียด (ไม่บังคับ) |
| completed | BOOLEAN | สถานะการทำเสร็จ (0 = ยังไม่เสร็จ, 1 = เสร็จแล้ว) |
| created_at | TIMESTAMP | วันที่สร้าง |
| updated_at | TIMESTAMP | วันที่อัปเดตล่าสุด |

## 🎨 Features ที่น่าสนใจ

1. **ออกแบบ Modern UI**
   - Gradient backgrounds
   - Smooth animations
   - สีสันสดใส น่าใช้งาน

2. **Responsive Design**
   - ใช้งานได้ทั้งบนมือถือและคอมพิวเตอร์

3. **Real-time Updates**
   - อัปเดตจำนวนรายการแบบ real-time
   - แสดงการแจ้งเตือน (notifications)

4. **Filter System**
   - กรองดูรายการทั้งหมด
   - กรองเฉพาะรายการที่ยังไม่เสร็จ
   - กรองเฉพาะรายการที่เสร็จแล้ว

## 💡 การใช้งาน

1. **เพิ่มรายการใหม่**: กรอกชื่อรายการและรายละเอียด (ถ้ามี) แล้วคลิก "เพิ่มรายการ"
2. **ทำเครื่องหมายเสร็จ**: คลิกที่ checkbox หน้ารายการ
3. **แก้ไขรายการ**: คลิกปุ่ม "แก้ไข"
4. **ลบรายการ**: คลิกปุ่ม "ลบ"
5. **กรองรายการ**: คลิกปุ่มกรองด้านบน (ทั้งหมด, ยังไม่เสร็จ, เสร็จแล้ว)

## 🔐 Security Features

- XSS Protection: ใช้ `escapeHtml()` เพื่อป้องกัน XSS attacks
- Input validation ทั้ง frontend และ backend
- Safe database queries ด้วย parameterized statements

## 📝 License

สามารถนำไปใช้งานและพัฒนาต่อได้อย่างอิสระ

---

สร้างด้วย ❤️ โดยใช้ Flask และ SQLite
