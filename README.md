# แกไขไฟล package.json

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "lint": "eslint .",
  "preview": "vite preview"
},
```

# เป็น

```json
"scripts": {
  "dev": "vite --host --port 5599",
  "build": "vite build",
  "lint": "eslint .",
  "preview": "vite preview"
},
```

---

# Direcpage

### Package installation

```bash
npm install react-router-dom
```

## วิธีการใช้งาน react router documentation

react-router-dom คือ แพคเกจที่ให้การใช้งาน routing ในแอพพลิเคชัน React โดยใช้ JSX และ React Hooks เพื่อจัดการเส้นทางและการเปลี่ยนแปลงหน้าภายในแอพพลิเคชัน

```javascript
import React from 'react';
import PageA from './screens/PageA';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PageA />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
```

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
