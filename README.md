# ShredSafe 🔐  
Secure Data Wiping with Controlled Usage Validation

## 📌 Overview

ShredSafe is a secure data-wiping solution designed to permanently delete sensitive files while enforcing controlled usage through backend validation.

The system implements a run-limited subscription model to prevent unauthorized distribution and misuse. It combines secure deletion techniques with license key verification and server-side validation.

---

## 🚀 Features

- 🗑️ Secure file deletion
- 🔑 License key generation & validation
- ⏳ Run-limited usage control
- 🌐 Server-side verification before execution
- 📊 Usage tracking & validation logic
- 🛡️ Protection against unauthorized sharing

---

## 🛠️ Tech Stack

**Backend:**  
- Node.js  
- Express.js  

**Database:**  
- MongoDB  

**Desktop Integration:**  
- Executable (EXE) client communicating with backend server  

**Other Tools:**  
- REST APIs  
- Git & GitHub  

---

## 🎯 Problem Statement

Sensitive files often require permanent deletion beyond simple file removal. Additionally, distributing desktop utilities without usage control can lead to unauthorized sharing and misuse.

ShredSafe addresses both issues by combining secure deletion methods with a server-validated licensing system.

---

## ⚙️ System Architecture

1. User enters a valid license key in the desktop application.
2. The EXE communicates with the backend server.
3. The server validates:
   - License authenticity  
   - Remaining run count  
4. If valid, deletion is permitted.
5. The server decrements the run count and stores updated usage data.
6. If invalid or limit exceeded, execution is blocked.

---

## 🔐 Security Considerations

- Server-side run validation to prevent client-side tampering  
- Database-stored license tracking  
- Controlled execution flow  
- Prevention of offline unlimited usage  

---

## 📈 Future Improvements

- Hardware binding for stronger license enforcement  
- Encrypted client-server communication  
- Admin dashboard for license management  
- Subscription tier support  

---

## 📄 License

This project is built for educational and portfolio purposes.
