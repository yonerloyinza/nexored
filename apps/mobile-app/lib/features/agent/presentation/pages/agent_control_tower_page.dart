import 'package:flutter/material.dart';
import 'package:flutter_hooks/flutter_hooks.dart';
import 'package:hooks_riverpod/hooks_riverpod.dart';

class AgentControlTowerPage extends HookConsumerWidget {
  const AgentControlTowerPage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final selectedFilter = useState<String>('all');
    final trips = useState<List<Map<String, dynamic>>>([]);

    useEffect(() {
      trips.value = [
        {'id': '1', 'route': 'Holguín → La Habana', 'driver': 'Carlos Pérez', 'status': 'En tránsito', 'occupancy': '33/44', 'mySales': 5, 'departure': '06:00'},
        {'id': '2', 'route': 'La Habana → Santiago', 'driver': 'María González', 'status': 'Programado', 'occupancy': '0/40', 'mySales': 0, 'departure': '07:00'},
        {'id': '3', 'route': 'Camagüey → Holguín', 'driver': 'Pedro Ramírez', 'status': 'Finalizado', 'occupancy': '38/44', 'mySales': 8, 'departure': '05:30'},
      ];
      return null;
    }, []);

    final filteredTrips = trips.value.where((t) {
      if (selectedFilter.value == 'all') return true;
      if (selectedFilter.value == 'mine') return (t['mySales'] as int) > 0;
      if (selectedFilter.value == 'available') return t['status'] == 'Programado';
      return true;
    }).toList();

    return Scaffold(
      appBar: AppBar(
        title: const Text('Torre de Control'),
        actions: [
          IconButton(icon: const Icon(Icons.filter_list), onPressed: () {}),
        ],
      ),
      body: Column(
        children: [
          // Filter chips
          Padding(
            padding: const EdgeInsets.all(12),
            child: Row(
              children: [
                _FilterChip(label: 'Todos', value: 'all', selected: selectedFilter.value, onSelect: (v) => selectedFilter.value = v),
                const SizedBox(width: 8),
                _FilterChip(label: 'Mis ventas', value: 'mine', selected: selectedFilter.value, onSelect: (v) => selectedFilter.value = v),
                const SizedBox(width: 8),
                _FilterChip(label: 'Disponibles', value: 'available', selected: selectedFilter.value, onSelect: (v) => selectedFilter.value = v),
              ],
            ),
          ),

          // Trips list
          Expanded(
            child: ListView.builder(
              padding: const EdgeInsets.symmetric(horizontal: 12),
              itemCount: filteredTrips.length,
              itemBuilder: (context, index) {
                final trip = filteredTrips[index];
                return Card(
                  margin: const EdgeInsets.only(bottom: 8),
                  child: ListTile(
                    title: Text(trip['route'] as String, style: const TextStyle(fontWeight: FontWeight.w600)),
                    subtitle: Text('${trip['driver']} • ${trip['departure']}'),
                    trailing: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: [
                        Text(trip['status'] as String, style: const TextStyle(fontSize: 12)),
                        Text('${trip['occupancy']} • ${trip['mySales']} mis ventas', style: const TextStyle(fontSize: 11, color: Colors.grey)),
                      ],
                    ),
                    onTap: () {},
                  ),
                );
              },
            ),
          ),
        ],
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () {},
        icon: const Icon(Icons.add),
        label: const Text('Vender Cupo'),
      ),
    );
  }
}

class _FilterChip extends StatelessWidget {
  final String label;
  final String value;
  final String selected;
  final ValueChanged<String> onSelect;

  const _FilterChip({required this.label, required this.value, required this.selected, required this.onSelect});

  @override
  Widget build(BuildContext context) {
    return ChoiceChip(
      label: Text(label),
      selected: selected == value,
      onSelected: (_) => onSelect(value),
    );
  }
}