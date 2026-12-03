# Third-party components

- MediaPipe Tasks Vision web runtime: `@mediapipe/tasks-vision` **1.2.3**, downloaded from the npm registry. Source: https://github.com/google-ai-edge/mediapipe . Apache License 2.0; see `vendor/MEDIAPIPE-LICENSE.txt`.
- Face Landmarker model: Google MediaPipe `face_landmarker/float16/1/face_landmarker.task`, https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task . Model documentation: https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker . This landmark detector does not generate a person's identity.
- Face mesh triangulation derived from Google's canonical face mesh OBJ, see attribution and license in `vendor/` and comments in `src/face-topology.js`.
- Local QA portrait fixture: https://storage.googleapis.com/mediapipe-assets/portrait.jpg . Used for development verification only and excluded from deployment.

The historical 0.1 fixture maps photo texture to landmarks. Version0.2 uses actual neural INSwapper inference as described below. Paper mode duplicates a monocular image with size/placement controls and does not implement viewer-specific optical distortion calibration. Google Cardboard SDK and licensed commercial face-filter SDKs are not included.


## Version 0.2 neural engine

- browser-inswapper by Chronic Qual SRL, pinned upstream dae61dc08da490c628a732d7469b9218c7a685d0, https://github.com/robert-schmidt/browser-inswapper . PolyForm Noncommercial1.0.0. Required notices and license copied into vendor/neural and third_party/browser-inswapper. Local lifecycle/telemetry/memory patches described in README.
- Neural bundle pins @mediapipe/tasks-vision0.10.35, onnxruntime-web1.30.0, mediabunny1.61.3; esbuild0.27.7 for build. JS/MJS/WASM runtime URLs are version-pinned.
- INSwapper128FP16 and W600K_R50 ArcFace model weights are NOT redistributed in the site. Browser downloads from the model mirrors configured in src/neural-engine.js and verifies SHA256. InsightFace pretrained weights are non-commercial research; commercial use requires corresponding licenses.
- Two fictional face QA images and sample.mp4 from upstream demo, used only in excluded tests/.
- Root standalone MediaPipe1.2.3 files retained for 0.1 regression fixtures.

## Version0.5.1 same-origin runtime assets

- The pinned MediaPipe0.10.35 runtime is copied into vendor/mp-0.10.35; Apache2.0 attribution above applies.
- The pinned ONNX Runtime Web1.30.0 JSEP runtime is copied into vendor/ort, with its 28,312,028-byte WASM split into four SHA256-verified pieces to keep individual hosting assets below25MiB. The script scripts/prepare-runtime.mjs reproduces these assets from installed pinned dependencies.
- These files are runtime engines, not model weights. User images remain local.
