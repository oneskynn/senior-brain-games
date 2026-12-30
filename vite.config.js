import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' : 홈페이지의 어느 하위 폴더에 올려도 동작하도록 상대 경로를 사용한다.
export default defineConfig({ base: './', plugins: [react()] })
