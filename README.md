Minimal repo of a remote app and a shell app, 
written in Vue 3.


1. Clone the repository:
```bash
git clone <repository-url>
cd demo-module-federation-vue
```

2. Install dependencies:
```bash
cd apps/shell
pnpm install

cd apps/remote_app
pnpm install
```

3. Run apps
```bash
cd apps/shell
pnpm dev

cd apps/remote_app
pnpm dev
```

The apps run at:
- **Shell** at http://localhost:3000
- **Remote_App** at http://localhost:3005