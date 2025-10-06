import * as Sentry from "@sentry/react";

export function SentryLoader({ dsn, environment, release, debug }) {
    if (
        dsn &&
        dsn.status === "available" &&
        (!environment || environment.status === "available") &&
        (!release || release.status === "available") &&
        (!debug || debug.status === "available")
    ) {
        Sentry.init({
            dsn: dsn.value,
            environment: environment?.value,
            release: release?.value,
            debug: debug?.value
        });

        window.Sentry = Sentry;

        const MxError = mx.onError;
        mx.onError = error => {
            Sentry.captureException(error);
            console.error("Caught by Sentry via mx.onError:", error);
            if (typeof MxError === "function") {
                MxError(error);
            }
        };
    }
    return null;
}
