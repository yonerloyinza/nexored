import 'package:flutter/material.dart';
import 'package:hooks_riverpod/hooks_riverpod.dart';

class WalletPage extends HookConsumerWidget {
  const WalletPage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    const wallets = [
      {'id': '1', 'type': 'COMMISSION', 'currency': 'CUP', 'balance': 50000, 'held': 15000, 'available': 35000},
      {'id': '2', 'type': 'COMMISSION', 'currency': 'USD', 'balance': 1200, 'held': 0, 'available': 1200},
      {'id': '3', 'type': 'CASH', 'currency': 'CUP', 'balance': 25000, 'held': 0, 'available': 25000},
    ];

    return Scaffold(
      appBar: AppBar(title: const Text('Mi Billetera')),
      body: ListView.builder(
        padding: const EdgeInsets.all(12),
        itemCount: wallets.length,
        itemBuilder: (context, index) {
          final wallet = wallets[index];
          return Card(
            margin: const EdgeInsets.only(bottom: 8),
            child: ListTile(
              leading: CircleAvatar(
                backgroundColor: wallet['type'] == 'COMMISSION' ? Colors.blue : Colors.orange,
                child: Icon(
                  wallet['type'] == 'COMMISSION' ? Icons.account_balance_wallet : Icons.money,
                  color: Colors.white,
                ),
              ),
              title: Text(
                wallet['type'] == 'COMMISSION' ? 'Comisiones' : 'Efectivo',
                style: const TextStyle(fontWeight: FontWeight.w600),
              ),
              subtitle: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('${wallet['currency']} ${((wallet['balance'] as int) / 100).toStringAsFixed(2)}'),
                  const SizedBox(height: 2),
                  Text(
                    'Disponible: ${((wallet['available'] as int) / 100).toStringAsFixed(2)}',
                    style: const TextStyle(fontSize: 11, color: Colors.green),
                  ),
                  if ((wallet['held'] as int) > 0)
                    Text(
                      'En garantía: ${((wallet['held'] as int) / 100).toStringAsFixed(2)}',
                      style: const TextStyle(fontSize: 11, color: Colors.orange),
                    ),
                ],
              ),
              trailing: const Icon(Icons.chevron_right),
              onTap: () {},
            ),
          );
        },
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () {},
        icon: const Icon(Icons.swap_horiz),
        label: const Text('Liquidar'),
      ),
    );
  }
}