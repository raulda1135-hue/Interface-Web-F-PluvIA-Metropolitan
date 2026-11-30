import { w as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Route$7 } from "./router-BGQnnt02.mjs";
import { t as EntryScreen } from "./entry-screen-CMD6-52o.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-C0DT_fD8.js
var import_jsx_runtime = require_jsx_runtime();
function LoginRoute() {
	const { token } = Route$7.useSearch();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryScreen, { resetToken: token ?? "" });
}
//#endregion
export { LoginRoute as component };
