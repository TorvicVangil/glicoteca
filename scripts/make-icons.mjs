import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

const svg = (pad) => `
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#f7f1e8"/>
  <g transform="translate(256 ${256 + pad * 0.1}) scale(${1 - pad / 256})">
    <path d="M0 -150 C 70 -40 120 20 120 85 A 120 120 0 1 1 -120 85 C -120 20 -70 -40 0 -150 Z"
      fill="#2a72de"/>
    <path d="M-45 60 L -10 60 M-45 95 L 25 95" stroke="#f7f1e8" stroke-width="22" stroke-linecap="round"/>
  </g>
</svg>`

mkdirSync('public/icons', { recursive: true })
await sharp(Buffer.from(svg(0))).resize(512, 512).png().toFile('public/icons/icon-512.png')
await sharp(Buffer.from(svg(0))).resize(192, 192).png().toFile('public/icons/icon-192.png')
// maskable: conteúdo com margem de segurança (~20%)
await sharp(Buffer.from(svg(104))).resize(512, 512).png().toFile('public/icons/icon-512-maskable.png')
console.log('icons ok')
