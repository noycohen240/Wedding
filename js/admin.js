const ADMIN_PASSCODE = "noynisim15"; 

const lockScreen = document.getElementById("adminLockScreen");
const adminContent = document.getElementById("adminContent");
const passwordInput = document.getElementById("adminPasswordInput");
const unlockBtn = document.getElementById("adminUnlockBtn");
const lockError = document.getElementById("adminLockError");
const lockBtn = document.getElementById("adminLockBtn");

function unlockAdmin() {
    lockScreen.style.display = "none";
    adminContent.style.display = "block";
    loadAdminPhotos();
}

function lockAdmin() {
    sessionStorage.removeItem("adminUnlocked");
    adminContent.style.display = "none";
    lockScreen.style.display = "block";
    passwordInput.value = "";
    lockError.textContent = "";
}

unlockBtn?.addEventListener("click", () => {
    if (passwordInput.value === ADMIN_PASSCODE) {
        sessionStorage.setItem("adminUnlocked", "true");
        lockError.textContent = "";
        unlockAdmin();
    } else {
        lockError.textContent = "קוד הגישה שגוי";
    }
});

passwordInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        unlockBtn.click();
    }
});

lockBtn?.addEventListener("click", lockAdmin);

if (sessionStorage.getItem("adminUnlocked") === "true") {
    unlockAdmin();
}