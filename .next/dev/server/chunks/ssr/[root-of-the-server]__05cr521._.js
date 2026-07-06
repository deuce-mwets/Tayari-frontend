module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/lib/mock-data.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MOCK_MOTORCYCLES",
    ()=>MOCK_MOTORCYCLES,
    "MOCK_STATS",
    ()=>MOCK_STATS,
    "MOCK_TESTIMONIALS",
    ()=>MOCK_TESTIMONIALS
]);
const MOCK_MOTORCYCLES = [
    {
        id: "1",
        brand: "Bajaj",
        model: "Boxer BM150",
        cc: "150cc",
        price: 3900000,
        deposit: 500000,
        weeklyInstallment: 55000,
        monthlyInstallment: 230000,
        inStock: true
    },
    {
        id: "2",
        brand: "TVS",
        model: "HLX 125",
        cc: "125cc",
        price: 3500000,
        deposit: 450000,
        weeklyInstallment: 49000,
        monthlyInstallment: 205000,
        inStock: true
    },
    {
        id: "3",
        brand: "Haojue",
        model: "DK150 Base",
        cc: "150cc",
        price: 3750000,
        deposit: 480000,
        weeklyInstallment: 52000,
        monthlyInstallment: 218000,
        inStock: true
    },
    {
        id: "4",
        brand: "Yamaha",
        model: "Crux S",
        cc: "110cc",
        price: 4100000,
        deposit: 550000,
        weeklyInstallment: 58000,
        monthlyInstallment: 242000,
        inStock: true
    },
    {
        id: "5",
        brand: "Honda",
        model: "Ace CB125",
        cc: "125cc",
        price: 4300000,
        deposit: 580000,
        weeklyInstallment: 61000,
        monthlyInstallment: 255000,
        inStock: true
    },
    {
        id: "6",
        brand: "Bajaj",
        model: "Boxer X150",
        cc: "150cc",
        price: 4050000,
        deposit: 520000,
        weeklyInstallment: 57000,
        monthlyInstallment: 238000,
        inStock: true
    }
];
const MOCK_TESTIMONIALS = [
    {
        id: "1",
        quote: "I applied on a Monday and I was riding my own Bajaj Boxer by Friday. The weekly payment fits exactly what I earn.",
        name: "Ronald Ssebunya",
        role: "Boda Rider, Kampala"
    },
    {
        id: "2",
        quote: "The field officer came to my village, verified everything, and explained every fee before I signed anything.",
        name: "Sarah Nakato",
        role: "Boda Rider, Mukono"
    },
    {
        id: "3",
        quote: "Two years financing my TVS through Tayari and I never once felt confused about what I owed.",
        name: "Ibrahim Wasswa",
        role: "Boda Rider, Jinja"
    }
];
const MOCK_STATS = {
    motorcyclesFinanced: 4820,
    happyClients: 4310,
    branches: 12,
    loanSuccessRate: 96
};
}),
"[project]/lib/api.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getCompanyStats",
    ()=>getCompanyStats,
    "getMotorcycles",
    ()=>getMotorcycles,
    "getTestimonials",
    ()=>getTestimonials,
    "submitContactForm",
    ()=>submitContactForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/mock-data.ts [app-rsc] (ecmascript)");
;
// Base URL of the backend API (Django REST Framework or Node/Express).
// Set NEXT_PUBLIC_API_URL in .env.local, e.g. http://localhost:8000/api
const API_BASE_URL = ("TURBOPACK compile-time value", "http://localhost:8000/api") || "http://localhost:8000/api";
const DEFAULT_TIMEOUT_MS = 5000;
async function fetchWithTimeout(url, options = {}) {
    const controller = new AbortController();
    const timeout = setTimeout(()=>controller.abort(), DEFAULT_TIMEOUT_MS);
    try {
        const res = await fetch(url, {
            ...options,
            signal: controller.signal,
            cache: "no-store"
        });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        return await res.json();
    } finally{
        clearTimeout(timeout);
    }
}
async function getMotorcycles() {
    try {
        const data = await fetchWithTimeout(`${API_BASE_URL}/motorcycles/`);
        return data;
    } catch (err) {
        console.warn("[api] Falling back to mock motorcycle data:", err.message);
        return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MOCK_MOTORCYCLES"];
    }
}
async function getTestimonials() {
    try {
        const data = await fetchWithTimeout(`${API_BASE_URL}/testimonials/`);
        return data;
    } catch (err) {
        console.warn("[api] Falling back to mock testimonial data:", err.message);
        return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MOCK_TESTIMONIALS"];
    }
}
async function getCompanyStats() {
    try {
        const data = await fetchWithTimeout(`${API_BASE_URL}/stats/`);
        return data;
    } catch (err) {
        console.warn("[api] Falling back to mock stats:", err.message);
        return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$mock$2d$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["MOCK_STATS"];
    }
}
async function submitContactForm(payload) {
    await fetchWithTimeout(`${API_BASE_URL}/contact/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });
}
}),
"[project]/components/kyc/ApplicationWizard.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/kyc/ApplicationWizard.tsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/kyc/ApplicationWizard.tsx <module evaluation>", "default");
}),
"[project]/components/kyc/ApplicationWizard.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/kyc/ApplicationWizard.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/kyc/ApplicationWizard.tsx", "default");
}),
"[project]/components/kyc/ApplicationWizard.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$kyc$2f$ApplicationWizard$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/components/kyc/ApplicationWizard.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$kyc$2f$ApplicationWizard$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/kyc/ApplicationWizard.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$kyc$2f$ApplicationWizard$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/app/apply/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ApplyPage,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$kyc$2f$ApplicationWizard$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/kyc/ApplicationWizard.tsx [app-rsc] (ecmascript)");
;
;
;
const metadata = {
    title: "Apply for a Loan — Tayari Rides Limited",
    description: "Digital KYC loan application for motorcycle financing with Tayari Rides Limited."
};
async function ApplyPage({ searchParams }) {
    const motorcycles = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMotorcycles"])();
    const initialMotorcycleId = searchParams.motorcycle;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-cloud",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-purple-deep py-6 px-6 text-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: "/",
                    className: "text-white font-display font-bold text-lg",
                    children: "Tayari Rides"
                }, void 0, false, {
                    fileName: "[project]/app/apply/page.tsx",
                    lineNumber: 20,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/apply/page.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$kyc$2f$ApplicationWizard$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                motorcycles: motorcycles,
                initialMotorcycleId: initialMotorcycleId
            }, void 0, false, {
                fileName: "[project]/app/apply/page.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/apply/page.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/apply/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/apply/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__05cr521._.js.map