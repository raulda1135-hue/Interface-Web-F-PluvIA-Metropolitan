import { r as createServerFn } from "./ssr.mjs";
import { n as readResetToken } from "./email-password-Dz1E4mHp.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reset-link-DZfrRnm9.js
function emailOf(input) {
	const raw = typeof input === "string" ? input : input?.email;
	if (typeof raw !== "string") throw new Error("Informe o e-mail");
	const value = raw.trim().toLowerCase();
	if (!value.includes("@") || value.length > 200) throw new Error("E-mail inválido");
	return value;
}
/** Lê o token gerado pelo pedido de recuperação feito agora nesta instância. */
var readPasswordReset_createServerFn_handler = createServerRpc({
	id: "480b213167fec0ad68854da6f20bf1f5faeef1ae63da9bfb681be9e9626bdf08",
	name: "readPasswordReset",
	filename: "src/lib/auth/reset-link.ts"
}, (opts) => readPasswordReset.__executeServer(opts));
var readPasswordReset = createServerFn({ method: "POST" }).validator(emailOf).handler(readPasswordReset_createServerFn_handler, async ({ data }) => ({ token: readResetToken(data) }));
//#endregion
export { readPasswordReset_createServerFn_handler };
