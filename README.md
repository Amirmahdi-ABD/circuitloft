# CircuitLoft

CircuitLoft is an open-source 3D electronics workbench, circuit simulator, and PCB editor. Build a circuit on a virtual breadboard, inspect it in the schematic editor, or lay it out as a PCB.

[Live Demo](https://amirmahdi-abd.github.io/circuitloft/)

![CircuitLoft's 3D workbench showing a breadboard amplifier wired to a virtual oscilloscope, power supply, and signal source](docs/images/circuitloft-3d-workbench.jpg)

*The analog BJT amplifier running in the live 3D demo.*

## Quick Preview

https://github.com/user-attachments/assets/c6ff0c4a-53c7-48a7-bf42-54c49a29738e

*A short walkthrough of the interactive 3D workbench in action.*

## Key Features

- **Unified Workspace:** Build circuits on a virtual 3D breadboard, inspect them in the schematic editor, and lay them out as a PCB within a single environment.
- **Virtual Bench Instruments:** Test and observe circuits with integrated tools including a virtual oscilloscope, power supply, and signal source.
- **Browser-Based 3D Engine:** Built with WebGL 2 and Vite for interactive circuit visualization directly in the browser.
- **Bilingual UI:** Supports both English and Persian interfaces.

## Planned Tracks

Development is expanding beyond the core electronics workbench toward:

- Digital systems
- Power electronics
- RF and telecommunications

## Why I built CircuitLoft

CircuitLoft is my first open-source project. I started it during my electrical engineering studies to help students across all electrical engineering specializations get more hands-on practice with the concepts they learn in class.

## Project status and roadmap

Electronics is the current focus, and the workbench and labs are still in development. The next step is to improve the electronics experience and add more hands-on experiments. From there, I plan to build out the tracks for digital and embedded systems, power electronics, and telecommunications and RF, and gradually extend the project to other specializations. There’s still a long way to go before CircuitLoft can offer a useful set of labs across the whole field.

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

## Acknowledgments

Thank you to the professors and students who helped build and shape CircuitLoft, especially my fellow students at my university. I’m grateful for the time and ideas you shared along the way.
