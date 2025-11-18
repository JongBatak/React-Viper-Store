# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  <div align="center">
    <img src="src/assets/react.svg" alt="React" width="220" style="opacity:0.12;margin-top:8px;" />

    <h1>React Viper Store</h1>

    <p>
      Minimal React + TypeScript + Vite starter tailored for the Viper Store demo.
      This repo includes custom components (InfiniteMenu, CircularGallery, ProfileCard) and a small set of styles.
    </p>

    <p>
      <a href="#getting-started">Getting started</a> •
      <a href="#technologies">Technologies</a> •
      <a href="#license">License</a>
    </p>
  </div>

  ## Technologies

  <p align="center">
    <a href="https://react.dev"><img src="src/assets/react.svg" alt="React" width="48"/></a>
    <a href="https://www.typescriptlang.org"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript" width="48" style="margin-left:12px;"/></a>
    <a href="https://vitejs.dev"><img src="https://vitejs.dev/logo.svg" alt="Vite" width="48" style="margin-left:12px;"/></a>
    <a href="https://tailwindcss.com"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg" alt="Tailwind" width="48" style="margin-left:12px;"/></a>
    <a href="https://www.framer.com/motion/"><img src="https://framerusercontent.com/images/brand/framer.svg" alt="Framer Motion" width="48" style="margin-left:12px;"/></a>
  </p>

  ---

  ## Getting Started

  Install dependencies and run the dev server:

  ```bash
  npm install
  npm run dev
  ```

  Build for production:

  ```bash
  npm run build
  ```

  ## About this Template

  This project is a small Vite + React + TypeScript starter. It includes example components and a bespoke demo layout used while building the Viper Store landing experience.

  If you want the large React logo removed from the application UI and only present here in the README, it's already handled — the runtime UI uses the logo as a background accent in the hero; this README shows the logo for documentation only.

  ## License

MIT License

Copyright (c) 2025 JongBatak

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
