# CircuitLoft

CircuitLoft is an open-source 3D electronics workbench, circuit simulator, and PCB editor. Build a circuit on a virtual breadboard, inspect it in the schematic editor, or lay it out as a PCB.

[Live Demo](https://amirmahdi-abd.github.io/circuitloft/)

## Get started

Use [Node.js 24 LTS](https://nodejs.org/) with npm and a browser with WebGL 2 support. The included GLB models are ready to use.

```sh
git clone https://github.com/Amirmahdi-ABD/circuitloft.git
cd circuitloft
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). In Windows PowerShell, use `npm.cmd ci` and `npm.cmd run dev` if `npm` is blocked by the PowerShell execution policy.

To try a complete circuit, open the Labs panel, choose an introductory electronics lab, and use its auto-build option. Start simulation and inspect the circuit with the virtual bench instruments. Use the language menu to switch between English and Persian.

## Build and test

```sh
npm run typecheck
npm test
npm run build
npm run preview
```

Vite writes the static site to `dist/`. `npm run preview` serves that build at [http://localhost:4173](http://localhost:4173). You can deploy `dist/` to a static web host at the site root or under a subdirectory. The optional `VITE_ISSUES_URL` build variable overrides the feedback dialog's issue tracker URL.

See [Contributing](CONTRIBUTING.md) for the branch workflow, [LICENSE](LICENSE) for the source code license, and [Third-party notices](THIRD_PARTY_NOTICES.md) for models, brands, and dependencies.
