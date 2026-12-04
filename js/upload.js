import { db } from "./firebase-config.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const photoInput = document.getElementById("photoInput");
const previewContainer = document.getElementById("previewContainer");
const uploadBtn = document.getElementById("uploadBtn");
const selectedCount = document.getElementById("selectedCount");
const uploadMessage = document.getElementById("uploadMessage");

const MAX_PHOTOS = 10;
const MAX_FIRESTORE_BASE64_CHARS = 950_000; // בערך 710KB מקוריים - גבול בטוח מתחת ל-1MB של Firestore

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

function compressImageToDataURL(file, maxWidth = 1200, quality = 0.8) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                let width = img.width;
                let height = img.height;

                if (width > maxWidth) {
                    height = Math.round((height * maxWidth) / width);
                    width = maxWidth;
                }

                const canvas = document.createElement("canvas");
                canvas.width = width;
                canvas.height = height;

                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, width, height);

                resolve(canvas.toDataURL("image/jpeg", quality));
            };
            img.onerror = (err) => reject(err);
            img.src = event.target.result;
        };
        reader.onerror = (err) => reject(err);
        reader.readAsDataURL(file);
    });
}

uploadBtn.addEventListener("click", async function () {
    if (selectedFiles.length === 0) return;

    uploadBtn.disabled = true;
    uploadMessage.textContent = "מכווץ ומעלה תמונות...";

    try {
        for (let i = 0; i < selectedFiles.length; i++) {
            uploadMessage.textContent = `מעבד ומעלה תמונה ${i + 1} מתוך ${selectedFiles.length}...`;
            const file = selectedFiles[i];
            const compressedDataUrl = await compressImageToDataURL(file, 1200, 0.8);

            if (compressedDataUrl.length > MAX_FIRESTORE_BASE64_CHARS) {
                throw new Error(`התמונה "${file.name}" עדיין גדולה מדי גם לאחר דחיסה.`);
            }

            await addDoc(collection(db, "photos"), {
                imageUrl: compressedDataUrl,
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
        uploadMessage.textContent = error.message || "שגיאה בהעלאת התמונות";
        uploadBtn.disabled = false;
    }
});
