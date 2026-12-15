// Logika halaman login dan pemilihan paket Perpus.org

document.addEventListener("DOMContentLoaded", function () {
    initLoginForm();
    initPackageSelection();
});

function initLoginForm() {
    const loginForm = document.getElementById("loginForm");
    if (!loginForm) return;

    const emailInput = document.getElementById("loginEmail");
    const passwordInput = document.getElementById("loginPassword");
    const rememberMe = document.getElementById("rememberMe");
    const feedback = document.getElementById("loginFeedback");
    const togglePassword = document.getElementById("togglePassword");
    const forgotPassword = document.getElementById("forgotPassword");
    const strengthBar = document.getElementById("strengthBar");
    const strengthText = document.getElementById("strengthText");
    const profile = document.getElementById("accountProfile");
    const profileEmail = document.getElementById("profileEmail");
    const logoutButton = document.getElementById("logoutButton");

    function showMessage(message, type) {
        if (!feedback) return;
        feedback.textContent = message;
        feedback.className = "account-feedback " + type;
    }

    function checkLoginStatus() {
        const storedUser = localStorage.getItem("perpusUser");

        if (storedUser) {
            try {
                const user = JSON.parse(storedUser);
                if (user.loggedIn && user.email) {
                    loginForm.hidden = true;
                    if (profile) profile.hidden = false;
                    if (profileEmail) profileEmail.textContent = user.email;
                    return;
                }
            } catch (error) {
                localStorage.removeItem("perpusUser");
            }
        }

        loginForm.hidden = false;
        if (profile) profile.hidden = true;
    }

    // Muat email tersimpan bila sebelumnya dicentang
    const savedEmail = localStorage.getItem("perpusRememberEmail");
    if (savedEmail && emailInput) {
        emailInput.value = savedEmail;
        if (rememberMe) rememberMe.checked = true;
    }

    checkLoginStatus();

    // Tampilkan / sembunyikan password
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener("click", function () {
            const isHidden = passwordInput.type === "password";
            passwordInput.type = isHidden ? "text" : "password";
            togglePassword.textContent = isHidden ? "Sembunyikan" : "Lihat";
        });
    }

    // Indikator kekuatan password
    if (passwordInput && strengthBar && strengthText) {
        const levels = [
            { text: "Belum diisi", width: "0%", color: "transparent" },
            { text: "Lemah", width: "20%", color: "#e74c3c" },
            { text: "Cukup", width: "40%", color: "#e67e22" },
            { text: "Sedang", width: "60%", color: "#f1c40f" },
            { text: "Kuat", width: "80%", color: "#2ecc71" },
            { text: "Sangat kuat", width: "100%", color: "#16a085" }
        ];

        passwordInput.addEventListener("input", function () {
            const password = passwordInput.value;
            let score = 0;

            if (password.length >= 6) score++;
            if (password.length >= 10) score++;
            if (/[A-Z]/.test(password)) score++;
            if (/[0-9]/.test(password)) score++;
            if (/[^A-Za-z0-9]/.test(password)) score++;

            const level = levels[score];
            strengthBar.style.width = level.width;
            strengthBar.style.backgroundColor = level.color;
            strengthText.textContent = level.text;
        });
    }

    // Proses login demo
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        if (!emailInput.checkValidity()) {
            showMessage("Format email tidak valid.", "error");
            emailInput.focus();
            return;
        }

        if (password.length < 6) {
            showMessage("Password minimal 6 karakter.", "error");
            passwordInput.focus();
            return;
        }

        if (rememberMe && rememberMe.checked) {
            localStorage.setItem("perpusRememberEmail", email);
        } else {
            localStorage.removeItem("perpusRememberEmail");
        }

        const user = {
            email: email,
            loggedIn: true,
            loginTime: new Date().toISOString()
        };

        localStorage.setItem("perpusUser", JSON.stringify(user));
        showMessage("Login berhasil! Selamat datang.", "success");
        checkLoginStatus();
    });

    // Simulasi lupa password
    if (forgotPassword) {
        forgotPassword.addEventListener("click", function () {
            const email = emailInput.value.trim();

            if (!email || !emailInput.checkValidity()) {
                showMessage("Masukkan email terlebih dahulu.", "error");
                emailInput.focus();
                return;
            }

            showMessage(
                "Simulasi: permintaan pemulihan untuk " + email + " dicatat. Fitur email pemulihan memerlukan server.",
                "success"
            );
        });
    }

    // Logout
    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            localStorage.removeItem("perpusUser");
            if (passwordInput) passwordInput.value = "";
            if (strengthBar) strengthBar.style.width = "0%";
            if (strengthText) strengthText.textContent = "Kekuatan password";

            checkLoginStatus();
            showMessage("Kamu berhasil keluar dari akun.", "success");
        });
    }
}

function initPackageSelection() {
    const buttons = document.querySelectorAll(".choose-package");
    const feedback = document.getElementById("packageFeedback");
    if (!buttons.length) return;

    function applySelectedPackage(selectedName) {
        buttons.forEach(function (button) {
            const card = button.closest(".package-card");
            const isSelected = button.dataset.package === selectedName;
            if (card) {
                card.classList.toggle("selected", isSelected);
            }
            button.textContent = isSelected
                ? "✓ Paket " + button.dataset.package + " Aktif"
                : "Pilih Paket " + button.dataset.package;
        });

        if (feedback && selectedName) {
            feedback.textContent = "Paket " + selectedName + " dipilih (simulasi demo tersimpan di browser).";
            feedback.className = "account-feedback success";
        }
    }

    const savedPackage = localStorage.getItem("perpusPackage");
    if (savedPackage) {
        applySelectedPackage(savedPackage);
    }

    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            const packageName = button.dataset.package;
            localStorage.setItem("perpusPackage", packageName);
            applySelectedPackage(packageName);
        });
    });
}
