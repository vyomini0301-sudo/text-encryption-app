# 🔐 Text Encryption Using Cryptographic Algorithms

## 📌 Project Description
This project is a beginner-level web application that allows users to encrypt and decrypt text securely using symmetric encryption.  
The application uses **AES (Advanced Encryption Standard)** encryption with a **random salt and initialization vector (IV)** to ensure that identical inputs always produce different encrypted outputs.

This project was developed as part of an **internship task** to understand basic cryptographic concepts and secure text handling.

---

## 🛠️ Technologies Used
- HTML
- CSS
- JavaScript
- CryptoJS Library

---

## ✨ Features
- AES-based symmetric encryption
- Random salt and IV generation for every encryption
- Secure key derivation using PBKDF2
- Ensures unique encrypted output for identical inputs
- Simple and user-friendly interface

---

## ⚙️ How the Application Works

### 🔒 Encryption
1. User enters plain text and a secret key.
2. A random salt and IV are generated.
3. A cryptographic key is derived using PBKDF2.
4. The text is encrypted using AES.
5. Salt, IV, and encrypted text are combined and displayed.

### 🔓 Decryption
1. Encrypted data is split to extract salt and IV.
2. The same key is regenerated using the secret key and salt.
3. AES decryption retrieves the original text.

---

## ▶️ How to Run the Project
1. Download or clone this repository
2. Open `index.html` in any modern web browser
3. Enter text and secret key
4. Click **Encrypt** or **Decrypt**

---

## 📚 Learning Outcomes
- Understanding symmetric encryption
- Importance of salt and IV in cryptography
- Secure key generation using PBKDF2
- Hands-on experience with CryptoJS
- Frontend integration with cryptographic logic

---

## 👩‍💻 Author
Developed by *[Your Name]* as part of an internship assignment.
