import 'package:flutter/material.dart';
import 'package:flutter_hooks/flutter_hooks.dart';
import 'package:hooks_riverpod/hooks_riverpod.dart';
import 'package:nexored_mobile/features/copilot/presentation/providers/copilot_service.dart';

class CopilotPage extends HookConsumerWidget {
  const CopilotPage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final copilot = CopilotService();
    final isLinked = useState<bool>(copilot.isLinked);
    final inviteCode = useState<String>('');

    return Scaffold(
      appBar: AppBar(title: const Text('Modo Copiloto')),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Status card
            Card(
              color: isLinked.value ? Colors.green.withValues(alpha: 0.1) : Colors.grey.shade100,
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  children: [
                    Icon(
                      isLinked.value ? Icons.link : Icons.link_off,
                      size: 48,
                      color: isLinked.value ? Colors.green : Colors.grey,
                    ),
                    const SizedBox(height: 8),
                    Text(
                      isLinked.value ? 'Ayudante vinculado' : 'Sin vincular',
                      style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
                    ),
                    if (isLinked.value && copilot.linkedTripId != null)
                      Text(
                        'Viaje: ${copilot.linkedTripId}',
                        style: const TextStyle(color: Colors.grey, fontSize: 12),
                      ),
                  ],
                ),
              ),
            ),

            const SizedBox(height: 16),

            // Permissions (if linked)
            if (isLinked.value)
              Card(
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('Permisos del Ayudante', style: TextStyle(fontWeight: FontWeight.bold)),
                      const SizedBox(height: 8),
                      ...copilot.getAssistantPermissions()['permissions'].map<Widget>((p) =>
                        Padding(
                          padding: const EdgeInsets.symmetric(vertical: 2),
                          child: Row(
                            children: [
                              const Icon(Icons.check_circle, size: 14, color: Colors.green),
                              const SizedBox(width: 8),
                              Text(p, style: const TextStyle(fontSize: 13)),
                            ],
                          ),
                        ),
                      ),
                      const SizedBox(height: 8),
                      const Text('Restricciones', style: TextStyle(fontWeight: FontWeight.bold, color: Colors.red)),
                      ...copilot.getAssistantPermissions()['restrictions'].map<Widget>((r) =>
                        Padding(
                          padding: const EdgeInsets.symmetric(vertical: 2),
                          child: Row(
                            children: [
                              const Icon(Icons.cancel, size: 14, color: Colors.red),
                              const SizedBox(width: 8),
                              Text(r, style: const TextStyle(fontSize: 13, color: Colors.red)),
                            ],
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ),

            const SizedBox(height: 16),

            // Link/Unlink buttons
            if (!isLinked.value) ...[
              TextField(
                decoration: const InputDecoration(
                  labelText: 'Código de vinculación',
                  hintText: 'Ingresa el código del viaje',
                  prefixIcon: Icon(Icons.vpn_key),
                ),
                onChanged: (value) => inviteCode.value = value,
                keyboardType: TextInputType.number,
              ),
              const SizedBox(height: 8),
              FilledButton(
                onPressed: () {
                  // Simulate linking
                  isLinked.value = true;
                  debugPrint('[Copilot] Linked with code: ${inviteCode.value}');
                },
                style: FilledButton.styleFrom(padding: const EdgeInsets.symmetric(vertical: 12)),
                child: const Text('Vincular Ayudante'),
              ),
            ],
            if (isLinked.value)
              OutlinedButton(
                onPressed: () {
                  copilot.unlinkAssistant(copilot.linkedTripId ?? '');
                  isLinked.value = false;
                  debugPrint('[Copilot] Unlinked');
                },
                style: OutlinedButton.styleFrom(foregroundColor: Colors.red),
                child: const Text('Desvincular'),
              ),

            const SizedBox(height: 16),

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
                        Text('Modo Copiloto', style: TextStyle(fontWeight: FontWeight.bold, color: Colors.blue)),
                      ],
                    ),
                    const SizedBox(height: 4),
                    const Text(
                      'El ayudante puede operar desde su propio teléfono: check-in, cobro, encomiendas, alertas y chat.',
                      style: TextStyle(fontSize: 12),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      'El chófer no puede escribir a más de 10 km/h (seguridad vial)',
                      style: TextStyle(fontSize: 11, color: Colors.grey),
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