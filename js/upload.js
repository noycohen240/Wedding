import { db } from "./firebase-config.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const photoInput = document.getElementById("photoInput");
const previewContainer = document.getElementById("previewContainer");
const uploadBtn = document.getElementById("uploadBtn");
const selectedCount = document.getElementById("selectedCount");
const uploadMessage = document.getElementById("uploadMessage");

const MAX_PHOTOS = 10;
const MAX_FIRESTORE_BYTES = 750 * 1024; // מגבלה בטוחה כדי לא לחרוג ממגבלת 1MB של מסמך ב-Firestore

let selectedFiles = [];

photoInput.addEventListener("change", function () {
    selectedFiles = [];
    uploadMessage.textContent = "";
    const files = Array.from(photoInput.files);

    if (files.length > MAX_PHOTOS) {
        uploadMessage.textContent = `אפשר לבחור עד ${MAX_PHOTOS} תמונות בכל פעם`;
        photoInput.value = "";
        updatePreview();
        return;
    }

    for (const file of files) {
        if (!file.type.startsWith("image/")) continue;
        if (file.size > MAX_FIRESTORE_BYTES) {
            uploadMessage.textContent = `התמונה "${file.name}" גדולה מדי לשמירה ישירה במסד הנתונים (עד כ-750KB). בחרי תמונה קלה יותר.`;
            continue;
        }
        selectedFiles.push(file);
    }

    updatePreview();
});

function updatePreview() {
    previewContainer.innerHTML = "";

    selectedFiles.forEach((file, index) => {
        const imageURL = URL.createObjectURL(file);

        const imageBox = document.createElement("div");
        imageBox.className = "preview-item";

        const img = document.createElement("img");
        img.src = imageURL;
        img.alt = file.name || "תמונה שנבחרה";

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "×";
        removeBtn.className = "remove-btn";
        removeBtn.type = "button";

        removeBtn.addEventListener("click", function () {
            URL.revokeObjectURL(imageURL);
            selectedFiles.splice(index, 1);
            updatePreview();
        });

        imageBox.appendChild(img);
        imageBox.appendChild(removeBtn);
        previewContainer.appendChild(imageBox);
    });

    selectedCount.textContent =
        selectedFiles.length === 0
            ? "לא נבחרו תמונות"
            : `נבחרו ${selectedFiles.length} תמונות`;

    uploadBtn.disabled = selectedFiles.length === 0;
}

function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = (err) => reject(err);
        reader.readAsDataURL(file);
    });
}

uploadBtn.addEventListener("click", async function () {
    if (selectedFiles.length === 0) return;

    uploadBtn.disabled = true;
    uploadMessage.textContent = "מעלה תמונות...";

    try {
        for (let i = 0; i < selectedFiles.length; i++) {
            uploadMessage.textContent = `מעלה תמונה ${i + 1} מתוך ${selectedFiles.length}...`;
            const file = selectedFiles[i];
            const imageDataUrl = await readFileAsDataURL(file);

            await addDoc(collection(db, "photos"), {
                imageUrl: imageDataUrl,
                fileName: file.name,
                createdAt: serverTimestamp()
            });
        }

        uploadMessage.textContent = "התמונות הועלו בהצלחה! 🤍";
        selectedFiles = [];
        photoInput.value = "";
        updatePreview();
    } catch (error) {
        console.error("שגיאה בהעלאה:", error);
        uploadMessage.textContent = "שגיאה בהעלאת התמונות";
        uploadBtn.disabled = false;
    }
});