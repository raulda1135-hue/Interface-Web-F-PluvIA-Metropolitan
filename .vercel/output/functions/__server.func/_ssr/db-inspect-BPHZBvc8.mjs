import { r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-Dmv492Un.mjs";
import { i as getSql } from "./db-D-SMc-Mc.mjs";
import { t as createServerRpc } from "./createServerRpc-CcvdN_gc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/db-inspect-BPHZBvc8.js
var ROW_LIMIT = 100;
var CELL_LIMIT = 180;
function quoteIdent(name) {
	if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) throw new Error("Tabela inválida");
	return `"${name}"`;
}
function cell(value) {
	if (value === null || value === void 0) return "";
	const text = typeof value === "string" ? value : typeof value === "bigint" ? value.toString() : value instanceof Date ? value.toISOString() : JSON.stringify(value);
	return text.length > CELL_LIMIT ? `${text.slice(0, CELL_LIMIT)}…` : text;
}
var inspectDatabase_createServerFn_handler = createServerRpc({
	id: "6f3714ab9e61a7c6fe4a1b26aa7316918274ef46a9208791bc28ca26bfdefadc",
	name: "inspectDatabase",
	filename: "src/lib/db-inspect.ts"
}, (opts) => inspectDatabase.__executeServer(opts));
var inspectDatabase = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(inspectDatabase_createServerFn_handler, async ({ context }) => {
	const sql = await getSql();
	if ((await sql`
      select tipo as role from profiles
      where id_usuario = ${context.userId} and vinculado = true and situacao = 'ativo'
      limit 1
    `)[0]?.role !== "administrador") throw new Error("Acesso negado");
	const tables = await sql`
      select table_name
      from information_schema.tables
      where table_schema = 'public' and table_type = 'BASE TABLE'
      order by table_name
    `;
	const dumps = [];
	for (const table of tables) {
		const name = table.table_name;
		const ident = quoteIdent(name);
		const columns = await sql.query(`select column_name from information_schema.columns
         where table_schema = 'public' and table_name = $1
         order by ordinal_position`, [name]);
		const counted = await sql.query(`select count(*)::int as n from ${ident}`);
		const count = Number(counted[0]?.n ?? 0);
		const raw = await sql.query(`select * from ${ident} limit ${ROW_LIMIT}`);
		const names = columns.map((column) => column.column_name);
		dumps.push({
			name,
			count,
			columns: names,
			rows: raw.map((row) => names.map((column) => cell(row[column]))),
			truncated: count > raw.length
		});
	}
	return dumps;
});
//#endregion
export { inspectDatabase_createServerFn_handler };
