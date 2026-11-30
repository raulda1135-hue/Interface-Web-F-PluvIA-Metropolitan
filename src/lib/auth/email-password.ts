/**
 * Local email/password sign-in (this app's Better Auth DB — not the broker).
 *
 * Off by default. To enable: set `emailAndPasswordEnabled` to `true` below,
 * then build sign-up / sign-in forms with `authClient.signUp.email` /
 * `authClient.signIn.email` from `@/lib/auth/client` (see the auth skill).
 *
 * Do NOT edit `server.ts` for this — that file is frozen pre-wired config.
 */
// Ligado para a interface rodar fora da plataforma Grok (VS Code local e Oracle Cloud), onde o intermediário de
// login com Google não aceita o endereço de retorno. O formulário fica em components/entry-screen.tsx.
export const emailAndPasswordEnabled = true;
