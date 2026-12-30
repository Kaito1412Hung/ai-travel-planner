const MAX_SIDE = 1920;

/** Thu ảnh còn tối đa 1920px mỗi chiều, đổi sang JPEG. Ảnh 8MB trong điện thoại còn khoảng 700KB */
export async function shrinkPhoto(file: Blob) {
  const photo = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(photo.width, photo.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(photo.width * scale);
  canvas.height = Math.round(photo.height * scale);
  const pen = canvas.getContext("2d")!;
  pen.fillStyle = "white"; // JPEG không có nền trong suốt
  pen.fillRect(0, 0, canvas.width, canvas.height);
  pen.drawImage(photo, 0, 0, canvas.width, canvas.height);
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("toBlob"))),
      "image/jpeg",
      0.85,
    ),
  );
}
