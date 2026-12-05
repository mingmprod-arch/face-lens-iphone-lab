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

## Version 0.10 semantic face masks and neural detail restoration

- BiSeNet ResNet-18 face parsing weights by Yakhyokhuja Valikhujaev (yakhyo/face-parsing), MIT notice in vendor/quality/BISENET-MIT-LICENSE.txt. Original FaceFusion ONNX: https://huggingface.co/facefusion/models-3.1.0/resolve/main/bisenet_resnet_18.onnx, SHA256 2218b6183c26ca5c83303232d682a536c670c13ea9695f716c777d1f244eefe9. The research build keeps 512px input, removes unused auxiliary outputs, replaces full-feature-map average pooling with equivalent global pooling and the 1x1 nearest expansion with Expand, fixes Resize sizes, emits uint8 class IDs, and converts weights to FP16 with FP32 input. Reproducer: scripts/quality-models/prepare.py. Semantic IDs follow the documented CelebAMask-HQ convention.
- GPEN-BFR-256 by yangxy/GPEN, tagged Non-Commercial by FaceFusion. Full provenance and research limitation in vendor/quality/GPEN-NOTICE.txt; no commercial clearance is claimed. The selected derivative retains FP32 throughout: half/mixed precision candidates failed WebGPU numerical validation and are excluded. It adds bounded high-frequency GENERATED-face residual only, not camera-skin texture or a new trained identity model.
- models/quality/*.bin are SHA256-verified portions of these derived research models. They are inferred entirely on the user's device; photographs and camera frames are not sent to a model service.
- FaceFusion source revision decc6c9d8f8e014878624452c6e8fe208726b4ec was run locally for the video comparison, with CPU inference and existing sample.mp4/kofi.jpg. Its checkout, original weights, raw/comparison frames and private glasses screenshot are in ignored artifacts/ and excluded from deployment. FaceFusion application code is not bundled into the PWA. The comparison is offline fresh-frame quality, not an iPhone live-speed benchmark.

## Body experiment 0.12
MediaPipe Pose Landmarker Lite float16 task, Google MediaPipe (Apache-2.0).
Source: https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task
SHA256: 59929e1d1ee95287735ddd833b19cf4ac46d29bc7afddbbf6753c459690d574a
Fictional source image generated with built-in image generation; no real person's photo included. See assets/body-demo/PROVENANCE.txt.
