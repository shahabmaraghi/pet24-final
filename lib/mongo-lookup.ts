import dns from "dns";

const PUBLIC_DNS = ["1.1.1.1", "8.8.8.8"];

// mongodb+srv looks up TXT/SRV records through Node's default resolver, which ignores
// the custom lookup below. The local resolver is timing out those queries.
dns.setServers(PUBLIC_DNS);

const resolver = new dns.Resolver();
resolver.setServers(PUBLIC_DNS);

type LookupCallback = (err: NodeJS.ErrnoException | null, address: string, family: number) => void;

/** Resolve Atlas hosts with public DNS. The local resolver answers mongodb.net with an address that resets TLS. */
export function mongoLookup(hostname: string, options: dns.LookupOptions | LookupCallback, callback?: LookupCallback) {
  const done = typeof options === "function" ? options : callback;
  if (!done) return;
  resolver.resolve4(hostname, (error, addresses) => {
    if (error || !addresses?.length) {
      dns.lookup(hostname, { family: 4 }, done);
      return;
    }
    done(null, addresses[0], 4);
  });
}
