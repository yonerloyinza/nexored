import 'package:flutter/material.dart';
import 'package:flutter_hooks/flutter_hooks.dart';
import 'package:hooks_riverpod/hooks_riverpod.dart';

class PassengerActiveTripsPage extends HookConsumerWidget {
  const PassengerActiveTripsPage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final trips = useState<List<Map<String, dynamic>>>([
      {'id': '1', 'route': 'Holguin to Habana', 'status': 'En transito', 'departure': '06:00', 'arrival': '18:00', 'ticketCode': 'ABC12345'},
      {'id': '2', 'route': 'Habana to Santiago', 'status': 'Programado', 'departure': '07:00', 'arrival': '19:00', 'ticketCode': 'DEF67890'},
    ]);

    return Scaffold(
      appBar: AppBar(title: const Text('Mis Viajes')),
      body: ListView.builder(
        padding: const EdgeInsets.all(12),
        itemCount: trips.value.length,
        itemBuilder: (context, index) {
          final trip = trips.value[index];
          return Card(
            margin: const EdgeInsets.only(bottom: 12),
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
                        const Icon(Icons.confirmation_number, size: 14, color: Colors.grey),
                        const SizedBox(width: 4),
                        Text('Boleto: ${trip['ticketCode']}', style: const TextStyle(fontSize: 13, color: Colors.grey, fontFamily: 'monospace')),
                      ],
                    ),
                    const SizedBox(height: 12),
                    Row(
                      children: [
                        Expanded(
                          child: ElevatedButton.icon(
                            onPressed: () {},
                            icon: const Icon(Icons.qr_code_2, size: 16),
                            label: const Text('Ver Boleto'),
                            style: ElevatedButton.styleFrom(padding: const EdgeInsets.symmetric(vertical: 8)),
                          ),
                        ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: OutlinedButton.icon(
                            onPressed: () {},
                            icon: const Icon(Icons.map, size: 16),
                            label: const Text('Tracking'),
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
      case 'En transito':
        color = Colors.blue;
        break;
      case 'Programado':
        color = Colors.grey;
        break;
      case 'Finalizado':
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
