import 'package:flutter/material.dart';
import 'package:flutter_hooks/flutter_hooks.dart';
import 'package:hooks_riverpod/hooks_riverpod.dart';
import 'package:mobile_scanner/mobile_scanner.dart';
import 'package:dio/dio.dart';
import 'package:nexored_mobile/features/orders/presentation/providers/orders_provider.dart';

class ScannerPage extends HookConsumerWidget {
  const ScannerPage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final businessId = ref.watch(selectedBusinessIdProvider);
    final role = ref.watch(currentUserRoleProvider);
    
    final MobileScannerController controller = useMemoized(
      () => MobileScannerController(
        detectionSpeed: DetectionSpeed.noDuplicates,
        facing: CameraFacing.back,
        torchEnabled: false,
      ),
    );
    
    final isProcessing = useState(false);
    final lastScanned = useState<String?>(null);
    final scanType = useState<ScanType>(_getDefaultScanType(role));
    
    useEffect(() {
      controller.start();
      return controller.dispose;
    }, [controller]);

    return Scaffold(
      appBar: AppBar(
        title: Text(_getAppBarTitle(role)),
        actions: [
          IconButton(
            icon: const Icon(Icons.flash_off),
            onPressed: () => controller.toggleTorch(),
          ),
          PopupMenuButton<ScanType>(
            initialValue: scanType.value,
            onSelected: (type) => scanType.value = type,
            itemBuilder: (context) => [
              const PopupMenuItem(
                value: ScanType.pickup,
                child: Text('Recoger (Cajero/Mensajero #1)'),
              ),
              const PopupMenuItem(
                value: ScanType.delivery,
                child: Text('Entregar (Mensajero #2)'),
              ),
            ],
          ),
        ],
      ),
      body: Stack(
        children: [
          // Camera view
          MobileScanner(
            controller: controller,
            onDetect: (capture) async {
              if (isProcessing.value) return;
              
              final barcodes = capture.barcodes;
              for (final barcode in barcodes) {
                final qrToken = barcode.rawValue;
                if (qrToken == null || qrToken == lastScanned.value) continue;
                
                // Validate UUID format
                if (!_isValidUuid(qrToken)) continue;
                
                lastScanned.value = qrToken;
                isProcessing.value = true;
                
                // Haptic feedback
                
                try {
                  await _processScan(ref, context, qrToken, scanType.value, businessId);
                  
                  // Show success
                  if (context.mounted) {
                    ScaffoldMessenger.of(context).showSnackBar(
                      SnackBar(
                        content: Text('Escaneo exitoso: ${scanType.value.name}'),
                        backgroundColor: Colors.green,
                        duration: const Duration(seconds: 2),
                      ),
                    );
                  }
                } catch (e) {
                  if (context.mounted) {
                    ScaffoldMessenger.of(context).showSnackBar(
                      SnackBar(
                        content: Text('Error: $e'),
                        backgroundColor: Colors.red,
                        duration: const Duration(seconds: 3),
                      ),
                    );
                  }
                } finally {
                  isProcessing.value = false;
                  // Clear last scanned after 2 seconds to allow re-scan
                  await Future.delayed(const Duration(seconds: 2));
                  lastScanned.value = null;
                }
              }
            },
          ),
          
          // Overlay with scan area
          CustomPaint(
            painter: _ScannerOverlayPainter(),
            child: const SizedBox.expand(),
          ),
          
          // Instructions
          Positioned(
            bottom: 100,
            left: 24,
            right: 24,
            child: Column(
              children: [
                Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: Colors.black.withValues(alpha: 0.7),
                    borderRadius: BorderRadius.circular(16),
                  ),
                  child: Column(
                    children: [
                      Icon(
                        scanType.value == ScanType.pickup ? Icons.local_shipping : Icons.delivery_dining,
                        color: Colors.white,
                        size: 32,
                      ),
                      const SizedBox(height: 8),
                      Text(
                        scanType.value == ScanType.pickup
                            ? 'Apunta al QR del cliente para recoger'
                            : 'Apunta al QR del cliente para entregar',
                        style: const TextStyle(color: Colors.white, fontSize: 16),
                        textAlign: TextAlign.center,
                      ),
                      const SizedBox(height: 4),
                      Text(
                        'Mantén el código dentro del marco',
                        style: TextStyle(color: Colors.white.withValues(alpha: 0.7), fontSize: 12),
                      ),
                    ],
                  ),
                ),
                if (isProcessing.value) ...[
                  const SizedBox(height: 16),
                  const CircularProgressIndicator(color: Colors.white),
                ],
              ],
            ),
          ),
        ],
      ),
    );
  }

  String _getAppBarTitle(String role) {
    switch (role) {
      case 'CASHIER': return 'Escanear para Cobrar';
      case 'COURIER': return 'Escanear para Entregar/Recoger';
      default: return 'Escáner QR';
    }
  }

  ScanType _getDefaultScanType(String role) {
    return role == 'CASHIER' ? ScanType.pickup : ScanType.delivery;
  }

  bool _isValidUuid(String value) {
    final uuidRegex = RegExp(r'^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$', caseSensitive: false);
    return uuidRegex.hasMatch(value);
  }

  Future<void> _processScan(
    WidgetRef ref,
    BuildContext context,
    String qrToken,
    ScanType type,
    String businessId,
  ) async {
    final dio = Dio(BaseOptions(
      baseUrl: 'http://localhost:3000/api/v1',
      headers: {'Authorization': 'Bearer ${await _getAccessToken()}'},
    ));
    
    final endpoint = type == ScanType.pickup ? 'scan' : 'deliver';
    
    await dio.post(
      '/businesses/$businessId/orders/$qrToken/$endpoint',
      data: {
        'qrToken': qrToken,
      },
    );
    
    // Refresh orders
    ref.invalidate(myOrdersProvider);
  }

  Future<String> _getAccessToken() async {
    return '';
  }
}

