# GROVES — Open-Source Nuclear Toolchain Catalog

[![tools](https://img.shields.io/badge/tools-43-7dba8f)](./tools.json)
[![domains](https://img.shields.io/badge/domains-9-6c8f7d)](./tools.json)
[![license: CC0](https://img.shields.io/badge/catalog-CC0--1.0-lightgrey)](./LICENSE)

A curated, link-only map of trusted **open-source** tools for reactor physics and
nuclear engineering — neutron/photon transport, nuclear data, depletion, multiphysics,
thermal-hydraulics, geometry, visualization, and uncertainty analysis.

GROVES **links out** to each project's own home. It hosts nothing, runs nothing, and
re-publishes no one's code. A browsable version lives at
**[reactormc.net/groves](https://reactormc.net/groves)**.

### What belongs here
- Genuinely **open-source** licenses (MIT, BSD, Apache, (L)GPL, …). Proprietary codes
  (MCNP, Serpent, PHITS, TRIPOLI) are deliberately absent — they are not open source.
- Projects with a real, verifiable repository. If a license cannot be verified it is
  listed as `See repo`.

### What this is not
A listing is **not an endorsement** and says nothing about correctness, validation, or
fitness for a given analysis. Verify everything against each project's own documentation.

> **Maintainers:** edit [`tools.json`](./tools.json), then run `npm run generate` to
> rebuild this file. Do not hand-edit below this line. See [CONTRIBUTING.md](./CONTRIBUTING.md).


## Contents

- [Transport solvers](#transport-solvers) (7)
- [Nuclear data & cross sections](#nuclear-data-cross-sections) (7)
- [Depletion & fuel cycle](#depletion-fuel-cycle) (6)
- [Multiphysics frameworks](#multiphysics-frameworks) (4)
- [Thermal-hydraulics & CFD](#thermal-hydraulics-cfd) (4)
- [Geometry, CAD & meshing](#geometry-cad-meshing) (6)
- [Visualization & post-processing](#visualization-post-processing) (3)
- [Deck I/O & Python tooling](#deck-i-o-python-tooling) (4)
- [Uncertainty, optimization & PRA](#uncertainty-optimization-pra) (2)

## Transport solvers

_Monte Carlo and deterministic neutron/photon transport — the engines that solve the Boltzmann equation for flux, power, and k-effective._

| Tool | What it does | License | Language | Maintainer |
| --- | --- | --- | --- | --- |
| [Celeritas](https://github.com/celeritas-project/celeritas) | GPU-accelerated Monte Carlo radiation transport for detector and shielding simulation, built to interoperate with Geant4. | Open source | C++ / CUDA | Celeritas project (DOE labs) |
| [DRAGON5 / DONJON5](https://merlin.polymtl.ca/version5.htm) | A 35-year lattice code (DRAGON: collision probability, MOC, SN) plus full-core diffusion (DONJON), scripted with CLE-2000. | LGPL | Fortran | Polytechnique Montréal |
| [KOMODO](https://github.com/imronuke/KOMODO) | Open nodal core simulator: static and transient multigroup diffusion with thermal-hydraulic feedback, rod ejection, boron search. | MIT | Fortran | I. Kurniawan (ADPRES successor) |
| [MC/DC](https://github.com/mcdc-project/mcdc) | Python Monte Carlo accelerated by Numba — time-dependent and eigenvalue transport aimed at rapid methods R&D at HPC scale. | BSD-3-Clause | Python / Numba | CEMeNT / CARRE |
| [OpenMC](https://github.com/openmc-dev/openmc) | Flagship open-source continuous-energy Monte Carlo transport — CSG and CAD geometry, built-in depletion, HDF5 data. | MIT | C++ / Python | OpenMC community (started at MIT) |
| [OpenMOC](https://github.com/mit-crpg/OpenMOC) | Deterministic 2D method of characteristics for heterogeneous assembly and full-core flux and k-effective. | MIT | C++ / Python | MIT CRPG |
| [SCONE](https://github.com/CambridgeNuclear/SCONE) | Object-oriented Monte Carlo built to test and develop reactor-physics methods before they graduate to production codes. | MIT | Fortran | Cambridge Nuclear Energy Group |

## Nuclear data & cross sections

_Turn evaluated ENDF files into the cross-section libraries a transport code can read, and read/sample/manipulate the data itself._

| Tool | What it does | License | Language | Maintainer |
| --- | --- | --- | --- | --- |
| [ENDFtk](https://github.com/njoy/ENDFtk) | Read, write, and manipulate every ENDF-6 format from Python or C++ — the base for building nuclear-data applications. | BSD-3-Clause | C++ / Python | Los Alamos National Laboratory |
| [FRENDY](https://rpg.jaea.go.jp/main/en/program_frendy/) | JAEA's nuclear data processing system — ACE and multigroup libraries from ENDF with a simple input. | BSD-2-Clause | C++ | JAEA |
| [FUDGE](https://github.com/LLNL/fudge) | LLNL's GNDS toolkit — translate, view, modify, and process evaluated nuclear data in the modern GNDS format. | BSD-3-Clause | Python | Lawrence Livermore National Laboratory |
| [NCrystal](https://github.com/mctools/ncrystal) | Thermal-neutron transport in crystals, mesophases, and nanomaterials — Bragg and inelastic scattering, with hooks into OpenMC, Geant4, and McStas. | Apache-2.0 | C++ / Python | NCrystal developers (ESS) |
| [NJOY2016](https://github.com/njoy/NJOY2016) | The standard ENDF-to-ACE processing workhorse — resonance reconstruction, Doppler broadening, thermal scattering, ACE output. | BSD-3-Clause | Fortran | Los Alamos National Laboratory |
| [NJOY21](https://github.com/njoy/NJOY21) | Modern component-based NJOY wrapping NJOY2016, with an input parser and the ENDFtk / ACEtk toolkits. | BSD-3-Clause | C++ / Python | Los Alamos National Laboratory |
| [SANDY](https://github.com/luca-fiorito-11/sandy) | Stochastic sampling of nuclear data and covariances — perturbed ENDF libraries for data uncertainty propagation. | MIT | Python | L. Fiorito |

## Depletion & fuel cycle

_Isotopic burnup and activation over time, and simulation of material flow through a whole fuel cycle._

| Tool | What it does | License | Language | Maintainer |
| --- | --- | --- | --- | --- |
| [ADDER](https://github.com/anl-rtr/adder) | Advanced Dimensional Depletion for Engineering of Reactors — wraps a transport solver with depletion and reactivity-control modeling. | Open source | Python | Argonne National Laboratory |
| [Cyclus](https://github.com/cyclus/cyclus) | Agent-based nuclear fuel cycle simulator — model material flow through facilities with pluggable archetypes (Cycamore). | BSD-3-Clause | C++ / Python | University of Wisconsin-Madison |
| [ONIX](https://onix-documentation.readthedocs.io/) | Open isotopic depletion in Python — OpenMC-coupled or standalone, with a full reactor-physics package and no export restrictions. | MIT | Python | ONIX project |
| [OpenMC depletion](https://docs.openmc.org/en/stable/usersguide/depletion.html) | Transport-coupled or standalone burnup built into OpenMC — CRAM Bateman solvers over your transport results. | MIT | Python | OpenMC community |
| [PyNE](https://github.com/pyne/pyne) | The nuclear engineering toolkit — nuclide data, transmutation, material handling, and I/O for many standard codes. | BSD-3-Clause | Python / C++ | PyNE community |
| [radioactivedecay](https://github.com/radioactivedecay/radioactivedecay) | Radioactive decay calculations in Python — 1252 nuclides, decay chains, branching, and activities from ICRP-107 and other datasets. | MIT | Python | radioactivedecay developers |

## Multiphysics frameworks

_Couple neutronics to heat transfer, fluids, and fuel mechanics — the frameworks behind modern advanced-reactor analysis._

| Tool | What it does | License | Language | Maintainer |
| --- | --- | --- | --- | --- |
| [ARMI](https://github.com/terrapower/armi) | Reactor analysis automation framework — orchestrates geometry, depletion, and plugin physics (including OpenMC) across a shared core model. | Apache-2.0 | Python | TerraPower |
| [Cardinal](https://github.com/neams-th-coe/cardinal) | Wraps the NekRS CFD code and the OpenMC transport code inside MOOSE for geometry-agnostic high-fidelity coupling. | Open source | C++ | NEAMS / ANL |
| [GeN-Foam](https://gitlab.com/foamForNuclear) | OpenFOAM-based reactor safety multiphysics — point kinetics/diffusion/SP3/SN neutronics with one- and two-phase TH and thermomechanics. | GPL | C++ | foamForNuclear (EPFL) |
| [MOOSE](https://github.com/idaholab/moose) | INL's finite-element multiphysics framework — the backbone under Griffin, BISON, Pronghorn, Sockeye, and many reactor apps. | LGPL-2.1 | C++ | Idaho National Laboratory |

## Thermal-hydraulics & CFD

_Compute the coolant flow and heat transfer that feed temperature and density back into the neutronics._

| Tool | What it does | License | Language | Maintainer |
| --- | --- | --- | --- | --- |
| [code_saturne](https://www.code-saturne.org/) | EDF's general-purpose CFD code — single- and multiphase flow with heat transfer at industrial scale. | GPL | C / Fortran / Python | EDF |
| [Nek5000 / NekRS](https://github.com/Nek5000/nekRS) | Spectral-element CFD for conjugate heat transfer and turbulence; NekRS is the GPU-oriented successor, both built for HPC. | BSD-3-Clause | Fortran / C++ | Argonne National Laboratory |
| [OpenFOAM](https://www.openfoam.com/) | General finite-volume CFD with an extensible solver API — the basis for many custom nuclear thermal-hydraulics solvers. | GPL | C++ | OpenFOAM Foundation / ESI |
| [TrioCFD / TRUST](https://sourceforge.net/projects/trust-platform/) | CEA's massively parallel, object-oriented fluid-mechanics and thermal-hydraulics platform (TRUST) and its CFD application (TrioCFD). | BSD | C++ | CEA |

## Geometry, CAD & meshing

_Build models from CAD, mesh them, and run Monte Carlo transport directly on the resulting geometry._

| Tool | What it does | License | Language | Maintainer |
| --- | --- | --- | --- | --- |
| [cad_to_dagmc](https://github.com/fusion-energy/cad_to_dagmc) | Convert STEP files or CadQuery assemblies into DAGMC h5m, VTK, and Gmsh meshes ready for neutronics. | MIT | Python | fusion-energy |
| [DAGMC](https://github.com/svalinn/DAGMC) | Run Monte Carlo transport directly on CAD models — integrated with OpenMC, MCNP, Geant4, FLUKA, and more. | Open source | C++ / Python | Svalinn (UW-Madison) |
| [GEOUNED](https://github.com/GEOUNED-org/GEOUNED) | Convert CAD to CSG and CSG to CAD for MCNP, OpenMC, Serpent, and PHITS — closing the gap between CAD models and Monte Carlo geometry. | EUPL-1.2 | Python | GEOUNED project (F4E) |
| [Gmsh](https://gmsh.info/) | Three-dimensional finite-element mesh generator with a built-in CAD engine and scripting — the meshing backbone of many workflows. | GPL | C++ | C. Geuzaine & J.-F. Remacle |
| [Paramak](https://github.com/fusion-energy/paramak) | Parametric 3D CAD and neutronics models of fusion reactors — produces CadQuery objects ready to convert to DAGMC. | MIT | Python | fusion-energy |
| [Stellarmesh](https://github.com/Thea-Energy/stellarmesh) | Meshing library for nuclear workflows — import CAD/STEP/BREP, mesh with Gmsh or OpenCASCADE, and write DAGMC geometry. | MIT | Python | Thea Energy |

## Visualization & post-processing

_Inspect geometry, debug overlaps, and turn statepoints and mesh tallies into plots you can read._

| Tool | What it does | License | Language | Maintainer |
| --- | --- | --- | --- | --- |
| [OpenMC Plotter](https://github.com/openmc-dev/plotter) | Graphical geometry and tally explorer for OpenMC — slice plots, overlap debugging, DAGMC view, and source-site plotting. | MIT | Python | OpenMC community |
| [ParaView](https://www.paraview.org/) | VTK-based scientific visualization — opens the VTK/mesh output of OpenMC, DAGMC, MOOSE, and the CFD codes. | BSD-3-Clause | C++ | Kitware & national labs |
| [serpent-tools](https://github.com/CORE-GATECH-GROUP/serpent-tools) | Python parsers for Serpent output — depletion, detectors, group constants, and history files as tidy NumPy-backed objects. | MIT | Python | serpent-tools team (Georgia Tech) |

## Deck I/O & Python tooling

_Read, edit, and generate input decks programmatically, and glue the rest of the ecosystem together._

| Tool | What it does | License | Language | Maintainer |
| --- | --- | --- | --- | --- |
| [MontePy](https://github.com/idaholab/montepy) | User-friendly Python library to read, edit, and write MCNP input files with an object model for cells, surfaces, and materials. | Open source | Python | Idaho National Laboratory |
| [numjuggler](https://github.com/travleev/numjuggler) | Command-line utility to renumber and transform cells, surfaces, materials, and universes in MCNP decks. | Open source | Python | A. Travleev |
| [openmc_mcnp_adapter](https://github.com/openmc-dev/openmc_mcnp_adapter) | Convert MCNP input files into OpenMC classes and XML — surfaces, cells, materials, and lattices in a single pass. | MIT | Python | OpenMC community |
| [WATTS](https://github.com/watts-dev/watts) | Workflow and Template Toolkit for Simulation — parameterize inputs and couple MOOSE, OpenMC, Serpent, and more from one Python script. | MIT | Python | Argonne National Laboratory |

## Uncertainty, optimization & PRA

_Wrap any solver in sampling, sensitivity, calibration, optimization, and probabilistic risk analysis._

| Tool | What it does | License | Language | Maintainer |
| --- | --- | --- | --- | --- |
| [Dakota](https://github.com/snl-dakota/dakota) | Sandia's optimization and UQ toolkit — sampling, reliability, sensitivity, calibration, and design exploration around any solver. | LGPL | C++ | Sandia National Laboratories |
| [RAVEN](https://github.com/idaholab/raven) | INL's risk-analysis framework — UQ, regression, probabilistic risk assessment, data analysis, and model optimization. | Apache-2.0 | Python | Idaho National Laboratory |

## Contributing

Found a tool that belongs here, or a detail that is wrong? See
[CONTRIBUTING.md](./CONTRIBUTING.md). The short version: edit `tools.json`, run
`npm run generate`, open a PR.

`npm run scan` queries GitHub for candidate projects (by topic, stars, license, and
recent activity) and prints the ones not already in the catalog — a starting point for
triage, not an auto-accept.

## Sources

Entries were cross-checked against each project's repository, the IAEA ONCORE
"Open-source Nuclear Codes for Reactor Analysis" list, and the 2024 IAEA report on
open-source modelling and simulation tools for reactor analysis.

---

<sub>Catalog data is CC0-1.0 — copy it, fork it, build on it. Generated from `tools.json`
by `scripts/generate-readme.mjs`.</sub>
