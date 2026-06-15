# 📚 คู่มือการติดตั้งและใช้งาน Git

## 🔧 การติดตั้ง Git

### Windows
1. ดาวน์โหลด Git จาก: https://git-scm.com/download/win
2. รันไฟล์ติดตั้งที่ดาวน์โหลดมา
3. ใช้ค่า default settings ทั้งหมด (กด Next ไปเรื่อยๆ)
4. เมื่อติดตั้งเสร็จ ปิดและเปิด Terminal/PowerShell ใหม่

### ตรวจสอบการติดตั้ง
```bash
git --version
```

## 🚀 เริ่มต้นใช้งาน Git กับโปรเจคนี้

### 1. ตั้งค่า Git ครั้งแรก (ถ้ายังไม่เคยตั้ง)
```bash
git config --global user.name "ชื่อของคุณ"
git config --global user.email "email@example.com"
```

### 2. สร้าง Git Repository
```bash
# ไปที่โฟลเดอร์โปรเจค
cd "c:\Users\ryuma\OneDrive\เดสก์ท็อป\Ryu port"

# สร้าง Git repository
git init
```

### 3. เพิ่มไฟล์ทั้งหมดเข้า Git
```bash
git add .
```

### 4. สร้าง Commit แรก
```bash
git commit -m "Initial commit: Todo App with SQLite"
```

## 📋 คำสั่ง Git ที่ใช้บ่อย

### ดูสถานะไฟล์
```bash
git status
```

### เพิ่มไฟล์เข้า staging
```bash
# เพิ่มไฟล์ทั้งหมด
git add .

# เพิ่มไฟล์เฉพาะ
git add ชื่อไฟล์
```

### สร้าง Commit
```bash
git commit -m "ข้อความอธิบายการเปลี่ยนแปลง"
```

### ดูประวัติ Commit
```bash
# แบบย่อ
git log --oneline

# แบบละเอียด
git log
```

### ดูความแตกต่างของไฟล์
```bash
git diff
```

### ยกเลิกการแก้ไข
```bash
# ยกเลิกการแก้ไขไฟล์ที่ยังไม่ได้ add
git checkout -- ชื่อไฟล์

# ยกเลิกการ add
git reset HEAD ชื่อไฟล์
```

## 🌿 การทำงานกับ Branch

### สร้าง Branch ใหม่
```bash
git branch ชื่อ-branch
```

### เปลี่ยน Branch
```bash
git checkout ชื่อ-branch
```

### สร้างและเปลี่ยน Branch พร้อมกัน
```bash
git checkout -b ชื่อ-branch
```

### รวม Branch
```bash
# ไปที่ branch ปลายทาง
git checkout main

# รวม branch อื่นเข้ามา
git merge ชื่อ-branch
```

### ดู Branch ทั้งหมด
```bash
git branch
```

### ลบ Branch
```bash
git branch -d ชื่อ-branch
```

## 🔄 การทำงานกับ Remote Repository (GitHub, GitLab)

### เชื่อมต่อกับ Remote Repository
```bash
git remote add origin https://github.com/username/repo-name.git
```

### Push ขึ้น Remote
```bash
# ครั้งแรก
git push -u origin main

# ครั้งต่อไป
git push
```

### Pull จาก Remote
```bash
git pull
```

### Clone Repository
```bash
git clone https://github.com/username/repo-name.git
```

## 💡 ตัวอย่างการใช้งานประจำวัน

### เมื่อเริ่มทำงานวันใหม่
```bash
git pull                    # ดึงการเปลี่ยนแปลงล่าสุด
git checkout -b feature-xyz # สร้าง branch สำหรับฟีเจอร์ใหม่
```

### เมื่อทำงานเสร็จ
```bash
git add .                               # เพิ่มไฟล์ที่แก้ไข
git commit -m "Add: เพิ่มฟีเจอร์ XYZ"  # บันทึกการเปลี่ยนแปลง
git push                                # อัปโหลดขึ้น remote
```

### รูปแบบ Commit Message ที่ดี
```
Add: เพิ่มฟีเจอร์ใหม่
Fix: แก้ไขบัค
Update: อัปเดตโค้ดหรือเนื้อหา
Remove: ลบโค้ดหรือไฟล์
Refactor: ปรับปรุงโค้ด
Docs: อัปเดตเอกสาร
Style: แก้ไข styling
Test: เพิ่มหรือแก้ไข tests
```

## 🎯 สำหรับโปรเจค Todo App นี้

### Workflow แนะนำ

1. **Branch หลัก: `main`**
   - เก็บโค้ดที่พร้อมใช้งาน

2. **Branch สำหรับพัฒนา: `develop`**
   ```bash
   git checkout -b develop
   ```

3. **Branch สำหรับฟีเจอร์ใหม่**
   ```bash
   git checkout -b feature/add-categories
   git checkout -b feature/add-priority
   ```

4. **Branch สำหรับแก้บัค**
   ```bash
   git checkout -b fix/edit-button-bug
   ```

### ตัวอย่างการทำงาน

```bash
# 1. สร้างฟีเจอร์ใหม่
git checkout -b feature/add-due-date
# ... เขียนโค้ด ...
git add .
git commit -m "Add: เพิ่มฟีเจอร์กำหนดวันที่ครบกำหนด"

# 2. รวมเข้า develop
git checkout develop
git merge feature/add-due-date

# 3. ทดสอบแล้วไม่มีปัญหา รวมเข้า main
git checkout main
git merge develop
git tag v1.1.0  # ติด tag version
```

## 🔍 เคล็ดลับ

### .gitignore
ไฟล์ที่ไม่ควร commit:
- ✅ ไฟล์ `.gitignore` ได้สร้างไว้ให้แล้ว
- ฐานข้อมูล (.db)
- Environment variables (.env)
- Dependencies (__pycache__)
- IDE settings (.vscode/)

### ดู GUI
ใช้ Git GUI tools:
- **GitHub Desktop**: https://desktop.github.com/
- **GitKraken**: https://www.gitkraken.com/
- **SourceTree**: https://www.sourcetreeapp.com/

## 📚 อ้างอิง

- Git Documentation: https://git-scm.com/doc
- GitHub Guides: https://guides.github.com/
- Git Cheat Sheet: https://education.github.com/git-cheat-sheet-education.pdf

---

Happy Coding! 🚀
