import { createElement } from "react";

import { SentryContainer } from "./components/SentryContainer";

export function SentryLoader({ sampleText }) {
    return <SentryContainer sampleText={sampleText} />;
}
