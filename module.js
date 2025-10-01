function getContext(canvasId) {
    const canvas = document.querySelector(canvasId);
    const ctx = canvas.getContext("2d");

    return ctx;
}

export { getContext };

// ชนกชนม์ ลอกล้า 6712231060 วิทคอมกลุ่ม 2