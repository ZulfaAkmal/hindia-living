import path from 'path'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        babel({ presets: [reactCompilerPreset()] }),
        tailwindcss()
    ],

    resolve: {
        alias: {
            css: path.resolve(__dirname, './src/css'),
            components: path.resolve(__dirname, './src/views/components'),
            layouts: path.resolve(__dirname, './src/views/layouts'),
            pages: path.resolve(__dirname, './src/views/pages'),
            assets: path.resolve(__dirname, './src/assets'),
            hooks: path.resolve(__dirname, './src/views/components/hooks')
        }
    }
})