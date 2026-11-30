import 'package:flutter/material.dart';
import 'package:flutter_hooks/flutter_hooks.dart';
import 'package:hooks_riverpod/hooks_riverpod.dart';

class AssistantPage extends HookConsumerWidget {
  final String tripId;
  const AssistantPage({super.key, required this.tripId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final boardedCount = useState<int>(33);
    final reservedCount = useState<int>(8);
    final freeCount = useState<int>(3);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Asistente/Cobrador'),
        actions: [
          Chip(
            label: const Text('EN LÍNEA', style: TextStyle(fontSize: 10, color: Colors.white)),
            backgroundColor: Colors.green,
            padding: EdgeInsets.zero,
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
                  mainAxisAlignment: MainAxisAlignment.spaceAround,
                  children: [
                    _StatChip(label: 'Abordados', value: boardedCount.value.toString(), color: Colors.green),
                    _StatChip(label: 'Reservados', value: reservedCount.value.toString(), color: Colors.orange),
                    _StatChip(label: 'Libres', value: freeCount.value.toString(), color: Colors.grey),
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

          // Quick actions
          Padding(
            padding: const EdgeInsets.all(12),
            child: Row(
              children: [
                Expanded(child: _QuickAction(icon: Icons.qr_code_scanner, label: 'Escanear', color: Colors.blue, onTap: () {})),
                const SizedBox(width: 8),
                Expanded(child: _QuickAction(icon: Icons.people, label: 'Pasajeros', color: Colors.green, onTap: () {})),
                const SizedBox(width: 8),
                Expanded(child: _QuickAction(icon: Icons.inventory_2, label: 'Encomiendas', color: Colors.orange, onTap: () {})),
                const SizedBox(width: 8),
                Expanded(child: _QuickAction(icon: Icons.warning, label: 'Incidencia', color: Colors.red, onTap: () {})),
              ],
            ),
          ),

          // Passenger list
          Expanded(
            child: ListView.builder(
              padding: const EdgeInsets.symmetric(horizontal: 12),
              itemCount: 5,
              itemBuilder: (context, index) {
                return Card(
                  margin: const EdgeInsets.only(bottom: 8),
                  child: ListTile(
                    leading: CircleAvatar(child: Text('${index + 1}')),
                    title: Text('Pasajero ${index + 1}'),
                    subtitle: Text('Holguín → La Habana'),
                    trailing: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        IconButton(icon: const Icon(Icons.check, color: Colors.green), onPressed: () {}),
                        IconButton(icon: const Icon(Icons.chat, color: Colors.blue), onPressed: () {}),
                        IconButton(icon: const Icon(Icons.phone, color: Colors.grey), onPressed: () {}),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}

class _StatChip extends StatelessWidget {
  final String label;
  final String value;
  final Color color;

  const _StatChip({required this.label, required this.value, required this.color});

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Text(value, style: TextStyle(fontWeight: FontWeight.bold, fontSize: 20, color: color)),
        Text(label, style: const TextStyle(fontSize: 11, color: Colors.grey)),
      ],
    );
  }
}

class _QuickAction extends StatelessWidget {
  final IconData icon;
  final String label;
  final Color color;
  final VoidCallback onTap;

  const _QuickAction({required this.icon, required this.label, required this.color, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(12),
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 12),
          child: Column(
            children: [
              Icon(icon, size: 24, color: color),
              const SizedBox(height: 4),
              Text(label, style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w500)),
            ],
          ),
        ),
      ),
    );
  }
}