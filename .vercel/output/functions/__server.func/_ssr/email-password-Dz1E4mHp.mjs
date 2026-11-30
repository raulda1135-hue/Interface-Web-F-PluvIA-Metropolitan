//#region node_modules/.nitro/vite/services/ssr/assets/email-password-Dz1E4mHp.js
var resetLinks = /* @__PURE__ */ new Map();
var RESET_TTL_MS = 36e5;
function rememberResetToken(email, token) {
	resetLinks.set(email.trim().toLowerCase(), {
		token,
		at: Date.now()
	});
}
/** Devolve o token do último pedido deste e-mail, se ainda estiver válido. */
function readResetToken(email) {
	const key = email.trim().toLowerCase();
	const item = resetLinks.get(key);
	if (!item) return null;
	if (Date.now() - item.at > RESET_TTL_MS) {
		resetLinks.delete(key);
		return null;
	}
	return item.token;
}
var emailAndPassword = {
	enabled: true,
	minPasswordLength: 8,
	maxPasswordLength: 128,
	resetPasswordTokenExpiresIn: 3600,
	revokeSessionsOnPasswordReset: true,
	sendResetPassword: async ({ user, token }) => {
		rememberResetToken(user.email, token);
	}
};
//#endregion
export { readResetToken as n, emailAndPassword as t };
