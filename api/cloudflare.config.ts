import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "nyc-trip-booking",
    entrypoint: "./worker/index.js",
    compatibilityDate: "2026-12-16",
    workersDev: true,
    observability: {
      enabled: true,
      traces: {
        enabled: true,
        headSamplingRate: 1
      }
    },
    env: {
      BOOKINGS: bindings.kv({})
    }
  }
});
