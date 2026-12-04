# Claims map: jasonstaker.dev (draft for Jason's copy review)

Every factual line on the site, mapped to the info-doc claim(s) that support it. Sources:
`../info-doc/01_CANONICAL_FACTS.md` (CF) and `../info-doc/entries/*.md` (claim IDs). Lines that rest on a
decision Jason made for the website, not on a claim row, are marked **Jason** with the date.
Status: draft, 2026-12-04. Nothing here is final until Jason approves the copy.

## Global

| Where | Line | Source |
|---|---|---|
| Header, footer, titles | Jason Staker | CF Identity |
| Footer, hero, Resume page | jason.staker@yahoo.com · linkedin.com/in/jstaker · github.com/jasonstaker | CF Identity |
| Footer | B.Sc. Computer Science, University of British Columbia, expected December 2028 | CF Education; graduation-date rule (off-cycle target, so December 2028 only) |
| Footer | Transport Canada Advanced RPAS certificate, March 2026 | CF Certifications |
| Landing lede (**placeholder**) | Computer science student at UBC. I write C++ simulation and onboard autonomy software. | CF Education; SIM-C01; UAS-C01, UAS-C08 (wording per 00_RULES §5: "onboard autonomy software") |

## Landing: hero sources and plates

| Line | Source |
|---|---|
| Rocket Flight Simulator · Jun 2026 | SIM title; CF dates (SIM start 2026-06) |
| UBC UAS Autonomous Approach · Sep 2025 | UAS entry; CF dates (UAS start 2025-09) |
| Schwarzschild Ray Tracer · Jul 2025 | RT entry; CF dates (RT start 2025-07) |
| 2D Physics Engine · May 2025 | PHY entry; CF dates (PHY start 2025-05) |
| Plate summaries | Same as the Selected work summaries below |
| Rocket readout: Integrator, RK4, C++ template | SIM-C02 |
| Rocket readout: Motor data, AeroTech J415W, 26 points | SIM-C05 |
| Rocket readout: Atmosphere, US Standard 1976, 7 layers | SIM-C08 |

## Landing: Selected work

Each spread and project page also shows "Started <Mon YYYY>" from the same CF start dates.

| Line | Source |
|---|---|
| Rocket: A C++17 point-mass (3-DOF) flight simulator for high-power rockets. | SIM role_one_line; SIM-C01; SIM Context ("high-power rockets") |
| Rocket: In progress | SIM end: ongoing |
| Rocket: Updated Aug 2026 | SIM-C01 (last commit 2026-08-22) |
| Rocket: C++17 · Eigen · GoogleTest · CMake | SIM-C01, SIM-C10, SIM-C11, SIM-C13 |
| Thrust curve: J415W measured points, burnout 3.358 s, total impulse 1,290.54 N·s; data credit ThrustCurve.org | SIM-C05, SIM-C07; data file `rocket-sim/config/AeroTech_J415W.eng` (source line credits ThrustCurve.org) |
| UAS: Two ROS 2 nodes that ran on the drone's Jetson Nano companion computer and were flown at AEAC 2026. | UAS-C01, UAS-C08 |
| UAS: Done | **Jason, 2026-12-04**: the 2025–26 nodes are complete. The UAS entry itself stays ongoing (autonomy sub-team 2026–27), so the Experience entry still reads "to Present". |
| UAS: no "Updated" date | Removed 2026-12-04: the only date on record (last_reviewed 2026-10-16) is a record-review date, and info-doc has no AEAC 2026 date. The spread and facts list show "Done · Started Sep 2025". |
| UAS: ROS 2 · Python · MAVROS · RealSense | UAS-C01, UAS-C08, UAS-C09 |
| UAS schematic: stepped approach, dwell, stand-off, altitude limits (labeled "Schematic") | UAS-C03, UAS-C04, UAS-C06 |
| Ray tracer: A C++17 renderer that integrates null geodesics in the Schwarzschild metric to render a non-rotating black hole. | RT-C01 |
| Ray tracer: Done · Updated Aug 2025 | CF dates (RT end 2025-08) |
| Ray tracer: C++17 · OpenMP · GoogleTest · CMake | RT-C01, RT-C02, RT-C03, RT-C04 |
| Physics: A real-time C++17 rigid-body engine with quadtree collision detection that handles about 1,000 entities at 60 FPS. | PHY-C01, PHY-C02, PHY-C03 |
| Physics: Done · Updated Jun 2025 | CF dates (PHY end 2025-06) |
| Physics: C++17 · SFML | PHY-C01 |
| Physics video | Asset from the 2d-physics-demo repo GIF (cropped). Not a claim. |

## Landing: Experience

