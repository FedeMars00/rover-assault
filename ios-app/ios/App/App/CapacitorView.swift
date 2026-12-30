import SwiftUI
import Capacitor

/// Il gioco: aggiunge il motore aptico e, su iPad, accetta ogni orientamento.
/// iPhone resta verticale (Info.plist); iPadOS 26 e successivi ridimensionano comunque la finestra.
class RoverViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(RoverHapticsPlugin())
    }

    override var supportedInterfaceOrientations: UIInterfaceOrientationMask {
        UIDevice.current.userInterfaceIdiom == .pad ? .all : .portrait
    }
}

public struct CapacitorView: UIViewControllerRepresentable {
    public func makeUIViewController(context: Context) -> CAPBridgeViewController {
        RoverViewController()
    }

    public func updateUIViewController(_ vc: CAPBridgeViewController, context: Context) {}
}
