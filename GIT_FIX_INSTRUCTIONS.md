# วิธีแก้ไขปัญหา Git ไม่ทำงาน (Git Not Recognized)

## ปัญหา
Git ได้ถูกติดตั้งแล้วที่ `C:\Program Files\Git` แต่ไม่สามารถใช้งานได้จาก command line เพราะไม่อยู่ใน PATH

## ✅ แก้ไขแล้ว
ได้เพิ่ม Git เข้าไปใน PATH environment variable แล้ว

## 📝 วิธีใช้งาน Git ตอนนี้

### ตัวเลือกที่ 1: รีสตาร์ท PowerShell Terminal (แนะนำ)
1. ปิด PowerShell terminal ทั้งหมดใน VS Code
2. เปิด terminal ใหม่ (Ctrl + `)
3. ทดสอบด้วยคำสั่ง: `git --version`

### ตัวเลือกที่ 2: รีสตาร์ท VS Code (แนะนำที่สุด)
1. ปิด Visual Studio Code ทั้งหมด
2. เปิด VS Code ใหม่อีกครั้ง
3. เปิด terminal (Ctrl + `)
4. ทดสอบด้วยคำสั่ง: `git --version`

### ตัวเลือกที่ 3: ใช้ในทันทีโดยไม่ต้องรีสตาร์ท (ชั่วคราว)
ใช้คำสั่งนี้ใน PowerShell session ปัจจุบัน:
```powershell
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
```
แล้วทดสอบ: `git --version`

### ตัวเลือกที่ 4: ใช้ Git โดยตรงด้วย Full Path
```powershell
& "C:\Program Files\Git\cmd\git.exe" --version
```

## ✨ ผลลัพธ์ที่ได้
เมื่อทำตามขั้นตอนแล้ว คำสั่ง `git --version` จะแสดงผล:
```
git version 2.54.0.windows.1
```

## 🔍 การตรวจสอบ
หลังจากรีสตาร์ท terminal/VS Code แล้ว ให้ทดสอบคำสั่งต่อไปนี้:
- `git --version` - ดู Git version
- `git config --global user.name "Your Name"` - ตั้งค่าชื่อผู้ใช้
- `git config --global user.email "your.email@example.com"` - ตั้งค่าอีเมล

## 📌 หมายเหตุ
- PATH ได้ถูกอัพเดทถาวรแล้วใน Windows Environment Variables
- การเปลี่ยนแปลงจะมีผลกับ terminal/command prompt ใหม่ทั้งหมดที่เปิดหลังจากนี้
- ไม่จำเป็นต้องติดตั้ง Git ใหม่
