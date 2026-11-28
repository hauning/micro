import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build` → 일반 배포용(dist), `npm run build:single` → 한 파일 HTML(dist-single)
export default defineConfig(({ mode }) => ({
  base: './', // GitHub Pages(사용자명.github.io/저장소명/)에서도 경로가 맞도록 상대 경로 사용
  plugins: mode === 'single' ? [react(), viteSingleFile()] : [react()],
  build: mode === 'single' ? { outDir: 'dist-single' } : {},
}))
