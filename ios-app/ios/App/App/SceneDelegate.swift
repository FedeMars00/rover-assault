import UIKit

// SwiftUI owns the window, and a scene delegate that implements scene(_:openURLContexts:)
// would take URL delivery away from App.swift's .onOpenURL. Only the minimum window size lives here.
class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        // iPad: sotto questa misura i testi del gioco non si leggono
        (scene as? UIWindowScene)?.sizeRestrictions?.minimumSize = CGSize(width: 375, height: 667)
    }
}
