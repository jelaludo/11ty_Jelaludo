function buildGridLayout(count, columns) {
    const rows = Math.max(1, Math.ceil(count / columns));
    const cells = [];
    for (let index = 0; index < count; index++) {
        const row = Math.floor(index / columns);
        const col = index % columns;
        cells.push({ index, row, col, rowSpan: 1, colSpan: 1 });
    }
    return { columns, rows, cells };
}

function buildHeroLeftLayout(count) {
    if (count < 3) return null;
    if (count > 4) return null;
    if (count === 3) {
        return {
            columns: 3,
            rows: 2,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 2, colSpan: 2 },
                { index: 1, row: 0, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 1, col: 2, rowSpan: 1, colSpan: 1 }
            ]
        };
    }
    return {
        columns: 3,
        rows: 3,
        cells: [
            { index: 0, row: 0, col: 0, rowSpan: 3, colSpan: 2 },
            { index: 1, row: 0, col: 2, rowSpan: 1, colSpan: 1 },
            { index: 2, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
            { index: 3, row: 2, col: 2, rowSpan: 1, colSpan: 1 }
        ]
    };
}

function buildHeroRightLayout(count) {
    if (count < 3) return null;
    if (count > 4) return null;
    if (count === 3) {
        return {
            columns: 3,
            rows: 2,
            cells: [
                { index: 0, row: 0, col: 1, rowSpan: 2, colSpan: 2 },
                { index: 1, row: 0, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 1, col: 0, rowSpan: 1, colSpan: 1 }
            ]
        };
    }
    return {
        columns: 3,
        rows: 3,
        cells: [
            { index: 0, row: 0, col: 1, rowSpan: 3, colSpan: 2 },
            { index: 1, row: 0, col: 0, rowSpan: 1, colSpan: 1 },
            { index: 2, row: 1, col: 0, rowSpan: 1, colSpan: 1 },
            { index: 3, row: 2, col: 0, rowSpan: 1, colSpan: 1 }
        ]
    };
}

function buildHeroTopLayout(count) {
    if (count < 3) return null;
    if (count > 4) return null;
    if (count === 3) {
        return {
            columns: 3,
            rows: 2,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 1, colSpan: 3 },
                { index: 1, row: 1, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 1, col: 1, rowSpan: 1, colSpan: 1 }
            ]
        };
    }
    return {
        columns: 3,
        rows: 2,
        cells: [
            { index: 0, row: 0, col: 0, rowSpan: 1, colSpan: 3 },
            { index: 1, row: 1, col: 0, rowSpan: 1, colSpan: 1 },
            { index: 2, row: 1, col: 1, rowSpan: 1, colSpan: 1 },
            { index: 3, row: 1, col: 2, rowSpan: 1, colSpan: 1 }
        ]
    };
}

function buildHeroBottomLayout(count) {
    if (count < 3) return null;
    if (count > 4) return null;
    if (count === 3) {
        return {
            columns: 3,
            rows: 2,
            cells: [
                { index: 0, row: 1, col: 0, rowSpan: 1, colSpan: 3 },
                { index: 1, row: 0, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 0, col: 1, rowSpan: 1, colSpan: 1 }
            ]
        };
    }
    return {
        columns: 3,
        rows: 2,
        cells: [
            { index: 0, row: 1, col: 0, rowSpan: 1, colSpan: 3 },
            { index: 1, row: 0, col: 0, rowSpan: 1, colSpan: 1 },
            { index: 2, row: 0, col: 1, rowSpan: 1, colSpan: 1 },
            { index: 3, row: 0, col: 2, rowSpan: 1, colSpan: 1 }
        ]
    };
}

function buildSpotlightLayout(count) {
    if (count !== 3) return null;
    return {
        columns: 2,
        rows: 2,
        cells: [
            { index: 0, row: 0, col: 0, rowSpan: 2, colSpan: 1 },
            { index: 1, row: 0, col: 1, rowSpan: 1, colSpan: 1 },
            { index: 2, row: 1, col: 1, rowSpan: 1, colSpan: 1 }
        ]
    };
}

function buildSplitLayout(count) {
    if (count !== 4) return null;
    return {
        columns: 3,
        rows: 2,
        cells: [
            { index: 0, row: 0, col: 0, rowSpan: 1, colSpan: 2 },
            { index: 1, row: 0, col: 2, rowSpan: 1, colSpan: 1 },
            { index: 2, row: 1, col: 0, rowSpan: 1, colSpan: 1 },
            { index: 3, row: 1, col: 1, rowSpan: 1, colSpan: 2 }
        ]
    };
}

function getClipPolygonArray(type) {
    if (type === 'diag-left') {
        return [[0, 0], [1, 0], [0, 1]];
    }
    if (type === 'diag-right') {
        return [[1, 0], [1, 1], [0, 1]];
    }
    if (type === 'hex') {
        return [[0.5, 0.06], [0.9, 0.28], [0.9, 0.72], [0.5, 0.94], [0.1, 0.72], [0.1, 0.28]];
    }
    if (type === 'heart') {
        return [[0.5, 0.92], [0.15, 0.58], [0.08, 0.35], [0.22, 0.18], [0.38, 0.18], [0.5, 0.3], [0.62, 0.18], [0.78, 0.18], [0.92, 0.35], [0.85, 0.58]];
    }
    return null;
}

