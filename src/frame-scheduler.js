/** Only tracking/compositing frame size changes. The neural model still generates a 128×128 face. */
export const FRAME_PROFILES = Object.freeze({
  balanced: Object.freeze({ initialDimension: 480, maxFps: 24 }),
  detail: Object.freeze({ initialDimension: 640, maxFps: 30 }),
});

/** Small rolling window of measured capture-to-completion durations, never sensor-to-display latency. */
export class AdaptiveFrameScheduler {
  constructor({ profile = 'balanced', adaptive = true, maxDimension = 640, windowSize = 32 } = {}) {
    this.maxDimension = Math.max(1, Math.min(640, Math.round(Number(maxDimension) || 640)));
    this.levels = [...new Set([384, 480, 640, this.maxDimension].filter(value => value <= this.maxDimension))].sort((a, b) => a - b);
    this.windowSize = Math.max(4, Math.min(64, Math.round(windowSize)));
    this.setProfile(profile, { adaptive });
  }

  setProfile(profile, { adaptive = this.adaptive ?? true } = {}) {
    if (!FRAME_PROFILES[profile]) throw new Error(`Unknown processing profile: ${profile}`);
    this.profile = profile;
    this.adaptive = Boolean(adaptive);
    this.dimension = Math.min(FRAME_PROFILES[profile].initialDimension, this.maxDimension);
    this.maxFps = FRAME_PROFILES[profile].maxFps;
    this.resetMeasurements();
    return this.snapshot();
  }

  resetMeasurements() {
    this.latencies = [];
    this.lastLatencyMs = null;
    this.p50Ms = null;
    this.p95Ms = null;
    this.slowStreak = 0;
    this.fastStreak = 0;
    this._firstObservedAt = null;
    this._lastChangeAt = -Infinity;
    this._lastStartedAt = -Infinity;
    this.adjustments = 0;
  }

  canStart(now) { return now - this._lastStartedAt >= 1000 / this.maxFps; }
  started(now) { this._lastStartedAt = now; }

  record(latencyMs, now) {
    if (!Number.isFinite(latencyMs) || latencyMs < 0 || !Number.isFinite(now)) return this.snapshot();
    this._firstObservedAt ??= now;
    this.lastLatencyMs = latencyMs;
    this.latencies.push(latencyMs);
    if (this.latencies.length > this.windowSize) this.latencies.shift();
    const sorted = [...this.latencies].sort((a, b) => a - b);
    this.p50Ms = sorted[Math.max(0, Math.ceil(sorted.length * 0.5) - 1)];
    this.p95Ms = sorted[Math.max(0, Math.ceil(sorted.length * 0.95) - 1)];
    if (!this.adaptive) return this.snapshot();
    this.slowStreak = latencyMs > 120 ? this.slowStreak + 1 : 0;
    this.fastStreak = latencyMs < 60 ? this.fastStreak + 1 : 0;
    const index = this.levels.indexOf(this.dimension);
    if (this.slowStreak >= 3 && index > 0 && now - this._lastChangeAt >= 1500) {
      this._changeDimension(this.levels[index - 1], now);
    } else if (this.fastStreak >= 12 && index < this.levels.length - 1 && now - this._firstObservedAt >= 4000 && now - this._lastChangeAt >= 4000) {
      this._changeDimension(this.levels[index + 1], now);
    }
    return this.snapshot();
  }

  _changeDimension(dimension, now) {
    this.dimension = dimension;
    this._lastChangeAt = now;
    this.slowStreak = this.fastStreak = 0;
    this.adjustments++;
  }

  snapshot() {
    return {
      profile: this.profile,
      adaptive: this.adaptive,
      targetInputDimension: this.dimension,
      maxInputDimension: this.maxDimension,
      maxProcessingFps: this.maxFps,
      latencyMs: this.lastLatencyMs,
      latencyP50Ms: this.p50Ms,
      latencyP95Ms: this.p95Ms,
      latencySampleCount: this.latencies.length,
      adjustments: this.adjustments,
      neuralFaceSize: 128,
      latencyDefinition: 'browser-capture-to-completion',
    };
  }
}