| Line | Source |
|---|---|
| Software Developer Co-op, Platform Framework team · Visier Inc. · Sep 2026 to Apr 2027 | CF Roles (VIS) |
| Authentication and account-management code in a multi-tenant platform, shipped through pull requests with unit tests. | VIS-C11 |
| Software Developer (Contract) · Staker Legal Technology · May 2026 to Present | CF Roles (LEG) |
| Sole developer of a Python document-generation system for a California trust-administration practice. | LEG-C01 |
| Its notice engine encodes 18 named legal rules, each with its statutory citation. | LEG-C10 |
| Software team, Autonomy · UBC Uncrewed Aircraft Systems · Sep 2025 to Present | CF Roles (UAS) |
| Wrote two ROS 2 nodes that ran on the Jetson Nano and flew at AEAC 2026, | UAS-C01, UAS-C08 |
| where the team placed 4th overall. | UAS-C11; "self-reported" dropped on the site per **Jason** (Chunk 5 plan), team attribution kept |
| Software / Business Development Intern · HOTB Software Solutions · May 2025 to Sep 2025 | CF Roles (HB25) |
| Built a desktop RFP scraper covering 48 U.S. states plus D.C. and 42 major counties, cutting manual retrieval time by ~80%. | HB25-C01, HB25-C02, HB25-C04 (the "~" is kept) |
| Quality Assurance Intern · HOTB Software Solutions · Jun 2023 to Jul 2023 | CF Roles (HB23) |
| Automated 50+ Postman API test scripts across QA, Stage and Prod environments. | HB23-C01 |

## Project page: Rocket Flight Simulator

| Line | Source |
|---|---|
| Overview: all 11 commits, June to August 2026; integrates a vertical launch using its thrust, motor-mass and gravity models | SIM-C01; SIM-C10, SIM-C05, SIM-C06, SIM-C09 |
| RK4 integrator as a C++ template over state type and derivative function | SIM-C02 |
| Propulsion model from RASP .eng test-stand data (J415W, 26 points), piecewise-linear interpolation | SIM-C05 |
| Propellant mass from delivered impulse, cumulative-impulse array by trapezoidal integration | SIM-C06 |
| Seven-layer US Standard Atmosphere 1976 with geometric-to-geopotential conversion | SIM-C08 |
| Inverse-square gravity with altitude | SIM-C09 |
| Vertical launch to apogee, Eigen 6-element state, RK4 at fixed 0.01 s | SIM-C10 |
| Math, vehicle and dynamics namespaces; CMake pinning Eigen 3.4.0 and GoogleTest 1.14.0 | SIM-C14, SIM-C13 |
| Testing: 11 GoogleTest cases in 3 suites, all passing in 23 ms | SIM-C11 |
| RK4 vs. closed-form oscillator within 1e-5 over 1,000 steps | SIM-C03 (validated) |
| RK4 order of accuracy, ratio in [12, 20], fourth order gives 16 | SIM-C04 (validated) |
| Thrust interpolation within 1e-6, zero after burnout | SIM-C05 (validated) |
| J415W parsed model values, total impulse in rated class | SIM-C07 (validated) |
| Atmosphere density vs. six published values within 1e-3 kg/m³ | SIM-C08 (validated) |
| Gravity vs. references at 0, 10 km, 100 km | SIM-C09 (validated) |
| Monotonicity sweeps (120 points to 60 km, 200 to 100 km) | SIM-C12 |
| Status: In progress | SIM end: ongoing |

## Project page: UBC UAS Autonomous Approach

| Line | Source |
|---|---|
| Overview: student design team, AEAC each year, 2026 task urban fire response | UAS Context; CF AEAC tasks |
| Two ROS 2 nodes, Jetson Nano companion computer, flown at AEAC 2026 | UAS-C01, UAS-C08 |
| bridge_detection: detections to body-frame PoseStamped | UAS-C08 |
| 3D target from bounding box plus depth patch, rs2_deproject_pixel_to_point, CameraInfo intrinsics | UAS-C09 |
| Confidence threshold gate | UAS-C10 |
| Mission node: offsets to MAVROS local-position setpoints | UAS-C01 |
| Stepped approach with dwell | UAS-C03 |
| Stops at stand-off distance | UAS-C04 |
| Altitude clamp | UAS-C06 |
| Command gating and mission cancel | UAS-C05 |
| Co-designed FakeSerialPort simulating MAVLink camera feedback | UAS-C12 (contributor, so "co-designed" per GOALS verb rules) |
| Fixed --fake mode segfault | UAS-C15 |
| Multi-stage Dockerfile ARM/x64; linkage fixes | UAS-C13, UAS-C14 |
| Raspberry Pi deploy over SSH; Bash SITL/flight-controller/tmux setup | UAS-C18, UAS-C19 |
| Testing: AEAC 2026 full marks for the approach; UBC UAS placed 4th overall | UAS-C02 (validated), UAS-C11 (validated, team) |
| Integration tests with predetermined detections; SITL with simulated flight-controller telemetry | UAS-C16 ("tested in SITL", never "validated") |
| Mock TaggedImage publisher end to end across containers | UAS-C07 |
| Catch2 tests for the legacy synchronizer | UAS-C17 |
| Status: Done. Both nodes were flown at AEAC 2026. | **Jason, 2026-12-04**; UAS-C01, UAS-C08 |

