// swift-tools-version:5.9
import PackageDescription

let package = Package(
    name: "bangladesh-national-identity-card-with-swift",
    platforms: [.macOS(.v10_15), .iOS(.v13), .tvOS(.v13), .watchOS(.v6)],
    products: [
        .library(name: "PublicProjectsBangladeshNationalIdentityCard", targets: ["PublicProjectsBangladeshNationalIdentityCard"]),
    ],
    targets: [
        .target(name: "PublicProjectsBangladeshNationalIdentityCard", path: "implementations/swift/Sources/PublicProjectsBangladeshNationalIdentityCard"),
        .testTarget(name: "PublicProjectsBangladeshNationalIdentityCardTests", dependencies: ["PublicProjectsBangladeshNationalIdentityCard"], path: "implementations/swift/Tests/PublicProjectsBangladeshNationalIdentityCardTests"),
    ]
)
