// Encrypt Function
function encryptText() {
    const text = document.getElementById("plainText").value;
    const password = document.getElementById("secretKey").value;

    if (!text || !password) {
        alert("Please enter text and secret key");
        return;
    }

    // Generate random salt and IV
    const salt = CryptoJS.lib.WordArray.random(16);
    const iv = CryptoJS.lib.WordArray.random(16);

    // Generate key using PBKDF2
    const key = CryptoJS.PBKDF2(password, salt, {
        keySize: 256 / 32,
        iterations: 1000
    });

    // Encrypt text
    const encrypted = CryptoJS.AES.encrypt(text, key, { iv: iv });

    // Combine salt + iv + ciphertext
    const encryptedData =
        salt.toString() + ":" +
        iv.toString() + ":" +
        encrypted.toString();

    document.getElementById("result").value = encryptedData;
}

// Decrypt Function
function decryptText() {
    const encryptedData = document.getElementById("plainText").value;
    const password = document.getElementById("secretKey").value;

    if (!encryptedData || !password) {
        alert("Please enter encrypted text and secret key");
        return;
    }

    try {
        // Split salt, iv, ciphertext
        const parts = encryptedData.split(":");
        const salt = CryptoJS.enc.Hex.parse(parts[0]);
        const iv = CryptoJS.enc.Hex.parse(parts[1]);
        const ciphertext = parts[2];

        // Regenerate key
        const key = CryptoJS.PBKDF2(password, salt, {
            keySize: 256 / 32,
            iterations: 1000
        });

        // Decrypt
        const decrypted = CryptoJS.AES.decrypt(ciphertext, key, { iv: iv });
        const originalText = decrypted.toString(CryptoJS.enc.Utf8);

        document.getElementById("result").value = originalText || "Wrong key!";
    } catch (error) {
        alert("Decryption failed!");
    }
}