## Project page: Schwarzschild Ray Tracer

| Line | Source |
|---|---|
| Overview: each ray integrated along a null geodesic; outcome maps to a pixel over a spherical background | RT-C01 |
| Tensor and 4D vector utilities (math/core); relativity module (math/relativity) | RT-C04 |
| OpenMP across all CPU threads, about 8x faster | RT-C02 ("~8x" kept as "about 8x"; never "high-performance") |
| CMake with FetchContent | RT-C04 |
| Testing: unit-tested with GoogleTest | RT-C03 (done; never "validated") |
| Status: Done | CF dates (RT end 2025-08) |
| Render image | Asset from the renderer repo (`assets/sample_output.jpg`). Not a claim. |

## Project page: 2D Physics Engine

| Line | Source |
|---|---|
| Overview: rigid-body engine, circular bodies, mass, gravity, friction, elastic collisions, SFML | PHY-C01 |
| Quadtree broad phase with overlay | PHY-C02 |
| Parameters from JSON at runtime | PHY-C04 |
| Overlays and keyboard controls | PHY-C05 |
| About 1,000 entities at 60 FPS | PHY-C03 ("~1000" kept as "about") |
| Status: Done | CF dates (PHY end 2025-06) |

## Project page: UBC UAS sub-headings

| Line | Source |
|---|---|
| bridge_detection node (Python, rclpy) | UAS-C08, UAS-C09, UAS-C10. **NOT IN RECORD:** info-doc names Python/rclpy only for the mission node (UAS-C01). Jason to confirm the bridge node language, or drop "(Python, rclpy)" here. |
| Mission node (Python, rclpy) | UAS-C01, UAS-C03 to UAS-C06 |
| Legacy camera and telemetry synchronizer (C++, since retired) | UAS-C12 to UAS-C19 ("since retired" and C++: Jason, 2026-10-22, recorded in the entry) |

## Landing: About

Source for every row: **Jason, 2026-12-04** (his own text and photo descriptions, supplied for the site; lightly edited for wording). Not in info-doc.

| Line | Source |
|---|---|
| About text (three paragraphs: outdoors and Vancouver, the 8-day solo Tian Shan trek, balance) | Jason, 2026-12-04 ("deeply passionate" became "I care a lot about my work" for the copy rules) |
| Readout: Based in · Vancouver, BC | Restates the About text |
| Readout: From · Orange County, California | Jason, 2026-12-04 (a region only; no home address on the site) |
| Readout: Runs on · Burritos. Lots of burritos. | Jason, 2026-12-04 (his request: a light, true line) |
| Photo captions and place labels (10) | Jason's descriptions, 2026-12-04. Edits: Panorama Ridge placed in Garibaldi Provincial Park (not Vancouver), the frozen lake named as Garibaldi Lake, Ala-Kul and Altyn-Arashan spellings, "janky" became "makeshift log bridge", Mt. Whitney "tallest" became "highest". Whitney height 14,505 ft / 4,421 m is Jason's figure. |

## Page descriptions (meta)

| Page | Description | Source |
|---|---|---|
| Landing | Jason Staker, computer science student at UBC. A C++ Rocket Flight Simulator, onboard autonomy software for UBC UAS, and a Schwarzschild Ray Tracer. | CF Education; SIM-C01; UAS-C01, UAS-C08; RT-C01 |
| Project pages | The entry's summary line | Same sources as the Selected work summaries |
| Resume | Jason Staker's resume, to view or download as a PDF. | Not a claim |
| 404 | This page doesn't exist on jasonstaker.dev. | Not a claim |
| Social card (public/og.jpg) | Name and the landing lede | Same as the landing lede |

## Not in record / open

- **UAS bridge_detection node language** "(Python, rclpy)" is not in info-doc (see the UAS sub-headings table).

- **Lede** (above) is a placeholder. Jason picks the final wording at the copy review.
- **Resume PDF** (supplied by Jason, shown as given) contains items the site itself must not show: phone number, home city, a "Software Developer" title at UBC UAS, and "validated in SITL". It is outside this map until Jason decides.

## Change log

- 2026-12-04: First draft of the map. No copy changed in this pass.
- 2026-12-04 (polish): "J2026.06"-style designations replaced with plain start months (Jason). Rocket and ray tracer Overviews no longer repeat the summary line verbatim; facts unchanged, sources above. Project pages show "Started" in the facts list.
- 2026-12-04 (round 6): project names in Title Case (Jason). UAS "Updated" date removed (record date, see above). "AEAC competition" became "AEAC". UAS component labels became sub-headings (same text). About section, readout, photo captions and page descriptions added to this map.
- Meaning changes made earlier in this redesign: "self-reported" dropped from the team placement (Jason override); UAS project status set to Done (Jason); UAS-C12 written as "co-designed" (contributor ownership).
- Dropped from the site: RFP scraper and student calendar project pages, the portfolio-website project, the CNN coursework (not featured), and anything Raytheon (Jason's never-on-site list).
