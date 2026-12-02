import { db } from "./firebase-config.js";
import { collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const galleryContainer = document.getElementById("galleryContainer");

// יצירת חלון הגדלה פשוטה בלחיצה על תמונה
const lightbox = document.createElement("div");
lightbox.className = "lightbox-backdrop";
const lightboxImg = document.createElement("img");
lightbox.appendChild(lightboxImg);
document.body.appendChild(lightbox);

lightbox.addEventListener("click", () => {
    lightbox.classList.remove("open");
    lightboxImg.src = "";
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
                lightboxImg.src = data.imageUrl;
                lightboxImg.alt = data.fileName || "תמונה מוגדלת";
                lightbox.classList.add("open");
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