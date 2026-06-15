# 🚀 คู่มือการติดตั้งและรันโปรเจค Todo App

## 📋 สิ่งที่ต้องเตรียม

1. **Python** (3.8 ขึ้นไป)
   - ดาวน์โหลด: https://www.python.org/downloads/
   - ติดตั้งแล้วให้เช็ค: `python --version`

2. **Git** (สำหรับจัดการ version control)
   - ดาวน์โหลด: https://git-scm.com/download/win
   - ติดตั้งแล้วให้เช็ค: `git --version`

3. **Text Editor / IDE**
   - Visual Studio Code (แนะนำ): https://code.visualstudio.com/
   - หรือ IDE อื่นๆ ที่คุณถนัด

## 🔧 ขั้นตอนการติดตั้ง

### 1. ติดตั้ง Python Dependencies

เปิด Terminal/PowerShell ในโฟลเดอร์โปรเจค แล้วรันคำสั่ง:

```bash
pip install -r requirements.txt
```

หรือถ้าใช้ `pip3`:
```bash
pip3 install -r requirements.txt
```

### 2. ตั้งค่า Git Repository (ถ้ายังไม่ได้ทำ)

```bash
# ตั้งค่าชื่อและอีเมล (ครั้งแรกเท่านั้น)
git config --global user.name "ชื่อของคุณ"
git config --global user.email "email@example.com"

# สร้าง Git repository
git init

# เพิ่มไฟล์ทั้งหมด
git add .

# สร้าง commit แรก
git commit -m "Initial commit: Todo App with SQLite"
```

## ▶️ วิธีรันโปรแกรม

### รันด้วยคำสั่งปกติ
```bash
python app.py
```

หรือ
```bash
python3 app.py
```

### เข้าใช้งานเว็บ
เปิดเว็บเบราว์เซอร์แล้วไปที่:
```
http://localhost:5000
```
หรือ
```
http://127.0.0.1:5000
```

## 📁 โครงสร้างโปรเจค

```
Ryu port/
│
├── app.py                 # Flask backend (API + Server)
├── requirements.txt       # Python dependencies
├── todo.db               # SQLite database (สร้างอัตโนมัติ)
│
├── templates/
│   └── index.html        # หน้าเว็บหลัก
│
├── static/
│   ├── style.css         # สไตล์การแสดงผล
│   └── script.js         # JavaScript สำหรับ frontend
│
├── .gitignore            # ไฟล์ที่ Git จะไม่ track
├── .env                  # Environment variables (ถ้ามี)
├── README.md             # คู่มือโปรเจค
├── GIT_GUIDE.md          # คู่มือ Git
└── SETUP.md              # คู่มือนี้
```

## 🎯 การใช้งานครั้งแรก

1. **รันโปรแกรม**
   ```bash
   python app.py
   ```

2. **เปิดเว็บเบราว์เซอร์**
   - ไปที่ `http://localhost:5000`

3. **เริ่มใช้งาน**
   - เพิ่มรายการ Todo ใหม่
   - ทำเครื่องหมายรายการที่เสร็จแล้ว
   - แก้ไขหรือลบรายการ
   - กรองรายการตามสถานะ

## 🛠️ การพัฒนาต่อ

### เพิ่มฟีเจอร์ใหม่

1. **สร้าง branch ใหม่**
   ```bash
   git checkout -b feature/ชื่อฟีเจอร์
   ```

2. **เขียนโค้ด**
   - แก้ไข `app.py` สำหรับ backend
   - แก้ไข `templates/index.html` สำหรับ HTML
   - แก้ไข `static/style.css` สำหรับ CSS
   - แก้ไข `static/script.js` สำหรับ JavaScript

3. **ทดสอบ**
   ```bash
   python app.py
   ```

4. **Commit การเปลี่ยนแปลง**
   ```bash
   git add .
   git commit -m "Add: คำอธิบายการเปลี่ยนแปลง"
   ```

5. **Merge เข้า main branch**
   ```bash
   git checkout main
   git merge feature/ชื่อฟีเจอร์
   ```

## 🐛 การแก้ไขปัญหา

### ปัญหา: Port 5000 ถูกใช้งานอยู่
**วิธีแก้:**
1. หยุดโปรแกรมที่ใช้ Port 5000
2. หรือแก้ไขไฟล์ `app.py` เปลี่ยน port:
   ```python
   app.run(debug=True, host='0.0.0.0', port=3000)
   ```

### ปัญหา: ติดตั้ง Flask ไม่ได้
**วิธีแก้:**
```bash
# อัพเกรด pip
python -m pip install --upgrade pip

# ติดตั้งใหม่
pip install Flask==3.0.0
```

### ปัญหา: ฐานข้อมูลไม่ทำงาน
**วิธีแก้:**
1. ลบไฟล์ `todo.db`
2. รันโปรแกรมใหม่ (จะสร้างฐานข้อมูลใหม่อัตโนมัติ)

### ปัญหา: Git ไม่ทำงาน
**วิธีแก้:**
1. ตรวจสอบว่าติดตั้ง Git แล้ว: `git --version`
2. ถ้ายังไม่ได้ติดตั้ง: ดาวน์โหลดจาก https://git-scm.com/
3. หลังติดตั้ง ปิดและเปิด Terminal ใหม่

## 📊 ตัวอย่างข้อมูลทดสอบ

ถ้าต้องการทดสอบ สามารถเพิ่มรายการเหล่านี้:

1. **ทำงานบ้าน** - ทำความสะอาดบ้าน ซักผ้า
2. **ซื้อของ** - ไปซูเปอร์มาร์เก็ต ซื้อของประจำสัปดาห์
3. **ออกกำลังกาย** - วิ่งออกกำลังกาย 30 นาที
4. **เรียนโปรแกรม** - เรียน Python และ Flask

## 🔒 ความปลอดภัย

### ในการใช้งานจริง (Production) ควร:

1. ปิด Debug Mode
   ```python
   app.run(debug=False, host='0.0.0.0', port=5000)
   ```

2. ใช้ HTTPS
3. เพิ่ม rate limiting
4. ใช้ environment variables สำหรับข้อมูลสำคัญ
5. เพิ่ม authentication/authorization

## 📚 เอกสารเพิ่มเติม

- **README.md** - ข้อมูลโปรเจค API documentation
- **GIT_GUIDE.md** - คู่มือการใช้ Git
- **Flask Documentation**: https://flask.palletsprojects.com/
- **SQLite Documentation**: https://www.sqlite.org/docs.html

## 💡 เคล็ดลับ

1. **ใช้ Virtual Environment**
   ```bash
   python -m venv venv
   venv\Scripts\activate    # Windows
   source venv/bin/activate # Mac/Linux
   pip install -r requirements.txt
   ```

2. **Hot Reload**
   - Flask จะรีโหลดอัตโนมัติเมื่อแก้ไขโค้ด (เมื่อ debug=True)

3. **ดูข้อมูลในฐานข้อมูล**
   ```bash
   sqlite3 todo.db
   SELECT * FROM todos;
   .exit
   ```

## ❓ ได้รับข้อผิดพลาด?

ถ้ายังมีปัญหา ลองทำตามนี้:

1. อ่าน error message ให้ดี
2. ตรวจสอบว่าติดตั้ง dependencies ครบ
3. ตรวจสอบว่ารัน Python version ที่ถูกต้อง
4. ดูว่า port ไม่ซ้ำกับโปรแกรมอื่น
5. ลองเริ่มใหม่ (restart terminal/computer)

---

สนุกกับการเขียนโค้ด! 🎉
