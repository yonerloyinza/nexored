import 'package:flutter/material.dart';
import 'package:flutter_hooks/flutter_hooks.dart';
import 'package:hooks_riverpod/hooks_riverpod.dart';

class BlePage extends HookConsumerWidget {
  final String tripId;
  const BlePage({super.key, required this.tripId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final isScanning = useState<bool>(false);
    final bleStatus = useState<String>('idle');
    final devices = useState<List<Map<String, dynamic>>>([]);

    final startScan = () {
      isScanning.value = true;
      bleStatus.value = 'scanning';
      // Simulated BLE scan
      Future.delayed(const Duration(seconds: 3), () {
        devices.value = [
          {'id': '1', 'name': 'Chófer Ómnibus', 'rssi': -45, 'connected': false},
          {'id': '2', 'name': 'Pasajero Juan', 'rssi': -67, 'connected': false},
        ];
        isScanning.value = false;
        bleStatus.value = 'idle';
      });
    };

    final stopScan = () {
      isScanning.value = false;
      bleStatus.value = 'idle';
    };

    return Scaffold(
      appBar: AppBar(title: const Text('Comunicación BLE')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Status card
            Card(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Row(
                  children: [
                    Icon(
                      bleStatus.value == 'scanning'
                          ? Icons.bluetooth_searching
                          : bleStatus.value == 'connected'
                              ? Icons.bluetooth_connected
                              : Icons.bluetooth_disabled,
                      size: 32,
                      color: bleStatus.value == 'scanning'
                          ? Colors.blue
                          : bleStatus.value == 'connected'
                              ? Colors.green
                              : Colors.grey,
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            bleStatus.value == 'scanning'
                                ? 'Escaneando dispositivos BLE...'
                                : bleStatus.value == 'connected'
                                    ? 'Conectado vía BLE'
                                    : 'BLE inactivo',
                            style: const TextStyle(fontWeight: FontWeight.bold),
                          ),
                          Text(
                            'Viaje: $tripId',
                            style: const TextStyle(color: Colors.grey, fontSize: 12),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),

            const SizedBox(height: 16),

            // Scan button
            Row(
              children: [
                Expanded(
                  child: FilledButton.icon(
                    onPressed: isScanning.value ? stopScan : startScan,
                    icon: Icon(isScanning.value ? Icons.stop : Icons.search),
                    label: Text(isScanning.value ? 'Detener' : 'Escanear'),
                    style: FilledButton.styleFrom(padding: const EdgeInsets.symmetric(vertical: 12)),
                  ),
                ),
              ],
            ),

            const SizedBox(height: 16),

            // Devices list
            const Text('Dispositivos encontrados', style: TextStyle(fontWeight: FontWeight.bold)),
            const SizedBox(height: 8),
            Expanded(
              child: ListView.builder(
                itemCount: devices.value.length,
                itemBuilder: (context, index) {
                  final device = devices.value[index];
                  return Card(
                    margin: const EdgeInsets.only(bottom: 8),
                    child: ListTile(
                      leading: Icon(
                        device['connected'] ? Icons.bluetooth_connected : Icons.bluetooth,
                        color: device['connected'] ? Colors.green : Colors.grey,
                      ),
                      title: Text(device['name']),
                      subtitle: Text('RSSI: ${device['rssi']} dBm'),
                      trailing: device['connected']
                          ? const Icon(Icons.check, color: Colors.green)
                          : TextButton(
                              onPressed: () {
                                devices.value[index] = {...device, 'connected': true};
                                bleStatus.value = 'connected';
                              },
                              child: const Text('Conectar'),
                            ),
                    ),
                  );
                },
              ),
            ),

            // Info card
            Card(
              color: Colors.blue.withValues(alpha: 0.1),
              child: Padding(
                padding: const EdgeInsets.all(12),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Row(
                      children: [
                        Icon(Icons.info, size: 16, color: Colors.blue),
                        SizedBox(width: 4),
                        Text('Modo BLE', style: TextStyle(fontWeight: FontWeight.bold, color: Colors.blue)),
                      ],
                    ),
                    const SizedBox(height: 4),
                    const Text(
                      'El modo BLE permite comunicación sin internet. Chófer = Peripheral, Pasajeros = Central.',
                      style: TextStyle(fontSize: 12),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      'Cifrado: AES-128 | Algoritmo: ChaCha20',
                      style: TextStyle(fontSize: 10, color: Colors.grey),
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}