import 'package:flutter/foundation.dart';

/// BLE Service — Bluetooth Low Energy communication
/// Chófer = Peripheral/GATT Server (emite balizas)
/// Pasajero = Central/Client (escanea y conecta)
class BleService {
  static final BleService _instance = BleService._internal();
  factory BleService() => _instance;
  BleService._internal();

  bool _isSupported = true;
  bool _isEnabled = false;
  bool _isScanning = false;
  final List<BleDevice> _devices = [];

  /// Verifica si BLE está soportado en este dispositivo
  bool get isSupported => _isSupported;

  /// Verifica si BLE está habilitado
  bool get isEnabled => _isEnabled;

  /// Verifica si está escaneando
  bool get isScanning => _isScanning;

  /// Lista de dispositivos encontrados
  List<BleDevice> get devices => List.unmodifiable(_devices);

  /// Inicializa el servicio BLE
  Future<void> initialize() async {
    // Simulated initialization
    // In production: await flutter_blue_plus.start();
    _isEnabled = true;
    debugPrint('[BLE] Service initialized');
  }

  /// Inicia el escaneo de dispositivos BLE
  Future<void> startScan({Duration timeout = const Duration(seconds: 10)}) async {
    if (_isScanning) return;
    _isScanning = true;
    _devices.clear();
    debugPrint('[BLE] Starting scan...');

    // Simulated scan
    // In production: await flutter_blue_plus.startScan(timeout: timeout);
    Future.delayed(timeout, () {
      _isScanning = false;
      debugPrint('[BLE] Scan complete: ${_devices.length} devices found');
    });
  }

  /// Detiene el escaneo
  Future<void> stopScan() async {
    _isScanning = false;
    // In production: await flutter_blue_plus.stopScan();
    debugPrint('[BLE] Scan stopped');
  }

  /// Conecta a un dispositivo BLE
  Future<BleDevice> connect(String deviceId) async {
    final device = _devices.firstWhere((d) => d.id == deviceId);
    // In production: await device.connect();
    debugPrint('[BLE] Connected to ${device.name}');
    return device;
  }

  /// Desconecta de un dispositivo BLE
  Future<void> disconnect(String deviceId) async {
    // In production: await device.disconnect();
    debugPrint('[BLE] Disconnected from $deviceId');
  }

  /// Envía datos a un dispositivo conectado (BLE GATT)
  Future<void> sendData(String deviceId, Map<String, dynamic> data) async {
    // In production: write to characteristic
    debugPrint('[BLE] Send to $deviceId: $data');
  }

  /// Emite una baliza BLE (modo Peripheral)
  Future<void> startAdvertising({
    required String tripId,
    required String bleSessionKey,
  }) async {
    // In production: use ble_peripheral to advertise
    debugPrint('[BLE] Advertising for trip: $tripId');
  }

  /// Detiene la emisión de balizas BLE
  Future<void> stopAdvertising() async {
    debugPrint('[BLE] Advertising stopped');
  }
}

class BleDevice {
  final String id;
  final String name;
  final int rssi;
  bool isConnected;

  BleDevice({
    required this.id,
    required this.name,
    required this.rssi,
    this.isConnected = false,
  });
}