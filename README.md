<div align="right">
  <img src="https://img.shields.io/badge/Turborepo-EF4444?style=flat-square&logo=turborepo&logoColor=white" alt="Turborepo" />
  <img src="https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white" alt="NestJS" />
  <img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="NextJS" />
  <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white" alt="Supabase" />
</div>

```text
   ____      _    ___ _____ 
  / ___| ___| | _|_ _|_   _|
 | |    / _ \ |/ /| |  | |  
 | |___|  __/   < | |  | |  
  \____|\___|_|\_\___| |_|  
```

### A Unified Resource Sharing Platform For Everyone

Hey there. Welcome to the codebase for **CekIT**. 

We are building a unified space for sharing resources. The project is currently a heavy work in progress, but the foundation is laid out. Feel free to "CekIT" out, poke around the code, or spin it up locally.

---

### Checkpoints

We are currently tracking against the following milestones to get the core system operational:

- [x] Turborepo initialization with NestJS and NextJS
- [ ] Mikro-ORM and Supabase setup (ongoing)
- [ ] Auth System with JWT refresh and revoke tokens (ongoing)
- [ ] NextJS frontend (ongoing)

---

### Frontend Architecture

Our frontend isn't just a static interface; it is being designed with a highly interactive **Micro Frontend (MFE) Architecture**. To keep the experience fluid and visually engaging, we are integrating:

* **Lenis:** For seamless, smooth scrolling.
* **GSAP:** For timeline-based, robust animations.
* **Custom React3Fiber:** To bring 3D elements to the browser.
* **AnimeJS:** For lightweight, complex UI motion.
* **Custom Assets:** Purpose-built graphics and models.

---

### Running Locally

If you want to run the development environment, make sure you are pulling from the correct working branch. 

1. Clone the repository and checkout the `LocalRepo` branch:
```bash
git clone -b LocalRepo [https://github.com/your-username/CekIT.git](https://github.com/your-username/CekIT.git)
cd CekIT
```

2. Install the workspace dependencies:
```bash
pnpm install
# or if you prefer npm: npm install
```

3. Start the development servers:
```bash
pnpm run dev
# or if you prefer npm: npm run dev
```