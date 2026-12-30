import Capacitor
import CoreHaptics

/// Motore aptico del gioco (docs/ios.md). `play` riceve `e`, lista piatta di gruppi da cinque numeri:
/// inizio in ms, durata in ms (0 = colpo secco), forza 0-1, nitidezza 0-1, coda (1 si spegne, 0 costante, -1 cresce).
/// Un disegno nuovo interrompe quello in corso: le priorità le decide HAPT in game.js.
@objc(RoverHapticsPlugin)
public class RoverHapticsPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "RoverHapticsPlugin"
    public let jsName = "RoverHaptics"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "info", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "play", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stop", returnType: CAPPluginReturnPromise)
    ]

    private let supported = CHHapticEngine.capabilitiesForHardware().supportsHaptics
    private let queue = DispatchQueue(label: "rover.haptics", qos: .userInteractive)
    private var engine: CHHapticEngine?
    private var player: CHHapticPatternPlayer?

    @objc public func info(_ call: CAPPluginCall) {
        call.resolve(["ok": supported])
    }

    @objc public func play(_ call: CAPPluginCall) {
        let values = (call.options["e"] as? [NSNumber])?.map { $0.doubleValue } ?? []
        call.resolve()
        guard supported, values.count >= 5 else { return }
        queue.async { self.start(values) }
    }

    @objc public func stop(_ call: CAPPluginCall) {
        call.resolve()
        queue.async {
            try? self.player?.stop(atTime: CHHapticTimeImmediate)
            self.player = nil
        }
    }

    private func readyEngine() throws -> CHHapticEngine {
        if let engine = engine { return engine }
        let created = try CHHapticEngine()
        // solo vibrazione: non tocca la sessione audio del gioco. Il motore si spegne da solo quando non serve
        created.playsHapticsOnly = true
        created.isAutoShutdownEnabled = true
        // dopo un'interruzione del sistema il motore va ricreato
        created.resetHandler = { [weak self] in
            self?.queue.async {
                self?.player = nil
                self?.engine = nil
            }
        }
        engine = created
        return created
    }

    private func start(_ values: [Double]) {
        do {
            let engine = try readyEngine()
            let pattern = try CHHapticPattern(events: events(values), parameterCurves: curves(values))
            try engine.start()
            try? player?.stop(atTime: CHHapticTimeImmediate)
            let next = try engine.makePlayer(with: pattern)
            try next.start(atTime: CHHapticTimeImmediate)
            player = next
        } catch {
            player = nil
            engine = nil
        }
    }

    private func events(_ values: [Double]) -> [CHHapticEvent] {
        stride(from: 0, to: values.count - 4, by: 5).map { i in
            let parameters = [
                CHHapticEventParameter(parameterID: .hapticIntensity, value: Float(values[i + 2])),
                CHHapticEventParameter(parameterID: .hapticSharpness, value: Float(values[i + 3]))
            ]
            let time = values[i] / 1000
            let duration = values[i + 1] / 1000
            guard duration > 0 else {
                return CHHapticEvent(eventType: .hapticTransient, parameters: parameters, relativeTime: time)
            }
            // coda che si spegne: caduta nel corpo stesso dell'evento
            let fade = values[i + 4] > 0
                ? [CHHapticEventParameter(parameterID: .decayTime, value: Float(duration)),
                   CHHapticEventParameter(parameterID: .sustained, value: 0)]
                : []
            return CHHapticEvent(eventType: .hapticContinuous, parameters: parameters + fade, relativeTime: time, duration: duration)
        }
    }

    /// Le code che crescono alzano la forza di tutto il disegno mentre durano.
    private func curves(_ values: [Double]) -> [CHHapticParameterCurve] {
        stride(from: 0, to: values.count - 4, by: 5).filter { values[$0 + 4] < 0 && values[$0 + 1] > 0 }.map { i in
            CHHapticParameterCurve(
                parameterID: .hapticIntensityControl,
                controlPoints: [
                    CHHapticParameterCurve.ControlPoint(relativeTime: 0, value: 0.25),
                    CHHapticParameterCurve.ControlPoint(relativeTime: values[i + 1] / 1000, value: 1)
                ],
                relativeTime: values[i] / 1000)
        }
    }
}
