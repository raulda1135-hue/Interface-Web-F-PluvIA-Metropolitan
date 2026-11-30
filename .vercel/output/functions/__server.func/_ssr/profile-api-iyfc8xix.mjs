import { r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-Dmv492Un.mjs";
import { i as getSql } from "./db-D-SMc-Mc.mjs";
import { a as FREQUENCY_OPTIONS, f as classifyEmail, g as safeImage, l as REGION_OPTIONS, p as destinationFor, s as LANGUAGE_OPTIONS } from "./domain-Hq6TPe5z.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-api-iyfc8xix.js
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
	const sql = await getSql();
	if ((await sql`
      select * from profiles where lower(email) = ${identity.email} limit 1
    `)[0]) {
		const linked = await findProfile(context.userId);
		if (!linked) throw new Error("Já existe um usuário com este e-mail.");
		if (linked.status !== "ativo") return { outcome: "blocked" };
		return {
			outcome: "existing",
			to: destinationFor(linked.role)
		};
	}
	try {
		await sql`
        insert into profiles (
          id_usuario, email, name, url_imagem, instituicao, tipo, vinculado, situacao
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
	} catch (error) {
		if (!isUniqueViolation(error)) throw error;
		const linked = await findProfile(context.userId);
		if (!linked || linked.status !== "ativo") return { outcome: "blocked" };
		return {
			outcome: "existing",
			to: destinationFor(linked.role)
		};
	}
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
      telefone = ${next.phone},
      instituicao = ${next.institution},
      curso = ${next.course},
      cargo = ${next.occupation},
      regiao = ${next.region},
      id_municipio = (select id_municipio from municipio where nome = ${next.region}),
      idioma = ${next.language},
      notificar_email = ${next.notifyEmail},
      notificar_push = ${next.notifyPush},
      frequencia_alerta = ${next.alertFrequency},
      tipo = ${next.role},
      situacao = ${next.status},
      url_imagem = ${next.imageUrl}
    where id_usuario = ${next.userId}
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
var replaceMyPhoto_createServerFn_handler = createServerRpc({
	id: "5ea9db91aa32d441d5f0026ff021d6142757951150f23f152613a745bd784c99",
	name: "replaceMyPhoto",
	filename: "src/lib/profile-api.ts"
}, (opts) => replaceMyPhoto.__executeServer(opts));
var replaceMyPhoto = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const imageUrl = parseImage(input?.imageUrl);
	if (!imageUrl) throw new Error("Envie a foto de perfil.");
	return { imageUrl };
}).handler(replaceMyPhoto_createServerFn_handler, async ({ context, data }) => {
	return writeProfile({
		...await requireActive(context.userId),
		imageUrl: data.imageUrl
	});
});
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
var LIST_LIMIT = 200;
function asActivity(value) {
	if (value === "super_ativo" || value === "ativo" || value === "dormente") return value;
	return "inativo";
}
var listUsers_createServerFn_handler = createServerRpc({
	id: "21d98249cd97d149c72f0ce3b5c6332fef15c209a63c8ff4909ce24d1fca0d34",
	name: "listUsers",
	filename: "src/lib/profile-api.ts"
}, (opts) => listUsers.__executeServer(opts));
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
}).handler(listUsers_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	const sql = await getSql();
	const like = `%${data.q.replace(/[\\%_]/g, (char) => `\\${char}`)}%`;
	const totalRows = await sql`
      select count(*)::int as n from profiles
      where (name ilike ${like} escape '\\' or email ilike ${like} escape '\\' or instituicao ilike ${like} escape '\\')
        and (${data.role} = 'todos' or tipo = ${data.role})
        and (${data.activity} = 'todos' or ${data.activity} = (
          case
            when vinculado is not true then 'inativo'
            when ultimo_acesso >= now() - interval '24 hours' then 'super_ativo'
            when ultimo_acesso >= now() - interval '30 days' then 'ativo'
            when ultimo_acesso >= now() - interval '90 days' then 'dormente'
            else 'inativo'
          end
        ))
    `;
	const offset = (data.page - 1) * LIST_LIMIT;
	const rows = await sql`
      select *,
        case
          when vinculado is not true then 'inativo'
          when ultimo_acesso >= now() - interval '24 hours' then 'super_ativo'
          when ultimo_acesso >= now() - interval '30 days' then 'ativo'
          when ultimo_acesso >= now() - interval '90 days' then 'dormente'
          else 'inativo'
        end as activity
      from profiles
      where (name ilike ${like} escape '\\' or email ilike ${like} escape '\\' or instituicao ilike ${like} escape '\\')
        and (${data.role} = 'todos' or tipo = ${data.role})
        and (${data.activity} = 'todos' or ${data.activity} = (
          case
            when vinculado is not true then 'inativo'
            when ultimo_acesso >= now() - interval '24 hours' then 'super_ativo'
            when ultimo_acesso >= now() - interval '30 days' then 'ativo'
            when ultimo_acesso >= now() - interval '90 days' then 'dormente'
            else 'inativo'
          end
        ))
      order by ultimo_acesso desc
      limit ${LIST_LIMIT} offset ${offset}
    `;
	const grouped = await sql`
      select tipo as role, count(*)::int as n from profiles group by tipo
    `;
	const counts = {
		todos: 0,
		comum: 0,
		pesquisador: 0,
		operador: 0,
		administrador: 0
	};
	for (const group of grouped) {
		const n = Number(group.n) || 0;
		counts.todos += n;
		if (group.role === "comum" || group.role === "pesquisador" || group.role === "operador" || group.role === "administrador") counts[group.role] = n;
	}
	return {
		rows: rows.map((row) => ({
			...mapProfile(row),
			activity: asActivity(row.activity)
		})),
		total: Number(totalRows[0]?.n ?? 0),
		page: data.page,
		pageSize: LIST_LIMIT,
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
	const imageUrl = parseImage(raw.imageUrl);
	if (!imageUrl) throw new Error("Envie a foto de perfil.");
	return {
		name,
		email,
		institution: text(raw.institution, 160),
		imageUrl
	};
}).handler(createUser_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	const classified = classifyEmail(data.email);
	const institution = data.institution || classified.institution;
	if (!data.imageUrl) throw new Error("Envie a foto de perfil.");
	const sql = await getSql();
	try {
		return mapProfile((await sql`
        insert into profiles (
          id_usuario, email, name, url_imagem, instituicao, tipo, vinculado, situacao
        ) values (
          ${`invite_${crypto.randomUUID()}`},
          ${data.email},
          ${data.name},
          ${data.imageUrl},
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
}).handler(updateUser_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	const rows = await (await getSql())`
      select * from profiles where id_usuario = ${data.userId} limit 1
    `;
	const target = rows[0] ? mapProfile(rows[0]) : null;
	if (!target) throw new Error("Usuário não encontrado");
	const role = data.role ?? target.role;
	return writeProfile({
		...applyPatch(target, {
			name: data.name,
			institution: data.institution,
			phone: data.phone,
			course: data.course,
			occupation: data.occupation,
			region: data.region,
			language: data.language
		}),
		role,
		imageUrl: data.imageUrl === void 0 ? target.imageUrl : data.imageUrl
	});
});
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
var changeUserRole_createServerFn_handler = createServerRpc({
	id: "bd4937abd711561e4aea1bf203bf71de453e3f229500beb2ee8d0a7f5a9854a4",
	name: "changeUserRole",
	filename: "src/lib/profile-api.ts"
}, (opts) => changeUserRole.__executeServer(opts));
var changeUserRole = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const raw = input ?? {};
	const userId = text(raw.userId, 200);
	if (!userId) throw new Error("Usuário inválido");
	if (typeof raw.role !== "string" || !ROLES.has(raw.role)) throw new Error("Papel inválido");
	return {
		userId,
		role: raw.role
	};
}).handler(changeUserRole_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	const sql = await getSql();
	const rows = await sql`
      select * from profiles where id_usuario = ${data.userId} limit 1
    `;
	const target = rows[0] ? mapProfile(rows[0]) : null;
	if (!target) throw new Error("Usuário não encontrado");
	const email = target.email.trim().toLowerCase();
	const updated = await sql`
      update profiles
      set tipo = ${data.role},
          email = ${email}
      where id_usuario = ${data.userId}
      returning *
    `;
	await dropOtherEmails(email, data.userId);
	if (!updated[0]) throw new Error("Usuário não encontrado");
	return mapProfile(updated[0]);
});
var getManagedUser_createServerFn_handler = createServerRpc({
	id: "42d88f88c55b117304021508f568b04421fe0d4f44dbb59e6885dc87062e48cf",
	name: "getManagedUser",
	filename: "src/lib/profile-api.ts"
}, (opts) => getManagedUser.__executeServer(opts));
var getManagedUser = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const userId = text(input?.userId, 200);
	if (!userId) throw new Error("Usuário inválido");
	return { userId };
}).handler(getManagedUser_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	const rows = await (await getSql())`
      select * from profiles where id_usuario = ${data.userId} limit 1
    `;
	if (!rows[0]) throw new Error("Usuário não encontrado");
	return mapProfile(rows[0]);
});
var deleteUser_createServerFn_handler = createServerRpc({
	id: "3c8619f937ec6f50a96cc54f2db9110c339307fd01a8b355d6ecd1d7425ee2af",
	name: "deleteUser",
	filename: "src/lib/profile-api.ts"
}, (opts) => deleteUser.__executeServer(opts));
var deleteUser = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const userId = text(input?.userId, 200);
	if (!userId) throw new Error("Usuário inválido");
	return { userId };
}).handler(deleteUser_createServerFn_handler, async ({ context, data }) => {
	const admin = await requireAdmin(context.userId);
	if (data.userId === admin.userId) throw new Error("Você não pode excluir a própria conta.");
	const sql = await getSql();
	const rows = await sql`
      select * from profiles where id_usuario = ${data.userId} limit 1
    `;
	const target = rows[0] ? mapProfile(rows[0]) : null;
	if (!target) throw new Error("Usuário não encontrado");
	if (target.role === "administrador") {
		const admins = await sql`
        select count(*)::int as n from profiles where tipo = 'administrador'
      `;
		if (Number(admins[0]?.n ?? 0) <= 1) throw new Error("Mantenha ao menos um administrador.");
	}
	await sql`delete from emergency_activations where id_usuario = ${data.userId}`;
	await sql`delete from profiles where id_usuario = ${data.userId}`;
	await sql`delete from "user" where id = ${data.userId}`;
	return { ok: true };
});
async function readLatest() {
	const row = (await (await getSql())`
    select nome_ator, nivel, observacao, criado_em
    from emergency_activations
    order by criado_em desc
    limit 1
  `)[0];
	if (!row) return null;
	return {
		at: asIso(row.criado_em),
		actorName: row.nome_ator,
		level: row.nivel,
		note: row.observacao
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
      insert into emergency_activations (id_usuario, nome_ator, nivel, observacao)
      values (
        ${context.userId},
        ${profile.name},
        'Alto',
        'Protocolos de emergência acionados para a RMF'
      )
      returning nome_ator, nivel, observacao, criado_em
    `)[0];
	return {
		at: asIso(row.criado_em),
		actorName: row.nome_ator,
		level: row.nivel,
		note: row.observacao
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
      select count(*)::int as n from profiles where vinculado = true
    `;
	return {
		admin: true,
		users: Number(users[0]?.n ?? 0),
		linked: Number(linked[0]?.n ?? 0),
		activations: Number(activations[0]?.n ?? 0)
	};
});
//#endregion
export { acceptConsent_createServerFn_handler, activateEmergency_createServerFn_handler, changeUserRole_createServerFn_handler, createUser_createServerFn_handler, databaseSummary_createServerFn_handler, deleteUser_createServerFn_handler, getManagedUser_createServerFn_handler, getMyProfile_createServerFn_handler, latestActivation_createServerFn_handler, listUsers_createServerFn_handler, refreshPhoto_createServerFn_handler, replaceMyPhoto_createServerFn_handler, resolveEntry_createServerFn_handler, updateMyProfile_createServerFn_handler, updateUser_createServerFn_handler };
