import { db } from "./firebase-config.js";
import { collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const galleryContainer = document.getElementById("galleryContainer");

// יצירת חלון תצוגה מוגדלת עם כפתור הורדה וסגירה
const lightbox = document.createElement("div");
lightbox.className = "lightbox-backdrop";
lightbox.setAttribute("role", "dialog");
lightbox.setAttribute("aria-modal", "true");

const lightboxContent = document.createElement("div");
lightboxContent.className = "lightbox-content";

const lightboxClose = document.createElement("button");
lightboxClose.type = "button";
lightboxClose.className = "lightbox-close";
lightboxClose.setAttribute("aria-label", "סגירת תצוגה");
lightboxClose.textContent = "×";

const lightboxImg = document.createElement("img");

const lightboxActions = document.createElement("div");
lightboxActions.className = "lightbox-actions";

const downloadBtn = document.createElement("button");
downloadBtn.type = "button";
downloadBtn.className = "lightbox-download-btn";
downloadBtn.textContent = "שמירת תמונה";

const lightboxHint = document.createElement("p");
lightboxHint.className = "lightbox-hint";
lightboxHint.hidden = true;

lightboxActions.appendChild(downloadBtn);
lightboxContent.appendChild(lightboxClose);
lightboxContent.appendChild(lightboxImg);
lightboxContent.appendChild(lightboxActions);
lightboxContent.appendChild(lightboxHint);
lightbox.appendChild(lightboxContent);
document.body.appendChild(lightbox);

let currentPhoto = { url: "", fileName: "wedding-photo.jpg" };

function sanitizeFileName(name, fallback = "wedding-photo.jpg") {
    if (!name || typeof name !== "string") return fallback;
    const cleaned = name.trim().replace(/[\\/:*?"<>|]+/g, "_");
    if (!cleaned) return fallback;
    return /\.(jpe?g|png|webp|gif|heic)$/i.test(cleaned) ? cleaned : `${cleaned}.jpg`;
}

function closeLightbox() {
    lightbox.classList.remove("open");
    lightboxImg.src = "";
    lightboxHint.hidden = true;
    lightboxHint.textContent = "";
    downloadBtn.disabled = false;
    downloadBtn.textContent = "שמירת תמונה";
    currentPhoto = { url: "", fileName: "wedding-photo.jpg" };
}

function openLightbox(imageUrl, fileName) {
    currentPhoto = {
        url: imageUrl,
        fileName: sanitizeFileName(fileName)
    };
    lightboxImg.src = imageUrl;
    lightboxImg.alt = fileName || "תמונה מוגדלת";
    lightboxHint.hidden = true;
    lightboxHint.textContent = "";
    downloadBtn.disabled = false;
    downloadBtn.textContent = "שמירת תמונה";
    lightbox.classList.add("open");
}

async function downloadCurrentPhoto() {
    if (!currentPhoto.url || downloadBtn.disabled) return;

    downloadBtn.disabled = true;
    downloadBtn.textContent = "מוריד תמונה...";
    lightboxHint.hidden = true;

    try {
        const response = await fetch(currentPhoto.url, { mode: "cors" });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = currentPhoto.fileName;
        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);

        downloadBtn.textContent = "נשמר!";
        setTimeout(() => {
            if (lightbox.classList.contains("open")) {
                downloadBtn.disabled = false;
                downloadBtn.textContent = "שמירת תמונה";
            }
        }, 1500);
    } catch (err) {
        console.warn("הורדה ישירה לא הושלמה, מפעיל חלופה:", err);
        // חלופה לדפדפנים/הגדרות CORS שמגבילים הורדה ישירה
        window.open(currentPhoto.url, "_blank", "noopener,noreferrer");
        lightboxHint.textContent = "אם התמונה נפתחה בכרטיסייה חדשה – לחצו עליה לחיצה ארוכה ובחרו 'שמירה בתמונות' / 'הורדת תמונה'.";
        lightboxHint.hidden = false;
        downloadBtn.disabled = false;
        downloadBtn.textContent = "שמירת תמונה";
    }
}

downloadBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    downloadCurrentPhoto();
});

lightboxClose.addEventListener("click", (e) => {
    e.stopPropagation();
    closeLightbox();
});

lightboxContent.addEventListener("click", (e) => {
    e.stopPropagation();
});

lightbox.addEventListener("click", closeLightbox);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
    }
});

async function loadGallery() {
    if (!galleryContainer) return;

    galleryContainer.innerHTML = `<p class="gallery-status">טוען תמונות...</p>`;

    try {
        const q = query(collection(db, "photos"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);

        galleryContainer.innerHTML = "";

        if (querySnapshot.empty) {
            galleryContainer.innerHTML = `<p class="gallery-status">עדיין לא הועלו תמונות.</p>`;
            return;
        }

        querySnapshot.forEach((doc) => {
            const data = doc.data();
            if (!data.imageUrl) return;

            const card = document.createElement("div");
            card.className = "gallery-item";

            const img = document.createElement("img");
            img.src = data.imageUrl;
            img.alt = data.fileName || "תמונה מהחתונה";
            img.loading = "lazy";

            card.addEventListener("click", () => {
                openLightbox(data.imageUrl, data.fileName);
            });

            card.appendChild(img);
            galleryContainer.appendChild(card);
        });
    } catch (error) {
        console.error("שגיאה בטעינת הגלריה:", error);
        galleryContainer.innerHTML = `<p class="gallery-status">לא ניתן לטעון את התמונות כרגע.</p>`;
    }
}

loadGallery();
