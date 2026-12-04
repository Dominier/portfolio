const { PHASE_DEVELOPMENT_SERVER } = require('next/constants')

/** @type {(phase: string) => import('next').NextConfig} */
module.exports = (phase) => ({
    output: 'export',
    basePath: process.env.PAGES_BASE_PATH || '',
    images: { unoptimized: true },
    // Keep production builds from replacing files the dev server is serving.
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
})
