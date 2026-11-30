import 'package:flutter/material.dart';
import 'package:flutter_hooks/flutter_hooks.dart';
import 'package:hooks_riverpod/hooks_riverpod.dart';

class DriverCabinPage extends HookConsumerWidget {
  final String tripId;
  const DriverCabinPage({super.key, required this.tripId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final boardedCount = useState(0);
    final reservedCount = useState(0);
    final freeCount = useState(0);

    // Simulated data
    useEffect(() {
      boardedCount.value = 33;
      reservedCount.value = 8;
      freeCount.value = 3;
      return null;
    }, []);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Cabina Operativa'),
        actions: [
          // Connectivity status
          Padding(
            padding: const EdgeInsets.only(right: 8),
            child: Chip(
              label: const Text('EN LÍNEA', style: TextStyle(fontSize: 10, color: Colors.white)),
              backgroundColor: Colors.green,
              padding: EdgeInsets.zero,
            ),
          ),
        ],
      ),
      body: Column(
        children: [
          // Capacity bar
          Container(
            padding: const EdgeInsets.all(16),
            color: Colors.white,
            child: Column(
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text('Abordados: ${boardedCount.value}', style: const TextStyle(fontWeight: FontWeight.bold, color: Colors.green)),
                    Text('Reservados: ${reservedCount.value}', style: const TextStyle(fontWeight: FontWeight.bold, color: Colors.orange)),
                    Text('Libres: ${freeCount.value}', style: const TextStyle(fontWeight: FontWeight.bold, color: Colors.grey)),
                  ],
                ),
                const SizedBox(height: 8),
                LinearProgressIndicator(
                  value: (boardedCount.value + reservedCount.value) / (boardedCount.value + reservedCount.value + freeCount.value),
                  backgroundColor: Colors.grey.shade200,
                  valueColor: const AlwaysStoppedAnimation<Color>(Colors.blue),
                ),
              ],
            ),
          ),

          // Action grid
          Expanded(
            child: GridView.count(
              crossAxisCount: 2,
              padding: const EdgeInsets.all(16),
              mainAxisSpacing: 12,
              crossAxisSpacing: 12,
              children: [
                _ActionTile(
                  icon: Icons.qr_code_scanner,
                  label: 'Escanear QR',
                  color: Colors.blue,
                  onTap: () {},
                ),
                _ActionTile(
                  icon: Icons.people,
                  label: 'Pasajeros',
                  color: Colors.green,
                  onTap: () {},
                ),
                _ActionTile(
                  icon: Icons.inventory_2,
                  label: 'Encomiendas',
                  color: Colors.orange,
                  onTap: () {},
                ),
                _ActionTile(
                  icon: Icons.warning,
                  label: 'Incidencia',
                  color: Colors.red,
                  onTap: () {},
                ),
                _ActionTile(
                  icon: Icons.coffee,
                  label: 'Parada 15 min',
                  color: Colors.amber,
                  onTap: () {},
                ),
                _ActionTile(
                  icon: Icons.chat,
                  label: 'Chat',
                  color: Colors.purple,
                  onTap: () {},
                ),
              ],
            ),
          ),

        ],
      ),
    );
  }
}

class _ActionTile extends StatelessWidget {
  final IconData icon;
  final String label;
  final Color color;
  final VoidCallback onTap;

  const _ActionTile({
    required this.icon,
    required this.label,
    required this.color,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(16),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(icon, size: 32, color: color),
            const SizedBox(height: 8),
            Text(label, style: const TextStyle(fontWeight: FontWeight.w500)),
          ],
        ),
      ),
    );
  }
}