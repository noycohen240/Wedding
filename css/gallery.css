body {
    margin: 0;
    padding: 32px 20px;
    background-color: #faf8f5;
    color: #2f2a24;
    font-family: system-ui, -apple-system, sans-serif;
}

#galleryContainer {
    max-width: 1100px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 18px;
}

.gallery-item {
    background: #ffffff;
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.06);
    border: 1px solid #eee7dc;
    aspect-ratio: 4 / 3;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.gallery-item:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.1);
}

.gallery-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.gallery-status {
    grid-column: 1 / -1;
    text-align: center;
    padding: 40px 16px;
    font-size: 1rem;
    color: #6c6257;
}

/* חלון תצוגה מוגדלת בלחיצה על תמונה */
.lightbox-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(20, 18, 15, 0.88);
    display: none;
    align-items: center;
    justify-content: center;
    padding: 24px;
    z-index: 999;
}

.lightbox-backdrop.open {
    display: flex;
}

.lightbox-content {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    max-width: 94vw;
    max-height: 92vh;
    gap: 14px;
}

.lightbox-backdrop img {
    max-width: 92vw;
    max-height: 78vh;
    border-radius: 12px;
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
    object-fit: contain;
    background: #ffffff;
}

.lightbox-actions {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
}

.lightbox-download-btn {
    background-color: #f6f3ec;
    color: #2f2a24;
    border: 1px solid #d6cbb9;
    border-radius: 999px;
    padding: 10px 22px;
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
    transition: transform 0.15s ease, background-color 0.2s ease, opacity 0.2s ease;
}

.lightbox-download-btn:hover:not(:disabled) {
    background-color: #ebe4d5;
    transform: translateY(-1px);
}

.lightbox-download-btn:disabled {
    opacity: 0.7;
    cursor: default;
}

.lightbox-close {
    position: fixed;
    top: 18px;
    left: 18px;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.25);
    background: rgba(35, 31, 26, 0.75);
    color: #faf8f5;
    font-size: 22px;
    line-height: 1;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
}

.lightbox-close:hover {
    background: rgba(55, 49, 41, 0.95);
}

.lightbox-hint {
    margin: 0;
    max-width: 440px;
    text-align: center;
    font-size: 0.85rem;
    line-height: 1.45;
    color: #f0ebe1;
    background: rgba(30, 27, 23, 0.75);
    padding: 8px 14px;
    border-radius: 10px;
}

html,
body {
    max-width: 100%;
    overflow-x: hidden;
}

/* טאבלט ומסכים בינוניים */
@media (max-width: 900px) {
    .gallery-section {
        padding: 0 16px;
    }

    #galleryContainer {
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
    }
}

/* טלפונים ניידים */
@media (max-width: 600px) {
    body {
        padding-bottom: 44px;
    }

    .hero {
        padding: 42px 16px 22px;
    }

    .subtitle {
        font-size: 11px;
        letter-spacing: 2.5px;
    }

    h1 {
        font-size: 36px;
        line-height: 1.15;
    }

    .wedding-date {
        font-size: 15px;
        letter-spacing: 2px;
    }

    .divider {
        margin: 20px auto;
    }

    h2 {
        font-size: 20px;
        margin-bottom: 10px;
    }

    .description {
        font-size: 14.5px;
        padding: 0 6px;
    }

    .top-nav a {
        min-height: 40px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
    }

    .gallery-section {
        margin-top: 14px;
        padding: 0 12px;
    }

    #galleryContainer {
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
    }

    .gallery-item {
        padding: 6px;
        border-radius: 12px;
        aspect-ratio: 1 / 1;
    }

    .gallery-item:hover {
        transform: none;
    }

    .gallery-item img {
        border-radius: 8px;
    }

    .gallery-status {
        padding: 28px 16px;
        font-size: 15px;
    }

    /* חלון הגדלה בנייד */
    .lightbox-backdrop {
        padding: 16px;
    }

    .lightbox-backdrop img {
        max-width: 96vw;
        max-height: 74vh;
        padding: 5px;
        border-radius: 10px;
    }

    .lightbox-download-btn {
        padding: 10px 20px;
        font-size: 0.9rem;
    }

    .lightbox-close {
        top: 14px;
        left: 14px;
        width: 38px;
        height: 38px;
        font-size: 20px;
    }
}
