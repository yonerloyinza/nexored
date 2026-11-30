import 'package:flutter/material.dart';
import 'package:flutter_hooks/flutter_hooks.dart';
import 'package:hooks_riverpod/hooks_riverpod.dart';

class SyncStatusPage extends HookConsumerWidget {
  const SyncStatusPage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final syncStatus = useState<String>('idle');
    final pendingCount = useState<int>(0);
    final lastSync = useState<DateTime?>(null);

    // Simulated sync status
    useEffect(() {
      pendingCount.value = 3;
      lastSync.value = DateTime.now().subtract(const Duration(minutes: 5));
      return null;
    }, []);

    return Scaffold(
      appBar: AppBar(title: const Text('Estado de Sincronización')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Status card
            Card(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  children: [
                    Icon(
                      syncStatus.value == 'syncing'
                          ? Icons.sync
                          : syncStatus.value == 'error'
                              ? Icons.error
                              : Icons.check_circle,
                      size: 48,
                      color: syncStatus.value == 'syncing'
                          ? Colors.blue
                          : syncStatus.value == 'error'
                              ? Colors.red
                              : Colors.green,
                    ),
                    const SizedBox(height: 8),
                    Text(
                      syncStatus.value == 'syncing'
                          ? 'Sincronizando...'
                          : syncStatus.value == 'error'
                              ? 'Error de sincronización'
                              : 'Sincronización al día',
                      style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      'Última sync: ${lastSync.value != null ? '${lastSync.value!.hour}:${lastSync.value!.minute.toString().padLeft(2, '0')}' : 'Nunca'}',
                      style: const TextStyle(color: Colors.grey, fontSize: 12),
                    ),
                  ],
                ),
              ),
            ),

            const SizedBox(height: 16),

            // Pending items
            Card(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('Pendientes de sincronizar', style: TextStyle(fontWeight: FontWeight.bold)),
                    const SizedBox(height: 8),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        const Text('Elementos en cola'),
                        Text('${pendingCount.value}', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 18)),
                      ],
                    ),
                  ],
                ),
              ),
            ),

            const SizedBox(height: 16),

            // Sync button
            FilledButton.icon(
              onPressed: () {
                syncStatus.value = 'syncing';
                Future.delayed(const Duration(seconds: 2), () {
                  syncStatus.value = 'idle';
                  pendingCount.value = 0;
                  lastSync.value = DateTime.now();
                });
              },
              icon: const Icon(Icons.sync),
              label: const Text('Sincronizar ahora'),
              style: FilledButton.styleFrom(padding: const EdgeInsets.symmetric(vertical: 16)),
            ),

            const SizedBox(height: 8),

            // Auto-sync toggle
            Row(
              children: [
                Switch(value: true, onChanged: (_) {}),
                const SizedBox(width: 8),
                const Text('Sincronización automática'),
              ],
            ),
          ],
        ),
      ),
    );
  }
}