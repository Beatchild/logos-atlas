import { describe, expect, it, vi } from "vitest";
import { createAcousticsEngine } from "@/domain/acousticsEngine";

describe("Acoustics Engine", () => {
  it("gracefully no-ops in environments without AudioContext", () => {
    const engine = createAcousticsEngine({ audioContextCtor: undefined });
    expect(() => engine.start("georgian")).not.toThrow();
    expect(engine.isPlaying()).toBe(false);
    expect(() => engine.dispose()).not.toThrow();
  });

  it("creates voices on start and cleanly stops/closes audio resources on stop and dispose", () => {
    const stoppedOscs: number[] = [];
    const closeSpy = vi.fn().mockResolvedValue(undefined);

    class FakeAudioContext {
      currentTime = 0;
      state = "running";
      destination = {};
      createOscillator() {
        return {
          type: "sine",
          frequency: { setValueAtTime: vi.fn(), value: 220 },
          connect: vi.fn(),
          start: vi.fn(),
          stop: vi.fn(() => stoppedOscs.push(1)),
          disconnect: vi.fn(),
        };
      }
      createGain() {
        return {
          gain: { setValueAtTime: vi.fn(), setTargetAtTime: vi.fn(), value: 0.1 },
          connect: vi.fn(),
          disconnect: vi.fn(),
        };
      }
      createDelay() {
        return {
          delayTime: { value: 0.18 },
          connect: vi.fn(),
          disconnect: vi.fn(),
        };
      }
      createBiquadFilter() {
        return {
          type: "lowpass",
          frequency: { value: 1200 },
          connect: vi.fn(),
          disconnect: vi.fn(),
        };
      }
      close = closeSpy;
    }

    const engine = createAcousticsEngine({
      audioContextCtor: FakeAudioContext as unknown as typeof AudioContext,
    });

    engine.start("georgian");
    expect(engine.isPlaying()).toBe(true);
    expect(engine.getActiveMode()).toBe("georgian");

    engine.setVoiceMuted("bass", true);
    expect(engine.getVoiceMutes().bass).toBe(true);

    engine.stop();
    expect(engine.isPlaying()).toBe(false);
    expect(stoppedOscs.length).toBe(3);

    engine.start("byzantine");
    expect(engine.isPlaying()).toBe(true);
    engine.dispose();
    expect(engine.isPlaying()).toBe(false);
    expect(closeSpy).toHaveBeenCalledTimes(1);
  });
});