// ── Template library ─────────────────────────────────────────
const templateLibrary = [
    {
        id: 'split-vertical',
        minImages: 2,
        maxImages: 2,
        layout: () => buildGridLayout(2, 2),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="40" height="88" rx="3"/><rect x="54" y="6" width="40" height="88" rx="3"/></svg>'
    },
    {
        id: 'split-horizontal',
        minImages: 2,
        maxImages: 2,
        layout: () => buildGridLayout(2, 1),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="88" height="40" rx="3"/><rect x="6" y="54" width="88" height="40" rx="3"/></svg>'
    },
    {
        id: 'hero-left',
        minImages: 3,
        maxImages: 4,
        layout: (count) => buildHeroLeftLayout(count),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="58" height="88" rx="3"/><rect x="70" y="6" width="24" height="40" rx="3"/><rect x="70" y="54" width="24" height="40" rx="3"/></svg>'
    },
    {
        id: 'hero-right',
        minImages: 3,
        maxImages: 4,
        layout: (count) => buildHeroRightLayout(count),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="36" y="6" width="58" height="88" rx="3"/><rect x="6" y="6" width="24" height="40" rx="3"/><rect x="6" y="54" width="24" height="40" rx="3"/></svg>'
    },
    {
        id: 'hero-top',
        minImages: 3,
        maxImages: 4,
        layout: (count) => buildHeroTopLayout(count),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="88" height="42" rx="3"/><rect x="6" y="54" width="26" height="40" rx="3"/><rect x="37" y="54" width="26" height="40" rx="3"/><rect x="68" y="54" width="26" height="40" rx="3"/></svg>'
    },
    {
        id: 'hero-bottom',
        minImages: 3,
        maxImages: 4,
        layout: (count) => buildHeroBottomLayout(count),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="26" height="40" rx="3"/><rect x="37" y="6" width="26" height="40" rx="3"/><rect x="68" y="6" width="26" height="40" rx="3"/><rect x="6" y="54" width="88" height="40" rx="3"/></svg>'
    },
    {
        id: 'spotlight',
        minImages: 3,
        maxImages: 3,
        layout: (count) => buildSpotlightLayout(count),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="44" height="88" rx="3"/><rect x="56" y="6" width="38" height="40" rx="3"/><rect x="56" y="54" width="38" height="40" rx="3"/></svg>'
    },
    {
        id: 'split-mix',
        minImages: 4,
        maxImages: 4,
        layout: (count) => buildSplitLayout(count),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="56" height="40" rx="3"/><rect x="66" y="6" width="28" height="40" rx="3"/><rect x="6" y="54" width="28" height="40" rx="3"/><rect x="38" y="54" width="56" height="40" rx="3"/></svg>'
    },
    {
        id: 'quad-grid',
        minImages: 4,
        maxImages: 4,
        layout: () => buildGridLayout(4, 2),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="40" height="40" rx="3"/><rect x="54" y="6" width="40" height="40" rx="3"/><rect x="6" y="54" width="40" height="40" rx="3"/><rect x="54" y="54" width="40" height="40" rx="3"/></svg>'
    },
    {
        id: 'diagonal-split',
        minImages: 2,
        maxImages: 2,
        layout: () => ({
            columns: 1,
            rows: 1,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 1, colSpan: 1, clip: 'diag-left' },
                { index: 1, row: 0, col: 0, rowSpan: 1, colSpan: 1, clip: 'diag-right' }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><polygon points="6,6 94,6 6,94" /><polygon points="94,6 94,94 6,94" /></svg>'
    },
    {
        id: 'hex-focus',
        minImages: 1,
        maxImages: 1,
        layout: () => ({
            columns: 1,
            rows: 1,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 1, colSpan: 1, clip: 'hex' }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><polygon points="50,8 90,30 90,70 50,92 10,70 10,30"/></svg>'
    },
    {
        id: 'heart-focus',
        minImages: 1,
        maxImages: 1,
        layout: () => ({
            columns: 1,
            rows: 1,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 1, colSpan: 1, clip: 'heart' }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><path d="M50 86 L18 54 C8 44 8 28 22 20 C32 14 44 18 50 28 C56 18 68 14 78 20 C92 28 92 44 82 54 Z"/></svg>'
    },

    // ── Count-specific layouts (5–10) ────────────────────────────────

    // COUNT 5
    {
        id: 'hero-5',
        minImages: 5,
        maxImages: 5,
        layout: () => ({
            columns: 4, rows: 2,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 2, colSpan: 2 },
                { index: 1, row: 0, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 0, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 1, col: 3, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="42" height="88" rx="3"/><rect x="52" y="6" width="19" height="41" rx="3"/><rect x="75" y="6" width="19" height="41" rx="3"/><rect x="52" y="53" width="19" height="41" rx="3"/><rect x="75" y="53" width="19" height="41" rx="3"/></svg>'
    },
    {
        id: 'panorama-top-5',
        minImages: 5,
        maxImages: 5,
        layout: () => ({
            columns: 4, rows: 2,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 1, colSpan: 4 },
                { index: 1, row: 1, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 1, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 1, col: 3, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="88" height="41" rx="3"/><rect x="6" y="53" width="19" height="41" rx="3"/><rect x="29" y="53" width="19" height="41" rx="3"/><rect x="52" y="53" width="19" height="41" rx="3"/><rect x="75" y="53" width="19" height="41" rx="3"/></svg>'
    },
    {
        id: 'panorama-bottom-5',
        minImages: 5,
        maxImages: 5,
        layout: () => ({
            columns: 4, rows: 2,
            cells: [
                { index: 0, row: 1, col: 0, rowSpan: 1, colSpan: 4 },
                { index: 1, row: 0, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 0, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 0, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 0, col: 3, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="19" height="41" rx="3"/><rect x="29" y="6" width="19" height="41" rx="3"/><rect x="52" y="6" width="19" height="41" rx="3"/><rect x="75" y="6" width="19" height="41" rx="3"/><rect x="6" y="53" width="88" height="41" rx="3"/></svg>'
    },
    {
        id: 'featured-5',
        minImages: 5,
        maxImages: 5,
        layout: () => ({
            columns: 4, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 2, colSpan: 2 },
                { index: 1, row: 0, col: 2, rowSpan: 1, colSpan: 2 },
                { index: 2, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 2, col: 0, rowSpan: 1, colSpan: 4 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="42" height="57" rx="3"/><rect x="52" y="6" width="42" height="26" rx="3"/><rect x="52" y="37" width="19" height="26" rx="3"/><rect x="75" y="37" width="19" height="26" rx="3"/><rect x="6" y="68" width="88" height="26" rx="3"/></svg>'
    },
    {
        id: 't-shape-5',
        minImages: 5,
        maxImages: 5,
        layout: () => ({
            columns: 3, rows: 2,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 1, row: 0, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 0, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 0, rowSpan: 1, colSpan: 2 },
                { index: 4, row: 1, col: 2, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="26" height="41" rx="3"/><rect x="37" y="6" width="26" height="41" rx="3"/><rect x="68" y="6" width="26" height="41" rx="3"/><rect x="6" y="53" width="57" height="41" rx="3"/><rect x="68" y="53" width="26" height="41" rx="3"/></svg>'
    },
    {
        id: 'tall-strip-5',
        minImages: 5,
        maxImages: 5,
        layout: () => ({
            columns: 3, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 3, colSpan: 1 },
                { index: 1, row: 0, col: 1, rowSpan: 1, colSpan: 2 },
                { index: 2, row: 1, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 2, col: 1, rowSpan: 1, colSpan: 2 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="26" height="88" rx="3"/><rect x="37" y="6" width="57" height="26" rx="3"/><rect x="37" y="37" width="26" height="26" rx="3"/><rect x="68" y="37" width="26" height="26" rx="3"/><rect x="37" y="68" width="57" height="26" rx="3"/></svg>'
    },
    {
        id: 'row-5',
        minImages: 5,
        maxImages: 5,
        layout: () => buildGridLayout(5, 5),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="16" height="88" rx="3"/><rect x="24" y="6" width="16" height="88" rx="3"/><rect x="42" y="6" width="16" height="88" rx="3"/><rect x="60" y="6" width="16" height="88" rx="3"/><rect x="78" y="6" width="16" height="88" rx="3"/></svg>'
    },

    // COUNT 6
    {
        id: 'hero-tl-6',
        minImages: 6,
        maxImages: 6,
        layout: () => ({
            columns: 3, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 2, colSpan: 2 },
                { index: 1, row: 0, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 2, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 2, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 2, col: 2, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="57" height="57" rx="3"/><rect x="68" y="6" width="26" height="26" rx="3"/><rect x="68" y="37" width="26" height="26" rx="3"/><rect x="6" y="68" width="26" height="26" rx="3"/><rect x="37" y="68" width="26" height="26" rx="3"/><rect x="68" y="68" width="26" height="26" rx="3"/></svg>'
    },
    {
        id: 'hero-tr-6',
        minImages: 6,
        maxImages: 6,
        layout: () => ({
            columns: 3, rows: 3,
            cells: [
                { index: 0, row: 0, col: 1, rowSpan: 2, colSpan: 2 },
                { index: 1, row: 0, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 1, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 2, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 2, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 2, col: 2, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="37" y="6" width="57" height="57" rx="3"/><rect x="6" y="6" width="26" height="26" rx="3"/><rect x="6" y="37" width="26" height="26" rx="3"/><rect x="6" y="68" width="26" height="26" rx="3"/><rect x="37" y="68" width="26" height="26" rx="3"/><rect x="68" y="68" width="26" height="26" rx="3"/></svg>'
    },
    {
        id: 'tall-left-6',
        minImages: 6,
        maxImages: 6,
        layout: () => ({
            columns: 3, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 3, colSpan: 1 },
                { index: 1, row: 0, col: 1, rowSpan: 1, colSpan: 2 },
                { index: 2, row: 1, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 2, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 2, col: 2, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="26" height="88" rx="3"/><rect x="37" y="6" width="57" height="26" rx="3"/><rect x="37" y="37" width="26" height="26" rx="3"/><rect x="68" y="37" width="26" height="26" rx="3"/><rect x="37" y="68" width="26" height="26" rx="3"/><rect x="68" y="68" width="26" height="26" rx="3"/></svg>'
    },
    {
        id: 'tall-right-6',
        minImages: 6,
        maxImages: 6,
        layout: () => ({
            columns: 3, rows: 3,
            cells: [
                { index: 0, row: 0, col: 2, rowSpan: 3, colSpan: 1 },
                { index: 1, row: 0, col: 0, rowSpan: 1, colSpan: 2 },
                { index: 2, row: 1, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 2, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 2, col: 1, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="68" y="6" width="26" height="88" rx="3"/><rect x="6" y="6" width="57" height="26" rx="3"/><rect x="6" y="37" width="26" height="26" rx="3"/><rect x="37" y="37" width="26" height="26" rx="3"/><rect x="6" y="68" width="26" height="26" rx="3"/><rect x="37" y="68" width="26" height="26" rx="3"/></svg>'
    },
    {
        id: 'panorama-top-6',
        minImages: 6,
        maxImages: 6,
        layout: () => ({
            columns: 5, rows: 2,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 1, colSpan: 5 },
                { index: 1, row: 1, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 1, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 1, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 1, col: 4, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="88" height="41" rx="3"/><rect x="6" y="53" width="16" height="41" rx="3"/><rect x="24" y="53" width="16" height="41" rx="3"/><rect x="42" y="53" width="16" height="41" rx="3"/><rect x="60" y="53" width="16" height="41" rx="3"/><rect x="78" y="53" width="16" height="41" rx="3"/></svg>'
    },
    {
        id: 'panorama-bottom-6',
        minImages: 6,
        maxImages: 6,
        layout: () => ({
            columns: 5, rows: 2,
            cells: [
                { index: 0, row: 1, col: 0, rowSpan: 1, colSpan: 5 },
                { index: 1, row: 0, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 0, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 0, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 0, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 0, col: 4, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="16" height="41" rx="3"/><rect x="24" y="6" width="16" height="41" rx="3"/><rect x="42" y="6" width="16" height="41" rx="3"/><rect x="60" y="6" width="16" height="41" rx="3"/><rect x="78" y="6" width="16" height="41" rx="3"/><rect x="6" y="53" width="88" height="41" rx="3"/></svg>'
    },
    {
        id: 'mosaic-6',
        minImages: 6,
        maxImages: 6,
        layout: () => ({
            columns: 4, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 2, colSpan: 2 },
                { index: 1, row: 0, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 0, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 2, rowSpan: 1, colSpan: 2 },
                { index: 4, row: 2, col: 0, rowSpan: 1, colSpan: 2 },
                { index: 5, row: 2, col: 2, rowSpan: 1, colSpan: 2 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="42" height="57" rx="3"/><rect x="52" y="6" width="19" height="26" rx="3"/><rect x="75" y="6" width="19" height="26" rx="3"/><rect x="52" y="37" width="42" height="26" rx="3"/><rect x="6" y="68" width="42" height="26" rx="3"/><rect x="52" y="68" width="42" height="26" rx="3"/></svg>'
    },
    {
        id: 'double-hero-6',
        minImages: 6,
        maxImages: 6,
        layout: () => ({
            columns: 4, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 2, colSpan: 2 },
                { index: 1, row: 0, col: 2, rowSpan: 2, colSpan: 2 },
                { index: 2, row: 2, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 2, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 2, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 2, col: 3, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="42" height="57" rx="3"/><rect x="52" y="6" width="42" height="57" rx="3"/><rect x="6" y="68" width="19" height="26" rx="3"/><rect x="29" y="68" width="19" height="26" rx="3"/><rect x="52" y="68" width="19" height="26" rx="3"/><rect x="75" y="68" width="19" height="26" rx="3"/></svg>'
    },
    {
        id: 'diptych-6',
        minImages: 6,
        maxImages: 6,
        layout: () => ({
            columns: 4, rows: 2,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 1, colSpan: 2 },
                { index: 1, row: 0, col: 2, rowSpan: 1, colSpan: 2 },
                { index: 2, row: 1, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 1, col: 3, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="42" height="41" rx="3"/><rect x="52" y="6" width="42" height="41" rx="3"/><rect x="6" y="53" width="19" height="41" rx="3"/><rect x="29" y="53" width="19" height="41" rx="3"/><rect x="52" y="53" width="19" height="41" rx="3"/><rect x="75" y="53" width="19" height="41" rx="3"/></svg>'
    },
    {
        id: 'panorama-mid-6',
        minImages: 6,
        maxImages: 6,
        layout: () => ({
            columns: 3, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 1, row: 0, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 0, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 0, rowSpan: 1, colSpan: 3 },
                { index: 4, row: 2, col: 0, rowSpan: 1, colSpan: 2 },
                { index: 5, row: 2, col: 2, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="26" height="26" rx="3"/><rect x="37" y="6" width="26" height="26" rx="3"/><rect x="68" y="6" width="26" height="26" rx="3"/><rect x="6" y="37" width="88" height="26" rx="3"/><rect x="6" y="68" width="57" height="26" rx="3"/><rect x="68" y="68" width="26" height="26" rx="3"/></svg>'
    },
    {
        id: 'mosaic-alt-6',
        minImages: 6,
        maxImages: 6,
        layout: () => ({
            columns: 4, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 1, colSpan: 2 },
                { index: 1, row: 0, col: 2, rowSpan: 1, colSpan: 2 },
                { index: 2, row: 1, col: 0, rowSpan: 2, colSpan: 1 },
                { index: 3, row: 1, col: 1, rowSpan: 2, colSpan: 1 },
                { index: 4, row: 1, col: 2, rowSpan: 1, colSpan: 2 },
                { index: 5, row: 2, col: 2, rowSpan: 1, colSpan: 2 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="42" height="26" rx="3"/><rect x="52" y="6" width="42" height="26" rx="3"/><rect x="6" y="37" width="19" height="57" rx="3"/><rect x="29" y="37" width="19" height="57" rx="3"/><rect x="52" y="37" width="42" height="26" rx="3"/><rect x="52" y="68" width="42" height="26" rx="3"/></svg>'
    },

    // COUNT 7
    {
        id: 'hero-tl-7',
        minImages: 7,
        maxImages: 7,
        layout: () => ({
            columns: 4, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 2, colSpan: 2 },
                { index: 1, row: 0, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 0, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 1, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 2, col: 0, rowSpan: 1, colSpan: 2 },
                { index: 6, row: 2, col: 2, rowSpan: 1, colSpan: 2 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="42" height="57" rx="3"/><rect x="52" y="6" width="19" height="26" rx="3"/><rect x="75" y="6" width="19" height="26" rx="3"/><rect x="52" y="37" width="19" height="26" rx="3"/><rect x="75" y="37" width="19" height="26" rx="3"/><rect x="6" y="68" width="42" height="26" rx="3"/><rect x="52" y="68" width="42" height="26" rx="3"/></svg>'
    },
    {
        id: 'panorama-top-7',
        minImages: 7,
        maxImages: 7,
        layout: () => ({
            columns: 3, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 1, colSpan: 3 },
                { index: 1, row: 1, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 1, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 2, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 2, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 6, row: 2, col: 2, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="88" height="26" rx="3"/><rect x="6" y="37" width="26" height="26" rx="3"/><rect x="37" y="37" width="26" height="26" rx="3"/><rect x="68" y="37" width="26" height="26" rx="3"/><rect x="6" y="68" width="26" height="26" rx="3"/><rect x="37" y="68" width="26" height="26" rx="3"/><rect x="68" y="68" width="26" height="26" rx="3"/></svg>'
    },
    {
        id: 'tall-strip-7',
        minImages: 7,
        maxImages: 7,
        layout: () => ({
            columns: 3, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 3, colSpan: 1 },
                { index: 1, row: 0, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 0, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 2, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 6, row: 2, col: 2, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="26" height="88" rx="3"/><rect x="37" y="6" width="26" height="26" rx="3"/><rect x="68" y="6" width="26" height="26" rx="3"/><rect x="37" y="37" width="26" height="26" rx="3"/><rect x="68" y="37" width="26" height="26" rx="3"/><rect x="37" y="68" width="26" height="26" rx="3"/><rect x="68" y="68" width="26" height="26" rx="3"/></svg>'
    },
    {
        id: 'mosaic-7',
        minImages: 7,
        maxImages: 7,
        layout: () => ({
            columns: 4, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 2, colSpan: 2 },
                { index: 1, row: 0, col: 2, rowSpan: 1, colSpan: 2 },
                { index: 2, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 2, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 2, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 6, row: 2, col: 2, rowSpan: 1, colSpan: 2 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="42" height="57" rx="3"/><rect x="52" y="6" width="42" height="26" rx="3"/><rect x="52" y="37" width="19" height="26" rx="3"/><rect x="75" y="37" width="19" height="26" rx="3"/><rect x="6" y="68" width="19" height="26" rx="3"/><rect x="29" y="68" width="19" height="26" rx="3"/><rect x="52" y="68" width="42" height="26" rx="3"/></svg>'
    },
    {
        id: 'three-two-two-7',
        minImages: 7,
        maxImages: 7,
        layout: () => ({
            columns: 3, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 1, row: 0, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 0, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 0, rowSpan: 1, colSpan: 2 },
                { index: 4, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 2, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 6, row: 2, col: 1, rowSpan: 1, colSpan: 2 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="26" height="26" rx="3"/><rect x="37" y="6" width="26" height="26" rx="3"/><rect x="68" y="6" width="26" height="26" rx="3"/><rect x="6" y="37" width="57" height="26" rx="3"/><rect x="68" y="37" width="26" height="26" rx="3"/><rect x="6" y="68" width="26" height="26" rx="3"/><rect x="37" y="68" width="57" height="26" rx="3"/></svg>'
    },

    // COUNT 8
    {
        id: 'hero-tl-8',
        minImages: 8,
        maxImages: 8,
        layout: () => ({
            columns: 4, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 2, colSpan: 2 },
                { index: 1, row: 0, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 0, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 1, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 2, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 6, row: 2, col: 1, rowSpan: 1, colSpan: 2 },
                { index: 7, row: 2, col: 3, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="42" height="57" rx="3"/><rect x="52" y="6" width="19" height="26" rx="3"/><rect x="75" y="6" width="19" height="26" rx="3"/><rect x="52" y="37" width="19" height="26" rx="3"/><rect x="75" y="37" width="19" height="26" rx="3"/><rect x="6" y="68" width="19" height="26" rx="3"/><rect x="29" y="68" width="42" height="26" rx="3"/><rect x="75" y="68" width="19" height="26" rx="3"/></svg>'
    },
    {
        id: 'panorama-top-8',
        minImages: 8,
        maxImages: 8,
        layout: () => ({
            columns: 4, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 1, colSpan: 4 },
                { index: 1, row: 1, col: 0, rowSpan: 1, colSpan: 2 },
                { index: 2, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 2, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 2, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 6, row: 2, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 7, row: 2, col: 3, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="88" height="26" rx="3"/><rect x="6" y="37" width="42" height="26" rx="3"/><rect x="52" y="37" width="19" height="26" rx="3"/><rect x="75" y="37" width="19" height="26" rx="3"/><rect x="6" y="68" width="19" height="26" rx="3"/><rect x="29" y="68" width="19" height="26" rx="3"/><rect x="52" y="68" width="19" height="26" rx="3"/><rect x="75" y="68" width="19" height="26" rx="3"/></svg>'
    },
    {
        id: 'tall-left-8',
        minImages: 8,
        maxImages: 8,
        layout: () => ({
            columns: 4, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 3, colSpan: 1 },
                { index: 1, row: 0, col: 1, rowSpan: 1, colSpan: 3 },
                { index: 2, row: 1, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 1, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 2, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 6, row: 2, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 7, row: 2, col: 3, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="19" height="88" rx="3"/><rect x="29" y="6" width="65" height="26" rx="3"/><rect x="29" y="37" width="19" height="26" rx="3"/><rect x="52" y="37" width="19" height="26" rx="3"/><rect x="75" y="37" width="19" height="26" rx="3"/><rect x="29" y="68" width="19" height="26" rx="3"/><rect x="52" y="68" width="19" height="26" rx="3"/><rect x="75" y="68" width="19" height="26" rx="3"/></svg>'
    },
    {
        id: 'mosaic-8',
        minImages: 8,
        maxImages: 8,
        layout: () => ({
            columns: 4, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 2, colSpan: 2 },
                { index: 1, row: 0, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 0, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 2, rowSpan: 1, colSpan: 2 },
                { index: 4, row: 2, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 2, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 6, row: 2, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 7, row: 2, col: 3, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="42" height="57" rx="3"/><rect x="52" y="6" width="19" height="26" rx="3"/><rect x="75" y="6" width="19" height="26" rx="3"/><rect x="52" y="37" width="42" height="26" rx="3"/><rect x="6" y="68" width="19" height="26" rx="3"/><rect x="29" y="68" width="19" height="26" rx="3"/><rect x="52" y="68" width="19" height="26" rx="3"/><rect x="75" y="68" width="19" height="26" rx="3"/></svg>'
    },
    {
        id: 'double-panorama-8',
        minImages: 8,
        maxImages: 8,
        layout: () => ({
            columns: 3, rows: 4,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 1, colSpan: 3 },
                { index: 1, row: 1, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 1, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 2, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 2, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 6, row: 2, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 7, row: 3, col: 0, rowSpan: 1, colSpan: 3 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="88" height="19" rx="2"/><rect x="6" y="29" width="26" height="19" rx="2"/><rect x="37" y="29" width="26" height="19" rx="2"/><rect x="68" y="29" width="26" height="19" rx="2"/><rect x="6" y="52" width="26" height="19" rx="2"/><rect x="37" y="52" width="26" height="19" rx="2"/><rect x="68" y="52" width="26" height="19" rx="2"/><rect x="6" y="75" width="88" height="19" rx="2"/></svg>'
    },

    // COUNT 9
    {
        id: 'hero-tl-9',
        minImages: 9,
        maxImages: 9,
        layout: () => ({
            columns: 4, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 2, colSpan: 2 },
                { index: 1, row: 0, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 0, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 1, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 2, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 6, row: 2, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 7, row: 2, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 8, row: 2, col: 3, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="42" height="57" rx="3"/><rect x="52" y="6" width="19" height="26" rx="3"/><rect x="75" y="6" width="19" height="26" rx="3"/><rect x="52" y="37" width="19" height="26" rx="3"/><rect x="75" y="37" width="19" height="26" rx="3"/><rect x="6" y="68" width="19" height="26" rx="3"/><rect x="29" y="68" width="19" height="26" rx="3"/><rect x="52" y="68" width="19" height="26" rx="3"/><rect x="75" y="68" width="19" height="26" rx="3"/></svg>'
    },
    {
        id: 'banner-top-9',
        minImages: 9,
        maxImages: 9,
        layout: () => ({
            columns: 4, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 1, colSpan: 4 },
                { index: 1, row: 1, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 1, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 1, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 2, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 6, row: 2, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 7, row: 2, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 8, row: 2, col: 3, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="88" height="26" rx="3"/><rect x="6" y="37" width="19" height="26" rx="3"/><rect x="29" y="37" width="19" height="26" rx="3"/><rect x="52" y="37" width="19" height="26" rx="3"/><rect x="75" y="37" width="19" height="26" rx="3"/><rect x="6" y="68" width="19" height="26" rx="3"/><rect x="29" y="68" width="19" height="26" rx="3"/><rect x="52" y="68" width="19" height="26" rx="3"/><rect x="75" y="68" width="19" height="26" rx="3"/></svg>'
    },
    {
        id: 'asymmetric-9',
        minImages: 9,
        maxImages: 9,
        layout: () => ({
            columns: 4, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 1, colSpan: 2 },
                { index: 1, row: 0, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 0, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 0, rowSpan: 2, colSpan: 1 },
                { index: 4, row: 1, col: 1, rowSpan: 1, colSpan: 2 },
                { index: 5, row: 1, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 6, row: 2, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 7, row: 2, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 8, row: 2, col: 3, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="42" height="26" rx="3"/><rect x="52" y="6" width="19" height="26" rx="3"/><rect x="75" y="6" width="19" height="26" rx="3"/><rect x="6" y="37" width="19" height="57" rx="3"/><rect x="29" y="37" width="42" height="26" rx="3"/><rect x="75" y="37" width="19" height="26" rx="3"/><rect x="29" y="68" width="19" height="26" rx="3"/><rect x="52" y="68" width="19" height="26" rx="3"/><rect x="75" y="68" width="19" height="26" rx="3"/></svg>'
    },

    // COUNT 10
    {
        id: 'panorama-top-10',
        minImages: 10,
        maxImages: 10,
        layout: () => ({
            columns: 3, rows: 4,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 1, colSpan: 3 },
                { index: 1, row: 1, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 1, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 2, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 2, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 6, row: 2, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 7, row: 3, col: 0, rowSpan: 1, colSpan: 1 },
                { index: 8, row: 3, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 9, row: 3, col: 2, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="88" height="19" rx="2"/><rect x="6" y="29" width="26" height="19" rx="2"/><rect x="37" y="29" width="26" height="19" rx="2"/><rect x="68" y="29" width="26" height="19" rx="2"/><rect x="6" y="52" width="26" height="19" rx="2"/><rect x="37" y="52" width="26" height="19" rx="2"/><rect x="68" y="52" width="26" height="19" rx="2"/><rect x="6" y="75" width="26" height="19" rx="2"/><rect x="37" y="75" width="26" height="19" rx="2"/><rect x="68" y="75" width="26" height="19" rx="2"/></svg>'
    },
    {
        id: 'hero-tl-10',
        minImages: 10,
        maxImages: 10,
        layout: () => ({
            columns: 5, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 2, colSpan: 2 },
                { index: 1, row: 0, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 2, row: 0, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 0, col: 4, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 1, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 6, row: 1, col: 4, rowSpan: 1, colSpan: 1 },
                { index: 7, row: 2, col: 0, rowSpan: 1, colSpan: 2 },
                { index: 8, row: 2, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 9, row: 2, col: 3, rowSpan: 1, colSpan: 2 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="34" height="57" rx="3"/><rect x="42" y="6" width="16" height="26" rx="3"/><rect x="60" y="6" width="16" height="26" rx="3"/><rect x="78" y="6" width="16" height="26" rx="3"/><rect x="42" y="37" width="16" height="26" rx="3"/><rect x="60" y="37" width="16" height="26" rx="3"/><rect x="78" y="37" width="16" height="26" rx="3"/><rect x="6" y="68" width="34" height="26" rx="3"/><rect x="42" y="68" width="16" height="26" rx="3"/><rect x="60" y="68" width="34" height="26" rx="3"/></svg>'
    },
    {
        id: 'mosaic-10',
        minImages: 10,
        maxImages: 10,
        layout: () => ({
            columns: 5, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 2, colSpan: 2 },
                { index: 1, row: 0, col: 2, rowSpan: 1, colSpan: 2 },
                { index: 2, row: 0, col: 4, rowSpan: 1, colSpan: 1 },
                { index: 3, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 1, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 1, col: 4, rowSpan: 1, colSpan: 1 },
                { index: 6, row: 2, col: 0, rowSpan: 1, colSpan: 2 },
                { index: 7, row: 2, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 8, row: 2, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 9, row: 2, col: 4, rowSpan: 1, colSpan: 1 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="34" height="57" rx="3"/><rect x="42" y="6" width="34" height="26" rx="3"/><rect x="78" y="6" width="16" height="26" rx="3"/><rect x="42" y="37" width="16" height="26" rx="3"/><rect x="60" y="37" width="16" height="26" rx="3"/><rect x="78" y="37" width="16" height="26" rx="3"/><rect x="6" y="68" width="34" height="26" rx="3"/><rect x="42" y="68" width="16" height="26" rx="3"/><rect x="60" y="68" width="16" height="26" rx="3"/><rect x="78" y="68" width="16" height="26" rx="3"/></svg>'
    },
    {
        id: 'tall-strip-10',
        minImages: 10,
        maxImages: 10,
        layout: () => ({
            columns: 5, rows: 3,
            cells: [
                { index: 0, row: 0, col: 0, rowSpan: 3, colSpan: 1 },
                { index: 1, row: 0, col: 1, rowSpan: 1, colSpan: 2 },
                { index: 2, row: 0, col: 3, rowSpan: 1, colSpan: 2 },
                { index: 3, row: 1, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 4, row: 1, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 5, row: 1, col: 3, rowSpan: 1, colSpan: 1 },
                { index: 6, row: 1, col: 4, rowSpan: 1, colSpan: 1 },
                { index: 7, row: 2, col: 1, rowSpan: 1, colSpan: 1 },
                { index: 8, row: 2, col: 2, rowSpan: 1, colSpan: 1 },
                { index: 9, row: 2, col: 3, rowSpan: 1, colSpan: 2 }
            ]
        }),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="16" height="88" rx="3"/><rect x="24" y="6" width="34" height="26" rx="3"/><rect x="60" y="6" width="34" height="26" rx="3"/><rect x="24" y="37" width="16" height="26" rx="3"/><rect x="42" y="37" width="16" height="26" rx="3"/><rect x="60" y="37" width="16" height="26" rx="3"/><rect x="78" y="37" width="16" height="26" rx="3"/><rect x="24" y="68" width="16" height="26" rx="3"/><rect x="42" y="68" width="16" height="26" rx="3"/><rect x="60" y="68" width="34" height="26" rx="3"/></svg>'
    },
    {
        id: 'two-by-five-10',
        minImages: 10,
        maxImages: 10,
        layout: () => buildGridLayout(10, 5),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="16" height="41" rx="3"/><rect x="24" y="6" width="16" height="41" rx="3"/><rect x="42" y="6" width="16" height="41" rx="3"/><rect x="60" y="6" width="16" height="41" rx="3"/><rect x="78" y="6" width="16" height="41" rx="3"/><rect x="6" y="53" width="16" height="41" rx="3"/><rect x="24" y="53" width="16" height="41" rx="3"/><rect x="42" y="53" width="16" height="41" rx="3"/><rect x="60" y="53" width="16" height="41" rx="3"/><rect x="78" y="53" width="16" height="41" rx="3"/></svg>'
    },
    {
        id: 'grid-1col',
        minImages: 1,
        maxImages: 999,
        isGrid: true,
        layout: (count) => buildGridLayout(count, 1),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="88" height="26" rx="3"/><rect x="6" y="37" width="88" height="26" rx="3"/><rect x="6" y="68" width="88" height="26" rx="3"/></svg>'
    },
    {
        id: 'grid-2col',
        minImages: 2,
        maxImages: 999,
        isGrid: true,
        layout: (count) => buildGridLayout(count, 2),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="40" height="26" rx="3"/><rect x="54" y="6" width="40" height="26" rx="3"/><rect x="6" y="37" width="40" height="26" rx="3"/><rect x="54" y="37" width="40" height="26" rx="3"/><rect x="6" y="68" width="40" height="26" rx="3"/><rect x="54" y="68" width="40" height="26" rx="3"/></svg>'
    },
    {
        id: 'grid-3col',
        minImages: 3,
        maxImages: 999,
        isGrid: true,
        layout: (count) => buildGridLayout(count, 3),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="24" height="26" rx="3"/><rect x="38" y="6" width="24" height="26" rx="3"/><rect x="70" y="6" width="24" height="26" rx="3"/><rect x="6" y="37" width="24" height="26" rx="3"/><rect x="38" y="37" width="24" height="26" rx="3"/><rect x="70" y="37" width="24" height="26" rx="3"/><rect x="6" y="68" width="24" height="26" rx="3"/><rect x="38" y="68" width="24" height="26" rx="3"/><rect x="70" y="68" width="24" height="26" rx="3"/></svg>'
    },
    {
        id: 'grid-4col',
        minImages: 4,
        maxImages: 999,
        isGrid: true,
        layout: (count) => buildGridLayout(count, 4),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="4" y="6" width="18" height="26" rx="2"/><rect x="28" y="6" width="18" height="26" rx="2"/><rect x="54" y="6" width="18" height="26" rx="2"/><rect x="78" y="6" width="18" height="26" rx="2"/><rect x="4" y="37" width="18" height="26" rx="2"/><rect x="28" y="37" width="18" height="26" rx="2"/><rect x="54" y="37" width="18" height="26" rx="2"/><rect x="78" y="37" width="18" height="26" rx="2"/><rect x="4" y="68" width="18" height="26" rx="2"/><rect x="28" y="68" width="18" height="26" rx="2"/><rect x="54" y="68" width="18" height="26" rx="2"/><rect x="78" y="68" width="18" height="26" rx="2"/></svg>'
    },
    {
        id: 'grid-5col',
        minImages: 5,
        maxImages: 999,
        isGrid: true,
        layout: (count) => buildGridLayout(count, 5),
        thumbnail: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect x="6" y="6" width="16" height="41" rx="2"/><rect x="24" y="6" width="16" height="41" rx="2"/><rect x="42" y="6" width="16" height="41" rx="2"/><rect x="60" y="6" width="16" height="41" rx="2"/><rect x="78" y="6" width="16" height="41" rx="2"/><rect x="6" y="53" width="16" height="41" rx="2"/><rect x="24" y="53" width="16" height="41" rx="2"/><rect x="42" y="53" width="16" height="41" rx="2"/><rect x="60" y="53" width="16" height="41" rx="2"/><rect x="78" y="53" width="16" height="41" rx="2"/></svg>'
    }
];

let photos = [];
let layoutId;
let selection = -1;
let category = 'All layouts';
const past = [];
const future = [];
let importing = false;
let dragging;
const preview = byId('preview');
const frame = byId('merger-preview');
const dialog = byId('merger-modal');
const settings = ['ratio','width','height','fit','spacing','radius','backdrop','color','captions'];

function snapshot() {
    return {
        photos: photos.map(photo => ({...photo})), layoutId,
        settings: Object.fromEntries(settings.map(id => [id,byId(id).value]))
    };
}

function remember(state = snapshot()) {
    past.push(state);
    if (past.length > 15) past.shift();
    future.length = 0;
    updateHistory();
}

function travel(from, to) {
    if (!from.length) return;
    to.push(snapshot());
    const state = from.pop();
    photos = state.photos;
    layoutId = state.layoutId;
    for (const [key,value] of Object.entries(state.settings)) byId(key).value = value;
    refresh();
}

function updateHistory() {
    byId('undo').disabled = !past.length;
    byId('redo').disabled = !future.length;
    byId('history-bar').hidden = !photos.length && !past.length && !future.length;
    byId('merger-clear-btn').hidden = !photos.length;
    byId('merger-add-btn').hidden = !photos.length;
}

function available() {
    return templateLibrary.filter(t => photos.length >= t.minImages && (t.isGrid || photos.length <= t.maxImages));
}

function family(t) {
    if (t.isGrid || /grid|row-|two-by/.test(t.id)) return 'Grid';
    if (/panorama|banner/.test(t.id)) return 'Cinematic';
    if (/split|diptych/.test(t.id)) return 'Comparison';
    if (/focus|spotlight/.test(t.id)) return 'Social';
    return 'Editorial';
}

function renderLayouts() {
    const options = available();
    const groups = ['All layouts', ...new Set(options.map(family))];
    if (!groups.includes(category)) category = groups[0];
    byId('family').replaceChildren(...groups.map(group => new Option(group,group,false,group===category)));
    const buttons = options.filter(t => category === groups[0] || family(t) === category).map(t => {
        const btn = action('', () => {
            if (layoutId === t.id) return;
            remember();
            layoutId = t.id;
            selectPhoto(-1);
            for (const b of byId('merger-strip').children) b.setAttribute('aria-pressed', b === btn);
            renderPreview();
        });
        btn.innerHTML = t.thumbnail;
        btn.title = t.id.replaceAll('-', ' ');
        btn.dataset.template = t.id;
        btn.setAttribute('aria-label',btn.title);
        btn.setAttribute('aria-pressed',t.id===layoutId);
        return btn;
    });
    byId('merger-strip').replaceChildren(...buttons);
}

function dimensions() {
    const layout = templateLibrary.find(t => t.id === layoutId).layout(photos.length);
    let width = Math.max(...photos.map(i=>i.width)) * layout.columns;
    let height = Math.max(...photos.map(i=>i.height)) * layout.rows;
    const ratio = byId('ratio').value;
    if (ratio === 'custom') {
        width = Math.max(1, Math.min(32767,Math.round(+byId('width').value)));
        height = Math.max(1, Math.min(32767,Math.round(+byId('height').value)));
    } else if (ratio !== 'auto') {
        const [x,y] = ratio.split(':').map(Number);
        const factor = Math.max(1,Math.round(Math.max(width,height) / Math.max(x,y)));
        width = x * factor;
        height = y * factor;
    }
    return {layout,width,height};
}

function scaledSize(dims) {
    const edge = byId('edge').value;
    const limit = edge === 'auto' && dims.width*dims.height > 16777216 ? 4096 : Number(edge);
    const scale = edge === 'percent' ? byId('scale').value / 100 :
        limit ? limit / Math.max(dims.width,dims.height) : 1;
    return {width: Math.max(1,Math.round(dims.width*scale)),height: Math.max(1,Math.round(dims.height*scale)), scale};
}

function cellRect(dims, index) {
    const {rows,columns,cells} = dims.layout;
    const cell = cells[index];
    const width = dims.width / columns;
    const height = dims.height / rows;
    return {
        x:cell.col * width, y:cell.row * height,
        w:cell.colSpan * width, h:cell.rowSpan * height,
        polygon:getClipPolygonArray(cell.clip)
    };
}

function photoRect(dims, index) {
    const rect = cellRect(dims,index);
    const item = photos[index];
    const pad = Math.min(+byId('spacing').value, rect.w/3, rect.h/3);
    const w = rect.w - pad*2, h = rect.h - pad*2;
    const fit = item.fit || byId('fit').value;
    const factor = fit === 'Cover' ? Math.max(w/item.width,h/item.height) : Math.min(w/item.width,h/item.height);
    return {...rect, x:rect.x+pad, y:rect.y+pad, w, h,
        sw:(fit === 'Fill' ? w : item.width*factor)*item.zoom,
        sh:(fit === 'Fill' ? h : item.height*factor)*item.zoom};
}

function paintBackground(ctx,dims) {
    ctx.setTransform(ctx.canvas.width/dims.width,0,0,ctx.canvas.height/dims.height,0,0);
    const type = byId('backdrop').value;
    if (type === 'Transparent') return;
    ctx.fillStyle = byId('color').value;
    ctx.fillRect(0,0,dims.width,dims.height);
    if (type === 'Blurred') {
        // Blur a small backdrop once, including in browsers without canvas filters.
        const thumb = document.createElement('canvas');
        thumb.width = thumb.height = 20;
        thumb.getContext('2d').drawImage(photos[0].thumb,0,0,20,20);
        ctx.save();
        ctx.globalAlpha = .72;
        ctx.drawImage(thumb,0,0,dims.width,dims.height);
        ctx.restore();
    }
}

function paintPhoto(ctx,dims,index,image) {
    const {x,y,w,h,sw,sh,polygon} = photoRect(dims,index);
    const item = photos[index];
    ctx.save();
    ctx.beginPath();
    const radius = Math.min(+byId('radius').value,w/2,h/2);
    if (radius && ctx.roundRect) ctx.roundRect(x,y,w,h,radius);
    else ctx.rect(x,y,w,h);
    ctx.clip();
    if (polygon) {
        ctx.beginPath();
        polygon.forEach(([px,py],i)=>{
            if (i===0) ctx.moveTo(x+px*w,y+py*h);
            else ctx.lineTo(x+px*w,y+py*h);
        });
        ctx.closePath();
        ctx.clip();
    }
    ctx.drawImage(image,x+(w-sw)*item.x,y+(h-sh)*item.y,sw,sh);
    const mode = byId('captions').value;
    const caption = {Seed:item.seed,Model:item.model,Filename:item.file.name}[mode];
    if (present(caption)) {
        const size = Math.min(w/19,h/10);
        const center = polygon ? y+h*.52 : y+h-size;
        ctx.fillStyle = 'rgba(0,0,0,.72)';
        ctx.fillRect(x,center-size,w,size*2);
        ctx.fillStyle = '#fff';
        ctx.font = size+'px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(caption),x+w/2,center,w*.92);
    }
    ctx.restore();
}

function drawPreview(dims) {
    const ctx = preview.getContext('2d');
    ctx.resetTransform();
    ctx.clearRect(0,0,preview.width,preview.height);
    paintBackground(ctx,dims);
    photos.forEach((photo,i)=>paintPhoto(ctx,dims,i,photo.thumb));
}

function showAdjustment(id) {
    const value = byId(id).value;
    byId(id+'-val').textContent = id === 'zoom' ? Math.round(value*100)+'%' : value+' px';
}

function selectPhoto(index) {
    selection = index;
    byId('cell-tools').hidden = index < 0;
    const item = photos[index];
    if (item) {
        byId('zoom').value = item.zoom;
        showAdjustment('zoom');
        byId('cell-fit').value = item.fit;
    }
    byId('hint').textContent = item ? 'Photo ' + (index+1) + ' · Select another to swap, or tap again to deselect.' :
        'Drag to crop. Select two photos to swap them.';
    for (const btn of byId('cells').children) btn.setAttribute('aria-pressed',Number(btn.dataset.cell)===index);
}

function swapOrSelect(index) {
    if (selection < 0 || selection === index) return selectPhoto(selection === index ? -1 : index);
    remember();
    [photos[index],photos[selection]] = [photos[selection],photos[index]];
    selectPhoto(-1);
    renderPreview();
}

function renderPreview() {
    if (!photos.length || byId('collage-tab').hidden) return;
    const dims = dimensions();
    const scale = Math.min(frame.parentElement.clientWidth / dims.width, Math.min(innerHeight*.54,620)/dims.height);
    if (!scale) return;
    const density = Math.min(devicePixelRatio,2);
    frame.style.width = dims.width*scale+'px';
    frame.style.height = dims.height*scale+'px';
    preview.width = Math.max(1,Math.round(dims.width*scale*density));
    preview.height = Math.max(1,Math.round(dims.height*scale*density));
    drawPreview(dims);
    const cells = byId('cells');
    if (cells.childElementCount !== photos.length) {
        cells.replaceChildren(...photos.map((_,i)=>{
            const btn = action('',()=>swapOrSelect(i));
            btn.dataset.cell = i;
            return btn;
        }));
    }
    photos.forEach((item,i)=>{
        const {x,y,w,h,polygon} = cellRect(dims,i);
        const btn = cells.children[i];
        btn.style.clipPath = polygon ? 'polygon('+polygon.map(([x,y])=>x*100+'% '+y*100+'%').join(',')+')' : '';
        btn.setAttribute('aria-label','Photo '+(i+1)+' · '+item.file.name);
        btn.setAttribute('aria-pressed',selection===i);
        Object.assign(btn.style,{left:x*scale+'px',top:y*scale+'px',width:w*scale+'px',height:h*scale+'px'});
    });
    updateExport();
}

function refresh() {
    updateHistory();
    byId('merger-loaded').hidden = !photos.length;
    byId('merger-dropzone').hidden = !!photos.length;
    byId('custom-size').hidden = byId('ratio').value !== 'custom';
    byId('color-row').hidden = byId('backdrop').value === 'Transparent';
    byId('count').replaceChildren(dom('span',photos.length,'key-result'), photos.length === 1 ? ' image' : ' images');
    selectPhoto(-1);
    if (!photos.length) {
        byId('cells').replaceChildren();
        preview.width = 1;
        return;
    }
    showAdjustment('spacing');
    showAdjustment('radius');
    const choices = available();
    if (!choices.some(t=>t.id===layoutId)) {
        const fallback = photos.length === 1 ? 'grid-1col' : 'grid-4col';
        layoutId = choices.find(t => !t.isGrid && photos.length > 1)?.id || fallback;
    }
    category = 'All layouts';
    renderLayouts();
    renderPreview();
}

async function addPhotos(files, replaceIndex = -1) {
    if (!files.length || importing) return;
    importing = true;
    const loaded = [], errors = [];
    const status = byId('merger-status');
    const target = photos[replaceIndex];
    for (const file of files) {
        status.textContent = 'Opening ' + file.name;
        try {
            const img = await loadPhoto(file);
            const width = img.naturalWidth, height = img.naturalHeight;
            const ratio = Math.min(1, 900/Math.max(width,height));
            const thumb = document.createElement('canvas');
            thumb.width = Math.max(1,Math.round(width*ratio));
            thumb.height = Math.max(1,Math.round(height*ratio));
            thumb.getContext('2d').drawImage(img,0,0,thumb.width,thumb.height);
            img.removeAttribute('src');
            let meta = records.find(r => r.file === file);
            if (!meta && file.type === 'image/png') {
                try { meta = await inspect(file); }
                catch { /* Decoded pixels are still usable without a caption. */ }
            }
            const info = meta?.ai.fields;
            loaded.push({file,width,height,thumb,seed:info?.['Image seed'],model:info?.Model?.split?.(/[\\/]/).pop(),
                fit:'',zoom:1,x:.5,y:.5});
        } catch { errors.push(file.name); }
    }
    importing = false;
    status.textContent = errors.length ? 'Could not decode ' + errors.join(', ') + '. Try PNG or JPEG.' : '';
    if (!loaded.length || (target && target !== photos[replaceIndex])) return;
    remember();
    if (target) photos[replaceIndex] = loaded[0];
    else photos.push(...loaded);
    refresh();
}

function updateExport() {
    const dims = dimensions();
    const size = scaledSize(dims);
    byId('edge').options[0].text = dims.width*dims.height > 16777216 ? 'Auto · 4K' : 'Auto · Original';
    const label = size.width+' × '+size.height;
    byId('export-dims').textContent = label;
    byId('merger-modal-dims').textContent = label+' px';
    byId('percent').textContent = Math.round(size.scale*100)+'%';
    if (byId('edge').value !== 'percent') byId('scale').value = size.scale*100;
    const transparent = byId('backdrop').value==='Transparent';
    const format = byId('format');
    format.querySelector('option:nth-child(2)').disabled = transparent;
    if (transparent && format.value==='JPEG') format.value = 'PNG';
    byId('quality-row').hidden = format.value==='PNG';
    byId('quality-val').textContent = byId('quality').value+'%';
    const bytes = size.width*size.height*4;
    const large = bytes>64*1024*1024 || Math.max(size.width,size.height)>8192;
    const reduced = byId('edge').value === 'auto' && size.scale < 1;
    byId('export-info').textContent = reduced ? 'Scaled from '+dims.width+' × '+dims.height+' to reduce memory use.' : large ? 'Large canvas · '+formatSize(bytes)+' before encoding. Choose 2K or 4K for a smaller file.' :
        transparent ? 'Transparency requires PNG or WebP.' : '';
}

async function exportCollage() {
    const dims = dimensions();
    const {width,height} = scaledSize(dims);
    const format = byId('format').value.toLowerCase();
    const canvas = document.createElement('canvas');
    const status = byId('export-info');
    const form = dialog.querySelector('form');
    form.inert = true;
    dialog.oncancel = e=>e.preventDefault();
    try {
        if (width*height>100000000 || Math.max(width,height)>32767) throw new Error('Canvas too large. Try 4K or 2K.');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        paintBackground(ctx,dims);
        for (const [i,item] of photos.entries()) {
            status.textContent = 'Rendering '+(i+1)+' of '+photos.length;
            const img = await loadPhoto(item.file);
            paintPhoto(ctx,dims,i,img);
            img.removeAttribute('src');
        }
        const blob = await encodeCanvas(canvas,'image/'+format,byId('quality').value/100);
        downloadBlob(blob,'collage_'+Date.now()+'.'+format);
        byId('merger-status').textContent = 'Exported '+format.toUpperCase()+' · '+formatSize(blob.size);
        dialog.close();
    } catch (error) {
        status.textContent = error.message+' Try a smaller long edge.';
    } finally {
        canvas.width = 1;
        form.inert = false;
        dialog.oncancel = null;
    }
}

byId('merger-dropzone').onclick = byId('merger-add-btn').onclick = () => byId('merger-file-input').click();
byId('replace').onclick = () => byId('replace-input').click();
for (const id of ['merger-file-input','replace-input']) {
    byId(id).onchange = event => {
        addPhotos(Array.from(event.target.files), id === 'replace-input' ? selection : -1);
        event.target.value = '';
    };
}
bindDrop(byId('collage-tab'),files=>addPhotos(files));
byId('undo').onclick = () => travel(past,future);
byId('redo').onclick = () => travel(future,past);
byId('merger-clear-btn').onclick = () => {
    remember();
    photos = [];
    layoutId = null;
    byId('merger-status').textContent = '';
    refresh();
};
byId('remove').onclick = () => {
    remember();
    photos.splice(selection,1);
    refresh();
};
byId('reset').onclick = () => {
    remember();
    Object.assign(photos[selection],{fit:'',zoom:1,x:.5,y:.5});
    selectPhoto(selection);
    renderPreview();
};
byId('family').onchange = event => {
    category = event.target.value;
    renderLayouts();
};

// Group a continuous slider or number edit into one undo step.
for (const id of [...settings, 'cell-fit','zoom']) {
    const control = byId(id);
    let before;
    control.onfocus = control.onpointerdown = () => { before = snapshot(); };
    control.oninput = () => {
        if (before) remember(before);
        before = null;
        if (id === 'cell-fit') photos[selection].fit = control.value;
        if (id === 'zoom') photos[selection].zoom = +control.value;
        if (['spacing','radius','zoom'].includes(id)) showAdjustment(id);
        byId('custom-size').hidden = byId('ratio').value !== 'custom';
        byId('color-row').hidden = byId('backdrop').value === 'Transparent';
        renderPreview();
    };
    control.onchange = () => { before = snapshot(); };
    control.onblur = () => { before = null; };
}

const cells = byId('cells');
cells.onpointerdown = event => {
    const btn = event.target.closest('button');
    if (!btn || !event.isPrimary || event.button !== 0) return;
    btn.setPointerCapture(event.pointerId);
    const index = Number(btn.dataset.cell);
    const {x,y} = photos[index];
    dragging = {index,x,y,left:event.clientX,top:event.clientY,id:event.pointerId};
};
cells.onpointermove = event => {
    if (!event.buttons || event.pointerId !== dragging?.id) return;
    const dx = event.clientX-dragging.left, dy = event.clientY-dragging.top;
    if (!dragging.moved && Math.hypot(dx,dy) < 5) return;
    const dims = dimensions();
    const {w,h,sw,sh} = photoRect(dims,dragging.index);
    const factor = dims.width/frame.getBoundingClientRect().width;
    const move = (position,delta,space) => Math.abs(space) < .01 ? position :
        Math.max(0,Math.min(1,position+delta*factor/space));
    const x = move(dragging.x,dx,w-sw), y = move(dragging.y,dy,h-sh);
    if (!dragging.moved) {
        if (x === dragging.x && y === dragging.y) return;
        remember();
        dragging.moved = true;
        selectPhoto(dragging.index);
    }
    Object.assign(photos[dragging.index],{x,y});
    drawPreview(dims);
};
cells.onpointercancel = () => { dragging = null; };
cells.addEventListener('click', event => {
    if (dragging?.moved && event.detail) event.stopPropagation();
    dragging = null;
}, true);
for (const id of ['edge','scale','quality','format']) {
    byId(id).oninput = () => {
        if (id === 'scale') byId('edge').value = 'percent';
        updateExport();
    };
}
byId('merger-download-btn').onclick = () => {
    updateExport();
    dialog.showModal();
};
byId('merger-modal-confirm').onclick = exportCollage;
window.addEventListener('resize',renderPreview);
window.addEventListener('hashchange',renderPreview);
new ResizeObserver(renderPreview).observe(frame.parentElement);
refresh();
