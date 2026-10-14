import { i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { r as getSql } from "./db-BRdtk_3e.mjs";
import { _ as safeImage, a as FREQUENCY_OPTIONS, f as authMiddleware, l as REGION_OPTIONS, m as destinationFor, p as classifyEmail, s as LANGUAGE_OPTIONS, t as ADMIN_EMAIL } from "./domain-CAqnjKhR.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-api-BQhuI5Gs.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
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
	if (value === "pesquisador" || value === "administrador") return value;
	return "comum";
}
function asStatus(value) {
	return value === "inativo" ? "inativo" : "ativo";
}
function mapProfile(row) {
	return {
		userId: row.user_id,
		email: row.email,
		name: row.name,
		imageUrl: safeImage(row.image_url),
		institution: row.institution,
		role: asRole(row.role),
		phone: row.phone,
		course: row.course,
		occupation: row.occupation,
		region: row.region,
		language: row.language,
		notifyEmail: flag(row.notify_email),
		notifyPush: flag(row.notify_push),
		alertFrequency: row.alert_frequency,
		status: asStatus(row.status),
		linked: flag(row.linked),
		memberSince: asIso(row.member_since),
		lastAccess: asIso(row.last_access)
	};
}
function optionalBool(value, fallback) {
	if (value === void 0) return fallback;
	if (typeof value !== "boolean") throw new Error("Valor inválido");
	return value;
}
function text(value, max) {
	if (typeof value !== "string") return "";
	return value.trim().slice(0, max);
}
function isUniqueViolation(error) {
	const candidate = error;
	return candidate?.code === "23505" || /unique/i.test(candidate?.message ?? "");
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
    set last_access = now()
    where user_id = ${userId}
    returning *
  `;
	return rows[0] ? mapProfile(rows[0]) : null;
}
async function findProfile(userId) {
	const sql = await getSql();
	if ((await sql`
    select * from profiles where user_id = ${userId} limit 1
  `)[0]) return touch(userId);
	const identity = await loadIdentity(userId);
	const invited = await sql`
    update profiles
    set user_id = ${userId},
        linked = true,
        image_url = coalesce(${identity.image}, image_url),
        last_access = now()
    where email = ${identity.email} and linked = false
    returning *
  `;
	return invited[0] ? mapProfile(invited[0]) : null;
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
var resolveEntry_createServerFn_handler = createServerRpc({
	id: "1668abb8305b2ea1f7dcf38da3d6e391f80900266f7632503a7f69d87fc5745f",
	name: "resolveEntry",
	filename: "src/lib/profile-api.ts"
}, (opts) => resolveEntry.__executeServer(opts));
var resolveEntry = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(resolveEntry_createServerFn_handler, async ({ context }) => {
	const profile = await findProfile(context.userId);
	if (!profile) {
		const identity = await loadIdentity(context.userId);
		const classified = classifyEmail(identity.email);
		return {
			kind: "consent",
			preview: {
				name: identity.name,
				email: identity.email,
				imageUrl: identity.image,
				institution: classified.institution,
				role: classified.role
			}
		};
	}
	if (profile.status !== "ativo") return { kind: "blocked" };
	return {
		kind: "go",
		to: destinationFor(profile.role)
	};
});
var acceptConsent_createServerFn_handler = createServerRpc({
	id: "b7a5429b450126a4798a6784f7c0ebeeab562bf7fdedbcc8f7966120a6b39248",
	name: "acceptConsent",
	filename: "src/lib/profile-api.ts"
}, (opts) => acceptConsent.__executeServer(opts));
var acceptConsent = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(acceptConsent_createServerFn_handler, async ({ context }) => {
	const existing = await findProfile(context.userId);
	if (existing) {
		if (existing.status !== "ativo") return { outcome: "blocked" };
		return {
			outcome: "existing",
			to: destinationFor(existing.role)
		};
	}
	const identity = await loadIdentity(context.userId);
	const classified = classifyEmail(identity.email);
	await (await getSql())`
      insert into profiles (
        user_id, email, name, image_url, institution, role, linked, status
      ) values (
        ${context.userId},
        ${identity.email},
        ${identity.name},
        ${identity.image},
        ${classified.institution},
        ${classified.role},
        true,
        'ativo'
      )
    `;
	return { outcome: "created" };
});
var getMyProfile_createServerFn_handler = createServerRpc({
	id: "069c3d09cb2f13bad2c228cac91417d3e3beca8d2800bf433e2ccce53e3c5594",
	name: "getMyProfile",
	filename: "src/lib/profile-api.ts"
}, (opts) => getMyProfile.__executeServer(opts));
var getMyProfile = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getMyProfile_createServerFn_handler, async ({ context }) => findProfile(context.userId));
function applyPatch(current, patch) {
	const region = patch.region ?? current.region;
	const language = patch.language ?? current.language;
	const alertFrequency = patch.alertFrequency ?? current.alertFrequency;
	if (!REGION_OPTIONS.includes(region)) throw new Error("Região inválida");
	if (!LANGUAGE_OPTIONS.includes(language)) throw new Error("Idioma inválido");
	if (!FREQUENCY_OPTIONS.includes(alertFrequency)) throw new Error("Frequência inválida");
	const name = patch.name !== void 0 ? text(patch.name, 120) : current.name;
	if (name.length < 2) throw new Error("Informe o nome completo");
	return {
		...current,
		name,
		phone: patch.phone !== void 0 ? text(patch.phone, 40) : current.phone,
		institution: patch.institution !== void 0 ? text(patch.institution, 160) : current.institution,
		course: patch.course !== void 0 ? text(patch.course, 120) : current.course,
		occupation: patch.occupation !== void 0 ? text(patch.occupation, 80) : current.occupation,
		region,
		language,
		notifyEmail: optionalBool(patch.notifyEmail, current.notifyEmail),
		notifyPush: optionalBool(patch.notifyPush, current.notifyPush),
		alertFrequency
	};
}
async function writeProfile(next) {
	const rows = await (await getSql())`
    update profiles set
      name = ${next.name},
      phone = ${next.phone},
      institution = ${next.institution},
      course = ${next.course},
      occupation = ${next.occupation},
      region = ${next.region},
      language = ${next.language},
      notify_email = ${next.notifyEmail},
      notify_push = ${next.notifyPush},
      alert_frequency = ${next.alertFrequency},
      role = ${next.role},
      status = ${next.status},
      image_url = ${next.imageUrl},
      last_access = now()
    where user_id = ${next.userId}
    returning *
  `;
	if (!rows[0]) throw new Error("Usuário não encontrado");
	return mapProfile(rows[0]);
}
var updateMyProfile_createServerFn_handler = createServerRpc({
	id: "54ce931d1ae8d5236e4f7d3be8fad2d6ca76d3da32a08903773fa5b742434257",
	name: "updateMyProfile",
	filename: "src/lib/profile-api.ts"
}, (opts) => updateMyProfile.__executeServer(opts));
var updateMyProfile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	if (!input || typeof input !== "object") throw new Error("Dados inválidos");
	return input;
}).handler(updateMyProfile_createServerFn_handler, async ({ context, data }) => {
	return writeProfile(applyPatch(await requireActive(context.userId), data));
});
var refreshPhoto_createServerFn_handler = createServerRpc({
	id: "dad1bde3671f0a3d23cea84b7447fe49064d5a539116d68e8cdc4052d7c63d4a",
	name: "refreshPhoto",
	filename: "src/lib/profile-api.ts"
}, (opts) => refreshPhoto.__executeServer(opts));
var refreshPhoto = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(refreshPhoto_createServerFn_handler, async ({ context }) => {
	const current = await requireActive(context.userId);
	const identity = await loadIdentity(context.userId);
	return writeProfile({
		...current,
		imageUrl: identity.image
	});
});
var ROLES = /* @__PURE__ */ new Set([
	"comum",
	"pesquisador",
	"administrador"
]);
var listUsers_createServerFn_handler = createServerRpc({
	id: "21d98249cd97d149c72f0ce3b5c6332fef15c209a63c8ff4909ce24d1fca0d34",
	name: "listUsers",
	filename: "src/lib/profile-api.ts"
}, (opts) => listUsers.__executeServer(opts));
var listUsers = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const raw = input ?? {};
	const role = raw.role && (raw.role === "todos" || ROLES.has(raw.role)) ? raw.role : "todos";
	const status = raw.status === "ativo" || raw.status === "inativo" || raw.status === "todos" ? raw.status : "todos";
	const page = Number.isFinite(raw.page) ? Math.max(1, Math.floor(Number(raw.page))) : 1;
	return {
		q: text(raw.q, 80),
		role,
		status,
		page
	};
}).handler(listUsers_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	const sql = await getSql();
	const like = `%${data.q.replace(/[\\%_]/g, (char) => `\\${char}`)}%`;
	const totalRows = await sql`
      select count(*)::int as n from profiles
      where (name ilike ${like} escape '\\' or email ilike ${like} escape '\\' or institution ilike ${like} escape '\\')
        and (${data.role} = 'todos' or role = ${data.role})
        and (${data.status} = 'todos' or status = ${data.status})
    `;
	const offset = (data.page - 1) * 10;
	const rows = await sql`
      select * from profiles
      where (name ilike ${like} escape '\\' or email ilike ${like} escape '\\' or institution ilike ${like} escape '\\')
        and (${data.role} = 'todos' or role = ${data.role})
        and (${data.status} = 'todos' or status = ${data.status})
      order by last_access desc
      limit ${10} offset ${offset}
    `;
	const grouped = await sql`
      select role, count(*)::int as n from profiles group by role
    `;
	const counts = {
		todos: 0,
		comum: 0,
		pesquisador: 0,
		administrador: 0
	};
	for (const group of grouped) {
		const n = Number(group.n) || 0;
		counts.todos += n;
		if (group.role === "comum" || group.role === "pesquisador" || group.role === "administrador") counts[group.role] = n;
	}
	return {
		rows: rows.map(mapProfile),
		total: Number(totalRows[0]?.n ?? 0),
		page: data.page,
		pageSize: 10,
		counts
	};
});
var createUser_createServerFn_handler = createServerRpc({
	id: "3619f9523bdb911676e543d34648fae6b87c32841207b574eebe5fe824e9b16d",
	name: "createUser",
	filename: "src/lib/profile-api.ts"
}, (opts) => createUser.__executeServer(opts));
var createUser = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const raw = input ?? {};
	const email = text(raw.email, 160).toLowerCase();
	const name = text(raw.name, 120);
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("E-mail inválido");
	if (name.length < 2) throw new Error("Informe o nome completo");
	return {
		name,
		email,
		institution: text(raw.institution, 160)
	};
}).handler(createUser_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	const classified = classifyEmail(data.email);
	const institution = data.institution || classified.institution;
	const sql = await getSql();
	try {
		return mapProfile((await sql`
        insert into profiles (
          user_id, email, name, institution, role, linked, status
        ) values (
          ${`invite_${crypto.randomUUID()}`},
          ${data.email},
          ${data.name},
          ${institution},
          ${classified.role},
          false,
          'ativo'
        )
        returning *
      `)[0]);
	} catch (error) {
		if (isUniqueViolation(error)) throw new Error("Já existe um usuário com este e-mail.");
		throw error;
	}
});
var updateUser_createServerFn_handler = createServerRpc({
	id: "adbb0de87fccbcdea814b9f51171fb90a8b43d55720bc009723476be2216442e",
	name: "updateUser",
	filename: "src/lib/profile-api.ts"
}, (opts) => updateUser.__executeServer(opts));
var updateUser = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const raw = input ?? {};
	const userId = text(raw.userId, 200);
	if (!userId) throw new Error("Usuário inválido");
	if (raw.role && !ROLES.has(raw.role)) throw new Error("Papel inválido");
	if (raw.status && raw.status !== "ativo" && raw.status !== "inativo") throw new Error("Status inválido");
	return {
		userId,
		name: raw.name,
		institution: raw.institution,
		phone: raw.phone,
		course: raw.course,
		occupation: raw.occupation,
		role: raw.role,
		status: raw.status
	};
}).handler(updateUser_createServerFn_handler, async ({ context, data }) => {
	const admin = await requireAdmin(context.userId);
	const rows = await (await getSql())`
      select * from profiles where user_id = ${data.userId} limit 1
    `;
	const target = rows[0] ? mapProfile(rows[0]) : null;
	if (!target) throw new Error("Usuário não encontrado");
	const lockedAdmin = target.email === ADMIN_EMAIL;
	let role = data.role ?? target.role;
	let status = data.status ?? target.status;
	if (lockedAdmin) {
		role = "administrador";
		status = "ativo";
	} else if (role === "administrador") throw new Error("Só o e-mail designado pode ser administrador.");
	if (target.userId === admin.userId) {
		role = admin.role;
		status = "ativo";
	}
	return writeProfile({
		...applyPatch(target, {
			name: data.name,
			institution: data.institution,
			phone: data.phone,
			course: data.course,
			occupation: data.occupation
		}),
		role,
		status
	});
});
async function readLatest() {
	const row = (await (await getSql())`
    select actor_name, level, note, created_at
    from emergency_activations
    order by created_at desc
    limit 1
  `)[0];
	if (!row) return null;
	return {
		at: asIso(row.created_at),
		actorName: row.actor_name,
		level: row.level,
		note: row.note
	};
}
var latestActivation_createServerFn_handler = createServerRpc({
	id: "3e41553b4cc1858ae33126c8b8891993359d8c911d4769b83388725c5736608c",
	name: "latestActivation",
	filename: "src/lib/profile-api.ts"
}, (opts) => latestActivation.__executeServer(opts));
var latestActivation = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(latestActivation_createServerFn_handler, async ({ context }) => {
	await requireActive(context.userId);
	return readLatest();
});
var activateEmergency_createServerFn_handler = createServerRpc({
	id: "144f74529c52657b954dbf76e4fa19747ea59e05ad1393588ef222b356bdc149",
	name: "activateEmergency",
	filename: "src/lib/profile-api.ts"
}, (opts) => activateEmergency.__executeServer(opts));
var activateEmergency = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(activateEmergency_createServerFn_handler, async ({ context }) => {
	const profile = await requireActive(context.userId);
	const current = await readLatest();
	if (current && Date.now() - new Date(current.at).getTime() < 6e4) return current;
	const row = (await (await getSql())`
      insert into emergency_activations (user_id, actor_name, level, note)
      values (
        ${context.userId},
        ${profile.name},
        'Alto',
        'Protocolos de emergência acionados para a RMF'
      )
      returning actor_name, level, note, created_at
    `)[0];
	return {
		at: asIso(row.created_at),
		actorName: row.actor_name,
		level: row.level,
		note: row.note
	};
});
var databaseSummary_createServerFn_handler = createServerRpc({
	id: "1cef79f16956f44dbc6eb4c6c656b924d424a2d66a9dcf19d00362b3c3ac2be4",
	name: "databaseSummary",
	filename: "src/lib/profile-api.ts"
}, (opts) => databaseSummary.__executeServer(opts));
var databaseSummary = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(databaseSummary_createServerFn_handler, async ({ context }) => {
	const profile = await requireActive(context.userId);
	const sql = await getSql();
	const activations = await sql`
      select count(*)::int as n from emergency_activations
    `;
	if (profile.role !== "administrador") return {
		admin: false,
		activations: Number(activations[0]?.n ?? 0)
	};
	const users = await sql`select count(*)::int as n from profiles`;
	const linked = await sql`
      select count(*)::int as n from profiles where linked = true
    `;
	return {
		admin: true,
		users: Number(users[0]?.n ?? 0),
		linked: Number(linked[0]?.n ?? 0),
		activations: Number(activations[0]?.n ?? 0)
	};
});
//#endregion
export { acceptConsent_createServerFn_handler, activateEmergency_createServerFn_handler, createUser_createServerFn_handler, databaseSummary_createServerFn_handler, getMyProfile_createServerFn_handler, latestActivation_createServerFn_handler, listUsers_createServerFn_handler, refreshPhoto_createServerFn_handler, resolveEntry_createServerFn_handler, updateMyProfile_createServerFn_handler, updateUser_createServerFn_handler };
