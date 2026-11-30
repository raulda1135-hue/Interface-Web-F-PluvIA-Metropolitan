import { r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-Dmv492Un.mjs";
import { i as getSql, t as dbSource } from "./db-D-SMc-Mc.mjs";
import { h as requireAdmin, m as requireActive } from "./profile-api-Cny0H-Ml.mjs";
import { cn as _enum, gn as object, hn as number, yn as string } from "../_libs/@better-auth/core+[...].mjs";
import { a as podeOperarAlertas, i as nivelPorLimiar, n as entradaRegra, o as validar, r as fechaAlerta, t as descreverMudancas } from "./regras-alerta-BDj8PsdM.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/fpluvia-api-DQWHA943.js
var num = (v) => v === null ? null : Number(v);
var entradaMetricas = object({ conjunto: _enum(["teste_2025", "teste_cego_2026"]) });
var getMetricas_createServerFn_handler = createServerRpc({
	id: "55199fc13f66be8476c217c6229df27f891cc787325a0cb6c729e15602b7ffd8",
	name: "getMetricas",
	filename: "src/lib/fpluvia-api.ts"
}, (opts) => getMetricas.__executeServer(opts));
var getMetricas = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((data) => entradaMetricas.parse(data)).handler(getMetricas_createServerFn_handler, async ({ context, data }) => {
	await requireActive(context.userId);
	return (await (await getSql())`
      select me.sigla, m.unidade, m.nivel, m.horizonte_min, m.nome, m.valor, m.ic95_inf, m.ic95_sup,
             m.fonte_tabela, m.observacao
      from metrica m join metodo me on me.id_metodo = m.id_metodo
      where m.conjunto = ${data.conjunto}
      order by me.id_metodo, m.unidade, m.nivel nulls first, m.horizonte_min nulls last, m.nome
    `).map((r) => ({
		sigla: r.sigla,
		unidade: r.unidade,
		nivel: r.nivel ?? null,
		horizonte: r.horizonte_min === null ? null : Number(r.horizonte_min),
		nome: r.nome,
		valor: Number(r.valor),
		ic95Inf: num(r.ic95_inf),
		ic95Sup: num(r.ic95_sup),
		fonte: r.fonte_tabela,
		observacao: r.observacao
	}));
});
var getModelo_createServerFn_handler = createServerRpc({
	id: "a81abc8ed6e887685862d59ff74d2221e849fb83e4a540a37d930090ef2ff611",
	name: "getModelo",
	filename: "src/lib/fpluvia-api.ts"
}, (opts) => getModelo.__executeServer(opts));
var getModelo = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getModelo_createServerFn_handler, async ({ context }) => {
	await requireActive(context.userId);
	const sql = await getSql();
	const metodos = await sql`select sigla, nome, tipo, decodificacao, parametros_total, parametros_ajustados, tempo_previsao_s, descricao
       from metodo order by id_metodo`;
	const datasets = await sql`select nome, produto, particao, periodo_inicio, periodo_fim, quadros, janelas, fonte
       from dataset order by periodo_inicio`;
	const regras = await sql`
      select nome, limiar_atencao, limiar_alerta, limiar_severo from regra_limiar where ativa limit 1`;
	const dia = (d) => (d instanceof Date ? d.toISOString() : String(d)).slice(0, 10);
	return {
		metodos: metodos.map((m) => ({
			sigla: m.sigla,
			nome: m.nome,
			tipo: m.tipo,
			decodificacao: m.decodificacao,
			parametrosTotal: num(m.parametros_total),
			parametrosAjustados: num(m.parametros_ajustados),
			tempoPrevisaoS: num(m.tempo_previsao_s),
			descricao: m.descricao
		})),
		datasets: datasets.map((d) => ({
			nome: d.nome,
			produto: d.produto,
			particao: d.particao,
			inicio: dia(d.periodo_inicio),
			fim: dia(d.periodo_fim),
			quadros: Number(d.quadros),
			janelas: Number(d.janelas),
			fonte: d.fonte
		})),
		regra: regras[0] ? {
			nome: regras[0].nome,
			atencao: Number(regras[0].limiar_atencao),
			alerta: Number(regras[0].limiar_alerta),
			severo: Number(regras[0].limiar_severo)
		} : null
	};
});
var GRUPO = {
	municipio: "dominio",
	dataset: "dominio",
	janela: "dominio",
	metodo: "dominio",
	previsao_municipio: "dominio",
	metrica: "dominio",
	regra_limiar: "operacao",
	alerta: "operacao",
	notificacao: "operacao",
	emergency_activations: "operacao",
	user: "acesso",
	session: "acesso",
	account: "acesso",
	verification: "acesso",
	profiles: "acesso"
};
/** Tabelas cujo número de linhas só o administrador vê (dados de pessoas). */
var SO_ADMIN = /* @__PURE__ */ new Set([
	"user",
	"session",
	"account",
	"verification",
	"profiles"
]);
var getBase_createServerFn_handler = createServerRpc({
	id: "5adb8fcb9e3d01496a17b1a97092c7f4326fadd794dd058823b1b4e9acb6f0e9",
	name: "getBase",
	filename: "src/lib/fpluvia-api.ts"
}, (opts) => getBase.__executeServer(opts));
var getBase = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getBase_createServerFn_handler, async ({ context }) => {
	const admin = (await requireActive(context.userId)).role === "administrador";
	const sql = await getSql();
	const nomes = Object.keys(GRUPO);
	const cols = await sql`
      select table_name, column_name, data_type, is_nullable, ordinal_position
      from information_schema.columns
      where table_schema = 'public' and table_name = any(${nomes})
      order by table_name, ordinal_position`;
	const chaves = await sql`
      select tc.table_name, kcu.column_name, tc.constraint_type, ccu.table_name as ref_table, ccu.column_name as ref_column
      from information_schema.table_constraints tc
      join information_schema.key_column_usage kcu
        on kcu.constraint_name = tc.constraint_name and kcu.table_schema = tc.table_schema
      left join information_schema.constraint_column_usage ccu
        on tc.constraint_type = 'FOREIGN KEY' and ccu.constraint_name = tc.constraint_name and ccu.table_schema = tc.table_schema
      where tc.table_schema = 'public' and tc.constraint_type in ('PRIMARY KEY', 'FOREIGN KEY')
        and tc.table_name = any(${nomes})`;
	const tabelas = [];
	for (const nome of nomes) {
		const c = cols.filter((x) => x.table_name === nome);
		if (c.length === 0) continue;
		let linhas = null;
		if (admin || !SO_ADMIN.has(nome)) {
			const r = await sql.query(`select count(*) as n from "${nome}"`);
			linhas = Number(r[0]?.n ?? 0);
		}
		tabelas.push({
			nome,
			grupo: GRUPO[nome],
			linhas,
			colunas: c.map((x) => {
				const k = chaves.filter((y) => y.table_name === nome && y.column_name === x.column_name);
				const fk = k.find((y) => y.constraint_type === "FOREIGN KEY");
				const pk = k.some((y) => y.constraint_type === "PRIMARY KEY");
				return {
					nome: x.column_name,
					tipo: x.data_type,
					nula: x.is_nullable === "YES",
					chave: pk ? "PK" : fk ? "FK" : null,
					referencia: fk?.ref_table ? `${fk.ref_table}.${fk.ref_column}` : null
				};
			})
		});
	}
	return {
		fonte: dbSource,
		admin,
		tabelas
	};
});
var entradaId = object({ id: number().int().positive() });
var listarRegras_createServerFn_handler = createServerRpc({
	id: "18af07536c8e31ade4b79535ee78de08fabdb7475c49e21c5c9dc57824966b03",
	name: "listarRegras",
	filename: "src/lib/fpluvia-api.ts"
}, (opts) => listarRegras.__executeServer(opts));
var listarRegras = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listarRegras_createServerFn_handler, async ({ context }) => {
	await requireActive(context.userId);
	return (await (await getSql())`
      select r.id_regra, r.nome, r.limiar_atencao, r.limiar_alerta, r.limiar_severo, r.ativa, r.atualizado_por,
             r.atualizado_em, (select count(*) from alerta a where a.id_regra = r.id_regra) as alertas
      from regra_limiar r order by r.ativa desc, r.atualizado_em desc`).map((r) => ({
		id: Number(r.id_regra),
		nome: r.nome,
		atencao: Number(r.limiar_atencao),
		alerta: Number(r.limiar_alerta),
		severo: Number(r.limiar_severo),
		ativa: Boolean(r.ativa),
		atualizadoPor: r.atualizado_por,
		atualizadoEm: r.atualizado_em instanceof Date ? r.atualizado_em.toISOString() : String(r.atualizado_em),
		alertas: Number(r.alertas)
	}));
});
var salvarRegra_createServerFn_handler = createServerRpc({
	id: "29cb5f0904aec910b3b858cf4117f42355e00ff8d884d0f1bb1d36a44ab842fa",
	name: "salvarRegra",
	filename: "src/lib/fpluvia-api.ts"
}, (opts) => salvarRegra.__executeServer(opts));
var salvarRegra = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => validar(entradaRegra, data)).handler(salvarRegra_createServerFn_handler, async ({ context, data }) => {
	const admin = await requireAdmin(context.userId);
	const sql = await getSql();
	const autor = admin.name || admin.email;
	if (data.id) {
		if ((await sql`
        update regra_limiar set nome = ${data.nome}, limiar_atencao = ${data.atencao}, limiar_alerta = ${data.alerta},
               limiar_severo = ${data.severo}, atualizado_por = ${autor}, atualizado_em = now()
        where id_regra = ${data.id} returning id_regra`).length === 0) throw new Error("Regra não encontrada.");
		return { id: data.id };
	}
	const r = await sql`
      insert into regra_limiar (nome, limiar_atencao, limiar_alerta, limiar_severo, ativa, atualizado_por)
      values (${data.nome}, ${data.atencao}, ${data.alerta}, ${data.severo}, false, ${autor}) returning id_regra`;
	return { id: Number(r[0].id_regra) };
});
var ativarRegra_createServerFn_handler = createServerRpc({
	id: "3ef58d704794d6be7d88f6ed609f891f7af8de8f2c5e9f8420078a17da247693",
	name: "ativarRegra",
	filename: "src/lib/fpluvia-api.ts"
}, (opts) => ativarRegra.__executeServer(opts));
var ativarRegra = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => validar(entradaId, data)).handler(ativarRegra_createServerFn_handler, async ({ context, data }) => {
	const admin = await requireAdmin(context.userId);
	const sql = await getSql();
	if ((await sql`select 1 from regra_limiar where id_regra = ${data.id}`).length === 0) throw new Error("Regra não encontrada.");
	await sql`update regra_limiar set ativa = false where ativa and id_regra <> ${data.id}`;
	await sql`update regra_limiar set ativa = true, atualizado_por = ${admin.name || admin.email}, atualizado_em = now()
              where id_regra = ${data.id}`;
	return { id: data.id };
});
var excluirRegra_createServerFn_handler = createServerRpc({
	id: "1d5fc24f5b1a7e8a9a8cc50e12b3bfe8b7157f33ba765858191587cfcc1201d7",
	name: "excluirRegra",
	filename: "src/lib/fpluvia-api.ts"
}, (opts) => excluirRegra.__executeServer(opts));
var excluirRegra = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => validar(entradaId, data)).handler(excluirRegra_createServerFn_handler, async ({ context, data }) => {
	await requireAdmin(context.userId);
	const sql = await getSql();
	const r = await sql`select ativa from regra_limiar where id_regra = ${data.id}`;
	if (r.length === 0) throw new Error("Regra não encontrada.");
	if (r[0].ativa) throw new Error("A regra ativa não pode ser excluída. Ative outra antes.");
	await sql`delete from regra_limiar where id_regra = ${data.id}`;
	return { id: data.id };
});
var getBaseMapa_createServerFn_handler = createServerRpc({
	id: "cb2f88eb80165e0a2447c15718d523057065ba8839d14d1ec61cc4e6f093177c",
	name: "getBaseMapa",
	filename: "src/lib/fpluvia-api.ts"
}, (opts) => getBaseMapa.__executeServer(opts));
var getBaseMapa = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getBaseMapa_createServerFn_handler, async ({ context }) => {
	await requireActive(context.userId);
	const sql = await getSql();
	const mun = await sql`
      select id_municipio, nome, geojson, centroide_lat, centroide_lon from municipio order by nome`;
	const jan = await sql`
      select j.id_janela, j.t0, j.caso from janela j
      where exists (select 1 from previsao_municipio p where p.id_janela = j.id_janela)
      order by j.t0`;
	const regras = await sql`
      select nome, limiar_atencao, limiar_alerta, limiar_severo from regra_limiar where ativa limit 1`;
	return {
		municipios: mun.map((m) => {
			const g = typeof m.geojson === "string" ? JSON.parse(m.geojson) : m.geojson;
			return {
				id: Number(m.id_municipio),
				nome: m.nome,
				geometria: g.geometry,
				lat: Number(m.centroide_lat),
				lon: Number(m.centroide_lon)
			};
		}),
		janelas: jan.map((j) => ({
			id: Number(j.id_janela),
			t0: j.t0 instanceof Date ? j.t0.toISOString() : new Date(j.t0).toISOString(),
			caso: j.caso
		})),
		regra: regras[0] ? {
			nome: regras[0].nome,
			atencao: Number(regras[0].limiar_atencao),
			alerta: Number(regras[0].limiar_alerta),
			severo: Number(regras[0].limiar_severo)
		} : null
	};
});
var getPrevisoesJanela_createServerFn_handler = createServerRpc({
	id: "151dd8f72e4795d21e1dbfd9799bf9b823ae1ae460b691292018c20674bc861f",
	name: "getPrevisoesJanela",
	filename: "src/lib/fpluvia-api.ts"
}, (opts) => getPrevisoesJanela.__executeServer(opts));
var getPrevisoesJanela = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((data) => validar(object({ idJanela: number().int().positive() }), data)).handler(getPrevisoesJanela_createServerFn_handler, async ({ context, data }) => {
	await requireActive(context.userId);
	return (await (await getSql())`
      select p.id_previsao, me.sigla, p.id_municipio, p.horizonte_min, p.chuva_prevista_mm_h, p.chuva_observada_mm_h
      from previsao_municipio p join metodo me using (id_metodo)
      where p.id_janela = ${data.idJanela}`).map((r) => ({
		idPrevisao: Number(r.id_previsao),
		sigla: r.sigla,
		idMunicipio: Number(r.id_municipio),
		horizonte: Number(r.horizonte_min),
		prevista: Number(r.chuva_prevista_mm_h),
		observada: num(r.chuva_observada_mm_h)
	}));
});
/** Quem opera alertas: administrador e Operador - Defesa Civil (papel que só o administrador atribui). Excluir é só do administrador. */
async function requireOperador(userId) {
	const p = await requireActive(userId);
	if (!podeOperarAlertas(p.role)) throw new Error("Somente administradores e operadores da Defesa Civil operam alertas.");
	return p;
}
/** Grava uma linha do registro de auditoria a partir do estado atual do alerta (antes de excluir, ou depois de mudar). */
async function registrar(sql, idAlerta, acao, detalhe, autor) {
	await sql`
    insert into alerta_log (id_alerta, acao, titulo, municipio, nivel, status, detalhe, id_usuario, nome_usuario)
    select a.id_alerta, ${acao}, a.titulo, mu.nome, a.nivel, a.status, ${detalhe}, ${autor.userId}, ${autor.name || autor.email}
    from alerta a join municipio mu on mu.id_municipio = a.id_municipio
    where a.id_alerta = ${idAlerta}`;
}
var iso = (v) => v instanceof Date ? v.toISOString() : new Date(String(v)).toISOString();
var listarAlertas_createServerFn_handler = createServerRpc({
	id: "8ea15c3003cddc91ce4989f00893271016ea3185db4e359c770bd6ab53ba8c46",
	name: "listarAlertas",
	filename: "src/lib/fpluvia-api.ts"
}, (opts) => listarAlertas.__executeServer(opts));
var listarAlertas = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listarAlertas_createServerFn_handler, async ({ context }) => {
	await requireActive(context.userId);
	return (await (await getSql())`
      select a.id_alerta, mu.nome, a.id_municipio, a.nivel, a.titulo, a.mensagem, a.status,
             coalesce(pr.name, a.id_responsavel) as responsavel, a.emitido_em, a.encerrado_em,
             me.sigla, j.t0, p.horizonte_min, p.chuva_prevista_mm_h, p.chuva_observada_mm_h, j.caso, r.nome as regra,
             (select count(*) from notificacao n where n.id_alerta = a.id_alerta) as avisados,
             (select count(*) from notificacao n where n.id_alerta = a.id_alerta and n.lida) as lidos
      from alerta a
      join municipio mu on mu.id_municipio = a.id_municipio
      left join profiles pr on pr.id_usuario = a.id_responsavel
      left join previsao_municipio p on p.id_previsao = a.id_previsao
      left join metodo me on me.id_metodo = p.id_metodo
      left join janela j on j.id_janela = p.id_janela
      left join regra_limiar r on r.id_regra = a.id_regra
      order by case a.status when 'ativo' then 0 when 'monitorando' then 1 when 'encerrado' then 2 else 3 end,
               a.emitido_em desc`).map((r) => ({
		id: Number(r.id_alerta),
		municipio: r.nome,
		idMunicipio: Number(r.id_municipio),
		nivel: r.nivel,
		titulo: r.titulo,
		mensagem: r.mensagem,
		status: r.status,
		responsavel: r.responsavel ?? "",
		emitidoEm: iso(r.emitido_em),
		encerradoEm: r.encerrado_em ? iso(r.encerrado_em) : null,
		previsao: r.sigla && r.t0 && r.horizonte_min !== null ? {
			sigla: r.sigla,
			t0: iso(r.t0),
			horizonte: Number(r.horizonte_min),
			prevista: Number(r.chuva_prevista_mm_h),
			observada: num(r.chuva_observada_mm_h),
			caso: r.caso
		} : null,
		regra: r.regra,
		avisados: Number(r.avisados),
		lidos: Number(r.lidos)
	}));
});
var entradaCriar = object({
	idPrevisao: number().int().positive(),
	titulo: string().trim().min(5, "O título precisa de pelo menos 5 letras.").max(140),
	mensagem: string().trim().max(1e3).default("")
});
/** Cria o alerta a partir de uma previsão; o nível vem da regra ativa. Avisa os usuários do município e os de toda a RMF. */
var criarAlerta_createServerFn_handler = createServerRpc({
	id: "4cb600e78db7331c0dc564a5cadfe3aacb0160c312d3f75aec7b50f046fd323e",
	name: "criarAlerta",
	filename: "src/lib/fpluvia-api.ts"
}, (opts) => criarAlerta.__executeServer(opts));
var criarAlerta = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => validar(entradaCriar, data)).handler(criarAlerta_createServerFn_handler, async ({ context, data }) => {
	const op = await requireOperador(context.userId);
	const sql = await getSql();
	const pv = await sql`
      select id_municipio, chuva_prevista_mm_h from previsao_municipio where id_previsao = ${data.idPrevisao}`;
	if (pv.length === 0) throw new Error("Previsão não encontrada.");
	const rg = await sql`
      select id_regra, limiar_atencao, limiar_alerta, limiar_severo from regra_limiar where ativa limit 1`;
	if (rg.length === 0) throw new Error("Não há regra de limiar ativa. Ative uma em Configurações.");
	const v = Number(pv[0].chuva_prevista_mm_h);
	const r = rg[0];
	const nivel = nivelPorLimiar(v, {
		atencao: Number(r.limiar_atencao),
		alerta: Number(r.limiar_alerta),
		severo: Number(r.limiar_severo)
	});
	if (!nivel) throw new Error("Esta previsão fica abaixo do limiar de Atenção da regra ativa.");
	if ((await sql`select 1 from alerta where id_previsao = ${data.idPrevisao} and status in ('ativo', 'monitorando')`).length) throw new Error("Já existe um alerta aberto para esta previsão.");
	const ins = await sql`
      insert into alerta (id_municipio, id_previsao, id_regra, nivel, titulo, mensagem, status, id_responsavel)
      values (${pv[0].id_municipio}, ${data.idPrevisao}, ${r.id_regra}, ${nivel}, ${data.titulo}, ${data.mensagem}, 'ativo', ${op.userId})
      returning id_alerta`;
	const id = Number(ins[0].id_alerta);
	const origem = await sql`
      select me.sigla, p.horizonte_min, j.t0, j.caso from previsao_municipio p
      join metodo me using (id_metodo) join janela j using (id_janela) where p.id_previsao = ${data.idPrevisao}`;
	const av = await sql`
      insert into notificacao (id_alerta, id_usuario)
      select ${id}, p.id_usuario from profiles p
      where p.situacao = 'ativo' and (p.id_municipio = ${pv[0].id_municipio} or p.id_municipio is null)
      on conflict (id_alerta, id_usuario) do nothing
      returning id_notificacao`;
	const o = origem[0];
	await registrar(sql, id, "emitido", `${o ? `${o.sigla} · ${o.caso ?? `janela ${iso(o.t0).slice(0, 16).replace("T", " ")} UTC`} · +${o.horizonte_min} min · ` : ""}${v.toFixed(2).replace(".", ",")} mm/h previstos · ${av.length} usuário(s) avisado(s)`, op);
	return {
		id,
		nivel,
		avisados: av.length
	};
});
var entradaAtualizar = object({
	id: number().int().positive(),
	titulo: string().trim().min(5, "O título precisa de pelo menos 5 letras.").max(140),
	mensagem: string().trim().max(1e3),
	nivel: _enum([
		"atencao",
		"alerta",
		"severo"
	]),
	status: _enum([
		"ativo",
		"monitorando",
		"encerrado",
		"arquivado"
	])
});
var atualizarAlerta_createServerFn_handler = createServerRpc({
	id: "781bd07fb6d34a6cb15eb7ae9142b5036c7dad6352c3c3705ffc498ac22c459e",
	name: "atualizarAlerta",
	filename: "src/lib/fpluvia-api.ts"
}, (opts) => atualizarAlerta.__executeServer(opts));
var atualizarAlerta = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => validar(entradaAtualizar, data)).handler(atualizarAlerta_createServerFn_handler, async ({ context, data }) => {
	const op = await requireOperador(context.userId);
	const sql = await getSql();
	const antes = await sql`
      select titulo, mensagem, nivel, status from alerta where id_alerta = ${data.id}`;
	if (antes.length === 0) throw new Error("Alerta não encontrado.");
	const mud = descreverMudancas(antes[0], data);
	if (!mud) return { id: data.id };
	const fechado = fechaAlerta(data.status);
	if ((await sql`
      update alerta set titulo = ${data.titulo}, mensagem = ${data.mensagem}, nivel = ${data.nivel}, status = ${data.status},
             encerrado_em = case when ${fechado} then coalesce(encerrado_em, now()) else null end
      where id_alerta = ${data.id} returning id_alerta`).length === 0) throw new Error("Alerta não encontrado.");
	await registrar(sql, data.id, mud.acao, mud.detalhe, op);
	return { id: data.id };
});
var excluirAlerta_createServerFn_handler = createServerRpc({
	id: "fb430daeaed3647d2c27698974492546bb7309de898c85f9bab286d222b55d42",
	name: "excluirAlerta",
	filename: "src/lib/fpluvia-api.ts"
}, (opts) => excluirAlerta.__executeServer(opts));
var excluirAlerta = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => validar(entradaId, data)).handler(excluirAlerta_createServerFn_handler, async ({ context, data }) => {
	const adm = await requireAdmin(context.userId);
	const sql = await getSql();
	const avisos = await sql`select count(*) as n from notificacao where id_alerta = ${data.id}`;
	await registrar(sql, data.id, "excluido", `excluído com ${Number(avisos[0]?.n ?? 0)} aviso(s)`, adm);
	if ((await sql`delete from alerta where id_alerta = ${data.id} returning id_alerta`).length === 0) throw new Error("Alerta não encontrado.");
	return { id: data.id };
});
var contarPainel_createServerFn_handler = createServerRpc({
	id: "6a461e1f26dce9b5abf09f38d9c1ee341f0876963c697d2590bd97613019b137",
	name: "contarPainel",
	filename: "src/lib/fpluvia-api.ts"
}, (opts) => contarPainel.__executeServer(opts));
var contarPainel = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(contarPainel_createServerFn_handler, async ({ context }) => {
	await requireActive(context.userId);
	const r = await (await getSql())`
      select (select count(*) from notificacao where id_usuario = ${context.userId} and not lida) as nao_lidas,
             (select count(*) from alerta where status in ('ativo', 'monitorando')) as abertos`;
	return {
		naoLidas: Number(r[0]?.nao_lidas ?? 0),
		abertos: Number(r[0]?.abertos ?? 0)
	};
});
var listarNotificacoes_createServerFn_handler = createServerRpc({
	id: "10baa5ffc1555e482504ea12a90f4c7f1734c037c3e66033f5dcd06da5b81725",
	name: "listarNotificacoes",
	filename: "src/lib/fpluvia-api.ts"
}, (opts) => listarNotificacoes.__executeServer(opts));
var listarNotificacoes = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listarNotificacoes_createServerFn_handler, async ({ context }) => {
	await requireActive(context.userId);
	return (await (await getSql())`
      select n.id_notificacao, n.lida, n.criado_em, a.id_alerta, a.titulo, a.nivel, a.status, mu.nome
      from notificacao n join alerta a using (id_alerta) join municipio mu on mu.id_municipio = a.id_municipio
      where n.id_usuario = ${context.userId}
      order by n.lida, n.criado_em desc
      limit 20`).map((r) => ({
		id: Number(r.id_notificacao),
		lida: Boolean(r.lida),
		criadoEm: iso(r.criado_em),
		idAlerta: Number(r.id_alerta),
		titulo: r.titulo,
		nivel: r.nivel,
		status: r.status,
		municipio: r.nome
	}));
});
var marcarLidas_createServerFn_handler = createServerRpc({
	id: "188ab793b1d7188c635c7a87502a80fb83a2f835434656a3e03738049fc34ef1",
	name: "marcarLidas",
	filename: "src/lib/fpluvia-api.ts"
}, (opts) => marcarLidas.__executeServer(opts));
var marcarLidas = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => validar(object({ id: number().int().positive().optional() }), data ?? {})).handler(marcarLidas_createServerFn_handler, async ({ context, data }) => {
	await requireActive(context.userId);
	const sql = await getSql();
	if (data.id) await sql`update notificacao set lida = true where id_notificacao = ${data.id} and id_usuario = ${context.userId}`;
	else await sql`update notificacao set lida = true where id_usuario = ${context.userId} and not lida`;
	return { ok: true };
});
var listarLogsAlertas_createServerFn_handler = createServerRpc({
	id: "37ad558b36f1ec6220030c51345cc304b9a42dd2af69a13405fe082d9d9a22b2",
	name: "listarLogsAlertas",
	filename: "src/lib/fpluvia-api.ts"
}, (opts) => listarLogsAlertas.__executeServer(opts));
var listarLogsAlertas = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listarLogsAlertas_createServerFn_handler, async ({ context }) => {
	await requireAdmin(context.userId);
	return (await (await getSql())`select id_log, id_alerta, acao, titulo, municipio, nivel, status, detalhe, nome_usuario, id_usuario, criado_em
       from alerta_log order by criado_em desc, id_log desc limit 1000`).map((r) => ({
		id: Number(r.id_log),
		idAlerta: r.id_alerta === null ? null : Number(r.id_alerta),
		acao: r.acao,
		titulo: r.titulo,
		municipio: r.municipio,
		nivel: r.nivel,
		status: r.status,
		detalhe: r.detalhe,
		autor: r.nome_usuario || r.id_usuario,
		quando: iso(r.criado_em)
	}));
});
//#endregion
export { ativarRegra_createServerFn_handler, atualizarAlerta_createServerFn_handler, contarPainel_createServerFn_handler, criarAlerta_createServerFn_handler, excluirAlerta_createServerFn_handler, excluirRegra_createServerFn_handler, getBaseMapa_createServerFn_handler, getBase_createServerFn_handler, getMetricas_createServerFn_handler, getModelo_createServerFn_handler, getPrevisoesJanela_createServerFn_handler, listarAlertas_createServerFn_handler, listarLogsAlertas_createServerFn_handler, listarNotificacoes_createServerFn_handler, listarRegras_createServerFn_handler, marcarLidas_createServerFn_handler, salvarRegra_createServerFn_handler };