enum ScanType {
  pickup,
  delivery,
}

final selectedBusinessIdProvider = StateProvider<String>((ref) => '');
final currentUserRoleProvider = StateProvider<String>((ref) => 'COURIER');

class _ScannerOverlayPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = Colors.black.withValues(alpha: 0.5)
      ..style = PaintingStyle.fill;
    
    final scanAreaSize = size.width * 0.7;
    final scanAreaRect = Rect.fromCenter(
      center: Offset(size.width / 2, size.height / 2),
      width: scanAreaSize,
      height: scanAreaSize,
    );
    
    // Draw dark overlay with hole
    final path = Path()
      ..addRect(Rect.fromLTWH(0, 0, size.width, size.height))
      ..addRRect(RRect.fromRectAndRadius(scanAreaRect, const Radius.circular(16)));
    
    canvas.drawPath(path, paint);
    
    // Draw corner brackets
    final bracketPaint = Paint()
      ..color = Colors.green
      ..style = PaintingStyle.stroke
      ..strokeWidth = 4
      ..strokeCap = StrokeCap.round;
    
    const bracketLength = 40.0;
    const radius = 16.0;
    
    // Top-left
    canvas.drawPath(
      Path()
        ..moveTo(scanAreaRect.left, scanAreaRect.top + radius)
        ..arcToPoint(
          Offset(scanAreaRect.left + radius, scanAreaRect.top),
          radius: const Radius.circular(radius),
        )
        ..lineTo(scanAreaRect.left + bracketLength, scanAreaRect.top)
        ..moveTo(scanAreaRect.left, scanAreaRect.top + bracketLength)
        ..lineTo(scanAreaRect.left, scanAreaRect.top + radius),
      bracketPaint,
    );
    
    // Top-right
    canvas.drawPath(
      Path()
        ..moveTo(scanAreaRect.right - radius, scanAreaRect.top)
        ..arcToPoint(
          Offset(scanAreaRect.right, scanAreaRect.top + radius),
          radius: const Radius.circular(radius),
        )
        ..lineTo(scanAreaRect.right - bracketLength, scanAreaRect.top)
        ..moveTo(scanAreaRect.right, scanAreaRect.top + bracketLength)
        ..lineTo(scanAreaRect.right, scanAreaRect.top + radius),
      bracketPaint,
    );
    
    // Bottom-left
    canvas.drawPath(
      Path()
        ..moveTo(scanAreaRect.left, scanAreaRect.bottom - radius)
        ..arcToPoint(
          Offset(scanAreaRect.left + radius, scanAreaRect.bottom),
          radius: const Radius.circular(radius),
        )
        ..lineTo(scanAreaRect.left + bracketLength, scanAreaRect.bottom)
        ..moveTo(scanAreaRect.left, scanAreaRect.bottom - bracketLength)
        ..lineTo(scanAreaRect.left, scanAreaRect.bottom - radius),
      bracketPaint,
    );
    
    // Bottom-right
    canvas.drawPath(
      Path()
        ..moveTo(scanAreaRect.right - radius, scanAreaRect.bottom)
        ..arcToPoint(
          Offset(scanAreaRect.right, scanAreaRect.bottom - radius),
          radius: const Radius.circular(radius),
        )
        ..lineTo(scanAreaRect.right - bracketLength, scanAreaRect.bottom)
        ..moveTo(scanAreaRect.right, scanAreaRect.bottom - bracketLength)
        ..lineTo(scanAreaRect.right, scanAreaRect.bottom - radius),
      bracketPaint,
    );
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}