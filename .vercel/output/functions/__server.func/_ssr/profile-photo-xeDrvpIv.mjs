//#region node_modules/.nitro/vite/services/ssr/assets/profile-photo-xeDrvpIv.js
var PHOTO_HINT = "JPG ou PNG, proporção 1 × 1, entre 10 KB e 5 MB.";
var MIN_BYTES = 10240;
var MAX_BYTES = 5242880;
function readProfilePhoto(file) {
	const name = file.name.toLowerCase();
	const typeOk = file.type === "image/jpeg" || file.type === "image/png";
	if (!/\.(jpe?g|png)$/.test(name) || !typeOk) return Promise.reject(/* @__PURE__ */ new Error("Use um arquivo JPG ou PNG."));
	if (file.size < MIN_BYTES) return Promise.reject(/* @__PURE__ */ new Error("A imagem deve ter no mínimo 10 KB."));
	if (file.size > MAX_BYTES) return Promise.reject(/* @__PURE__ */ new Error("A imagem deve ter no máximo 5 MB."));
	return new Promise((resolve, reject) => {
		const url = URL.createObjectURL(file);
		const image = new Image();
		image.onload = () => {
			URL.revokeObjectURL(url);
			if (image.naturalWidth !== image.naturalHeight) {
				reject(/* @__PURE__ */ new Error("A imagem deve ter proporção 1 × 1."));
				return;
			}
			const reader = new FileReader();
			reader.onload = () => {
				const result = reader.result;
				if (typeof result !== "string" || !result.startsWith("data:image/")) {
					reject(/* @__PURE__ */ new Error("Não foi possível ler a imagem."));
					return;
				}
				resolve(result);
			};
			reader.onerror = () => reject(/* @__PURE__ */ new Error("Não foi possível ler a imagem."));
			reader.readAsDataURL(file);
		};
		image.onerror = () => {
			URL.revokeObjectURL(url);
			reject(/* @__PURE__ */ new Error("Não foi possível ler a imagem."));
		};
		image.src = url;
	});
}
//#endregion
export { readProfilePhoto as n, PHOTO_HINT as t };
