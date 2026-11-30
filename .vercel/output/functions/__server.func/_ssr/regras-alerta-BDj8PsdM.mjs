import { gn as object, hn as number, yn as string } from "../_libs/@better-auth/core+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/regras-alerta-BDj8PsdM.js
/** Nível que uma chuva média (mm/h) atinge numa regra; null abaixo de Atenção. Limiar é inclusivo (≥). */
function nivelPorLimiar(mmh, r) {
	if (!Number.isFinite(mmh)) return null;
	if (mmh >= r.severo) return "severo";
	if (mmh >= r.alerta) return "alerta";
	if (mmh >= r.atencao) return "atencao";
	return null;
}
/** Emitir, editar e mudar o status de alertas: administrador e Operador - Defesa Civil. */
var podeOperarAlertas = (p) => p === "administrador" || p === "operador";
var limiar = number().positive("Use um valor maior que zero.").max(200, "Use no máximo 200 mm/h.");
var entradaRegra = object({
	id: number().int().positive().optional(),
	nome: string().trim().min(3, "Dê um nome com pelo menos 3 letras.").max(80),
	atencao: limiar,
	alerta: limiar,
	severo: limiar
}).refine((r) => r.atencao < r.alerta && r.alerta < r.severo, { message: "Os limiares devem crescer: Atenção < Alerta < Severo." });
/** Valida com zod e devolve a primeira mensagem legível em caso de erro. */
function validar(schema, data) {
	const r = schema.safeParse(data);
	if (!r.success) throw new Error(r.error.issues[0]?.message ?? "Dados inválidos");
	return r.data;
}
var ROTULO_NV = {
	atencao: "Atenção",
	alerta: "Alerta",
	severo: "Severo"
};
/**
* Compara o alerta antes e depois de uma alteração. Devolve a ação do log ("status" quando só o status mudou,
* senão "editado") e o detalhe legível; null quando nada mudou (não se registra nada).
*/
function descreverMudancas(antes, depois) {
	const m = [];
	if (antes.nivel !== depois.nivel) m.push(`nível: ${ROTULO_NV[antes.nivel]} → ${ROTULO_NV[depois.nivel]}`);
	if (antes.status !== depois.status) m.push(`status: ${antes.status} → ${depois.status}`);
	if (antes.titulo !== depois.titulo) m.push(`título: "${antes.titulo}" → "${depois.titulo}"`);
	if (antes.mensagem !== depois.mensagem) m.push("mensagem alterada");
	if (m.length === 0) return null;
	return {
		acao: m.length === 1 && antes.status !== depois.status ? "status" : "editado",
		detalhe: m.join("; ")
	};
}
/** Encerrar ou arquivar grava a data de encerramento; reabrir a apaga. */
var fechaAlerta = (status) => status === "encerrado" || status === "arquivado";
//#endregion
export { podeOperarAlertas as a, nivelPorLimiar as i, entradaRegra as n, validar as o, fechaAlerta as r, descreverMudancas as t };
