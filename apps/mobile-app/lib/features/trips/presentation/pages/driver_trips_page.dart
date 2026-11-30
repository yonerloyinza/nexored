import 'package:flutter/material.dart';
import 'package:hooks_riverpod/hooks_riverpod.dart';

class DriverTripsPage extends HookConsumerWidget {
  const DriverTripsPage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    const trips = [
      {'id': '1', 'route': 'Holguin to Habana', 'status': 'IN_TRANSIT', 'departure': '06:00', 'arrival': '18:00', 'capacity': '33/44'},
      {'id': '2', 'route': 'Habana to Santiago', 'status': 'SCHEDULED', 'departure': '07:00', 'arrival': '19:00', 'capacity': '0/40'},
    ];

    return Scaffold(
      appBar: AppBar(title: const Text('Mis Viajes')),
      body: ListView.builder(
        padding: const EdgeInsets.all(12),
        itemCount: trips.length,
        itemBuilder: (context, index) {
          final trip = trips[index];
          return Card(
            margin: const EdgeInsets.only(bottom: 8),
            child: InkWell(
              onTap: () {},
              borderRadius: BorderRadius.circular(16),
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(trip['route'] as String, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                        _StatusBadge(status: trip['status'] as String),
                      ],
                    ),
                    const SizedBox(height: 8),
                    Row(
                      children: [
                        const Icon(Icons.access_time, size: 14, color: Colors.grey),
                        const SizedBox(width: 4),
                        Text('${trip['departure']} - ${trip['arrival']}', style: const TextStyle(fontSize: 13, color: Colors.grey)),
                      ],
                    ),
                    const SizedBox(height: 4),
                    Row(
                      children: [
                        const Icon(Icons.people, size: 14, color: Colors.grey),
                        const SizedBox(width: 4),
                        Text('Ocupación: ${trip['capacity']}', style: const TextStyle(fontSize: 13, color: Colors.grey)),
                      ],
                    ),
                    const SizedBox(height: 12),
                    Row(
                      children: [
                        Expanded(
                          child: ElevatedButton.icon(
                            onPressed: () {},
                            icon: const Icon(Icons.qr_code_scanner, size: 16),
                            label: const Text('Escanear'),
                            style: ElevatedButton.styleFrom(padding: const EdgeInsets.symmetric(vertical: 8)),
                          ),
                        ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: OutlinedButton.icon(
                            onPressed: () {},
                            icon: const Icon(Icons.map, size: 16),
                            label: const Text('Mapa'),
                            style: OutlinedButton.styleFrom(padding: const EdgeInsets.symmetric(vertical: 8)),
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ),
          );
        },
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () {},
        icon: const Icon(Icons.add),
        label: const Text('Nuevo Viaje'),
      ),
    );
  }
}

class _StatusBadge extends StatelessWidget {
  final String status;

  const _StatusBadge({required this.status});

  @override
  Widget build(BuildContext context) {
    Color color;
    switch (status) {
      case 'IN_TRANSIT':
        color = Colors.blue;
        break;
      case 'SCHEDULED':
        color = Colors.grey;
        break;
      case 'FINISHED':
        color = Colors.green;
        break;
      default:
        color = Colors.grey;
    }
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
      decoration: BoxDecoration(
        color: color.withValues(alpha: 0.1),
        borderRadius: BorderRadius.circular(8),
      ),
      child: Text(status, style: TextStyle(color: color, fontSize: 11, fontWeight: FontWeight.w600)),
    );
  }
}