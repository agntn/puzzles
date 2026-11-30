/** Throws a revoked proxy, which refuses every read. */
const { proxy, revoke } = Proxy.revocable({}, {});
revoke();
throw proxy;
