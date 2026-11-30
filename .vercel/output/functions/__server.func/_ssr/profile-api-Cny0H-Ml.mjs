import { a as getServerFnById, i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-Dmv492Un.mjs";
import { i as getSql } from "./db-D-SMc-Mc.mjs";
import { g as safeImage } from "./domain-Hq6TPe5z.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-api-Cny0H-Ml.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function flag(value) {
	return value === true || value === "t" || value === "true" || value === 1;
}
function asIso(value) {
	if (value instanceof Date) return value.toISOString();
	if (typeof value === "string" && value) {
		const parsed = new Date(value);
		if (!Number.isNaN(parsed.getTime())) return parsed.toISOString();
	}
	return (/* @__PURE__ */ new Date()).toISOString();
}
function asRole(value) {
	if (value === "pesquisador" || value === "operador" || value === "administrador") return value;
	return "comum";
}
function asStatus(value) {
	return value === "inativo" ? "inativo" : "ativo";
}
function mapProfile(row) {
	return {
		userId: row.id_usuario,
		email: row.email,
		name: row.name,
		imageUrl: safeImage(row.url_imagem),
		institution: row.instituicao,
		role: asRole(row.tipo),
		phone: row.telefone,
		course: row.curso,
		occupation: row.cargo,
		region: row.regiao,
		language: row.idioma,
		notifyEmail: flag(row.notificar_email),
		notifyPush: flag(row.notificar_push),
		alertFrequency: row.frequencia_alerta,
		municipioId: row.id_municipio === null || row.id_municipio === void 0 ? null : Number(row.id_municipio),
		status: asStatus(row.situacao),
		linked: flag(row.vinculado),
		memberSince: asIso(row.membro_desde),
		lastAccess: asIso(row.ultimo_acesso)
	};
}
function text(value, max) {
	if (typeof value !== "string") return "";
	return value.trim().slice(0, max);
}
async function loadIdentity(userId) {
	const row = (await (await getSql())`
    select email, name, image from "user" where id = ${userId} limit 1
  `)[0];
	if (!row?.email) throw new Error("Unauthorized");
	return {
		id: userId,
		email: row.email.trim().toLowerCase(),
		name: row.name?.trim() || "Usuário",
		image: safeImage(row.image)
	};
}
async function touch(userId) {
	const rows = await (await getSql())`
    update profiles
    set ultimo_acesso = now()
    where id_usuario = ${userId}
    returning *
  `;
	return rows[0] ? mapProfile(rows[0]) : null;
}
async function findProfile(userId) {
	const sql = await getSql();
	if ((await sql`
    select * from profiles where id_usuario = ${userId} limit 1
  `)[0]) return touch(userId);
	const identity = await loadIdentity(userId);
	const email = identity.email;
	const byEmail = await sql`
    select * from profiles
    where lower(email) = ${email}
    order by vinculado desc, ultimo_acesso desc
    limit 1
  `;
	if (!byEmail[0]) return null;
	const keptId = byEmail[0].id_usuario;
	if (keptId !== userId) {
		await sql`update emergency_activations set id_usuario = ${userId} where id_usuario = ${keptId}`;
		await sql`
      update profiles
      set id_usuario = ${userId},
          email = ${email},
          vinculado = true,
          url_imagem = coalesce(url_imagem, ${identity.image}),
          ultimo_acesso = now()
      where id_usuario = ${keptId}
    `;
	}
	await dropOtherEmails(email, userId);
	return touch(userId);
}
async function requireActive(userId) {
	const profile = await findProfile(userId);
	if (!profile || !profile.linked) throw new Error("Unauthorized");
	if (profile.status !== "ativo") throw new Error("Conta inativa");
	return profile;
}
async function requireAdmin(userId) {
	const profile = await requireActive(userId);
	if (profile.role !== "administrador") throw new Error("Acesso negado");
	return profile;
}
var resolveEntry = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("1668abb8305b2ea1f7dcf38da3d6e391f80900266f7632503a7f69d87fc5745f"));
var acceptConsent = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("b7a5429b450126a4798a6784f7c0ebeeab562bf7fdedbcc8f7966120a6b39248"));
var getMyProfile = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("069c3d09cb2f13bad2c228cac91417d3e3beca8d2800bf433e2ccce53e3c5594"));
var updateMyProfile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	if (!input || typeof input !== "object") throw new Error("Dados inválidos");
	return input;
}).handler(createSsrRpc("54ce931d1ae8d5236e4f7d3be8fad2d6ca76d3da32a08903773fa5b742434257"));
var refreshPhoto = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("dad1bde3671f0a3d23cea84b7447fe49064d5a539116d68e8cdc4052d7c63d4a"));
var replaceMyPhoto = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const imageUrl = parseImage(input?.imageUrl);
	if (!imageUrl) throw new Error("Envie a foto de perfil.");
	return { imageUrl };
}).handler(createSsrRpc("5ea9db91aa32d441d5f0026ff021d6142757951150f23f152613a745bd784c99"));
var ROLES = /* @__PURE__ */ new Set([
	"comum",
	"pesquisador",
	"operador",
	"administrador"
]);
var ACTIVITIES = /* @__PURE__ */ new Set([
	"super_ativo",
	"ativo",
	"dormente",
	"inativo"
]);
var listUsers = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const raw = input ?? {};
	const role = raw.role && (raw.role === "todos" || ROLES.has(raw.role)) ? raw.role : "todos";
	const activity = raw.activity && (raw.activity === "todos" || ACTIVITIES.has(raw.activity)) ? raw.activity : "todos";
	const page = Number.isFinite(raw.page) ? Math.max(1, Math.floor(Number(raw.page))) : 1;
	return {
		q: text(raw.q, 80),
		role,
		activity,
		page
	};
}).handler(createSsrRpc("21d98249cd97d149c72f0ce3b5c6332fef15c209a63c8ff4909ce24d1fca0d34"));
var createUser = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const raw = input ?? {};
	const email = text(raw.email, 160).toLowerCase();
	const name = text(raw.name, 120);
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("E-mail inválido");
	if (name.length < 2) throw new Error("Informe o nome completo");
	const imageUrl = parseImage(raw.imageUrl);
	if (!imageUrl) throw new Error("Envie a foto de perfil.");
	return {
		name,
		email,
		institution: text(raw.institution, 160),
		imageUrl
	};
}).handler(createSsrRpc("3619f9523bdb911676e543d34648fae6b87c32841207b574eebe5fe824e9b16d"));
function parseImage(value) {
	if (value === void 0) return void 0;
	if (value === null || value === "") return null;
	if (typeof value !== "string") throw new Error("Envie uma imagem.");
	const match = /^data:image\/(png|jpeg|jpg);base64,([A-Za-z0-9+/=\s]+)$/i.exec(value.trim());
	if (!match) throw new Error("Use um arquivo JPG ou PNG.");
	const payload = match[2].replace(/\s/g, "");
	const pad = payload.endsWith("==") ? 2 : payload.endsWith("=") ? 1 : 0;
	const bytes = Math.floor(payload.length * 3 / 4) - pad;
	if (bytes < 10240) throw new Error("A imagem deve ter no mínimo 10 KB.");
	if (bytes > 5242880) throw new Error("A imagem deve ter no máximo 5 MB.");
	const raw = Buffer.from(payload, "base64");
	const kind = match[1].toLowerCase() === "png" ? "png" : "jpeg";
	const size = measureImage(raw, kind);
	if (!size || size.width !== size.height) throw new Error("A imagem deve ter proporção 1 × 1.");
	return `data:image/${kind === "png" ? "png" : "jpeg"};base64,${payload}`;
}
function measureImage(raw, kind) {
	if (kind === "png") {
		if (raw.length < 24 || raw[0] !== 137 || raw.toString("ascii", 1, 4) !== "PNG") return null;
		return {
			width: raw.readUInt32BE(16),
			height: raw.readUInt32BE(20)
		};
	}
	if (raw.length < 4 || raw[0] !== 255 || raw[1] !== 216) return null;
	let offset = 2;
	while (offset + 8 < raw.length) {
		if (raw[offset] !== 255) return null;
		const marker = raw[offset + 1] ?? 0;
		if (marker === 216 || marker === 217) {
			offset += 2;
			continue;
		}
		if (marker >= 208 && marker <= 215) {
			offset += 2;
			continue;
		}
		const length = raw.readUInt16BE(offset + 2);
		if (length < 2 || offset + 2 + length > raw.length) return null;
		if (marker === 192 || marker === 193 || marker === 194) return {
			width: raw.readUInt16BE(offset + 7),
			height: raw.readUInt16BE(offset + 5)
		};
		offset += 2 + length;
	}
	return null;
}
var updateUser = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const raw = input ?? {};
	const userId = text(raw.userId, 200);
	if (!userId) throw new Error("Usuário inválido");
	if (raw.role && !ROLES.has(raw.role)) throw new Error("Papel inválido");
	return {
		userId,
		name: raw.name,
		institution: raw.institution,
		phone: raw.phone,
		course: raw.course,
		occupation: raw.occupation,
		region: raw.region,
		language: raw.language,
		role: raw.role,
		imageUrl: parseImage(raw.imageUrl)
	};
}).handler(createSsrRpc("adbb0de87fccbcdea814b9f51171fb90a8b43d55720bc009723476be2216442e"));
async function dropOtherEmails(email, keepUserId) {
	const sql = await getSql();
	const extras = await sql`
    select id_usuario from profiles
    where lower(email) = ${email} and id_usuario <> ${keepUserId}
  `;
	for (const extra of extras) {
		await sql`delete from emergency_activations where id_usuario = ${extra.id_usuario}`;
		await sql`delete from profiles where id_usuario = ${extra.id_usuario}`;
	}
}
var changeUserRole = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const raw = input ?? {};
	const userId = text(raw.userId, 200);
	if (!userId) throw new Error("Usuário inválido");
	if (typeof raw.role !== "string" || !ROLES.has(raw.role)) throw new Error("Papel inválido");
	return {
		userId,
		role: raw.role
	};
}).handler(createSsrRpc("bd4937abd711561e4aea1bf203bf71de453e3f229500beb2ee8d0a7f5a9854a4"));
var getManagedUser = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const userId = text(input?.userId, 200);
	if (!userId) throw new Error("Usuário inválido");
	return { userId };
}).handler(createSsrRpc("42d88f88c55b117304021508f568b04421fe0d4f44dbb59e6885dc87062e48cf"));
var deleteUser = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const userId = text(input?.userId, 200);
	if (!userId) throw new Error("Usuário inválido");
	return { userId };
}).handler(createSsrRpc("3c8619f937ec6f50a96cc54f2db9110c339307fd01a8b355d6ecd1d7425ee2af"));
var latestActivation = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("3e41553b4cc1858ae33126c8b8891993359d8c911d4769b83388725c5736608c"));
var activateEmergency = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("144f74529c52657b954dbf76e4fa19747ea59e05ad1393588ef222b356bdc149"));
var databaseSummary = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("1cef79f16956f44dbc6eb4c6c656b924d424a2d66a9dcf19d00362b3c3ac2be4"));
//#endregion
export { updateMyProfile as _, createUser as a, getManagedUser as c, listUsers as d, refreshPhoto as f, resolveEntry as g, requireAdmin as h, createSsrRpc as i, getMyProfile as l, requireActive as m, activateEmergency as n, databaseSummary as o, replaceMyPhoto as p, changeUserRole as r, deleteUser as s, acceptConsent as t, latestActivation as u, updateUser as v };
