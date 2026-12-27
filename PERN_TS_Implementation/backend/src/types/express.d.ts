// Express already has an interface called Request. Extend that interface by adding one more property called auth.
export interface AuthContext {
    userId: string;
}
// Declaration merging: we add a field to Express's own Request interface,
// so `req.auth` is typed everywhere without casting.
declare global {
    namespace Express {
        interface Request {
            auth?: AuthContext;
        }
    }
}

// Why is this useful?
// Your authentication middleware can attach user information, and your controllers can access it without TypeScript errors.