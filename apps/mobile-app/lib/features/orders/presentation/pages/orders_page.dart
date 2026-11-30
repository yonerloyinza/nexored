import 'package:flutter/material.dart';
import 'package:hooks_riverpod/hooks_riverpod.dart';

class OrdersPage extends HookConsumerWidget {
  const OrdersPage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    const orders = [
      {'id': '1', 'route': 'Holguin to Habana', 'status': 'COMPLETED', 'price': 45000, 'currency': 'CUP', 'date': '2026-11-25'},
      {'id': '2', 'route': 'Habana to Santiago', 'status': 'IN_TRANSIT', 'price': 120000, 'currency': 'CUP', 'date': '2026-11-27'},
      {'id': '3', 'route': 'Camaguey to Holguin', 'status': 'RESERVED', 'price': 80000, 'currency': 'CUP', 'date': '2026-11-28'},
    ];

    return Scaffold(
      appBar: AppBar(title: const Text('Mis Órdenes')),
      body: ListView.builder(
        padding: const EdgeInsets.all(12),
        itemCount: orders.length,
        itemBuilder: (context, index) {
          final order = orders[index];
          return Card(
            margin: const EdgeInsets.only(bottom: 8),
            child: ListTile(
              title: Text(order['route'] as String, style: const TextStyle(fontWeight: FontWeight.w600)),
              subtitle: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('${order['date']} | ${order['currency']} ${((order['price'] as int) / 100).toStringAsFixed(2)}'),
                  const SizedBox(height: 2),
                  _StatusBadge(status: order['status'] as String),
                ],
              ),
              trailing: const Icon(Icons.chevron_right),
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
      case 'COMPLETED':
        color = Colors.green;
        break;
      case 'IN_TRANSIT':
        color = Colors.blue;
        break;
      case 'RESERVED':
        color = Colors.orange;
        break;
      case 'CANCELLED':
        color = Colors.red;
        break;
      default:
        color = Colors.grey;
    }
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 1),
      decoration: BoxDecoration(
        color: color.withValues(alpha: 0.1),
        borderRadius: BorderRadius.circular(4),
      ),
      child: Text(status, style: TextStyle(color: color, fontSize: 10, fontWeight: FontWeight.w600)),
    );
  }
}