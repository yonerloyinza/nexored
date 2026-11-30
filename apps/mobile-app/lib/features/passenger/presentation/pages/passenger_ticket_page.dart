import 'package:flutter/material.dart';
import 'package:flutter_hooks/flutter_hooks.dart';
import 'package:hooks_riverpod/hooks_riverpod.dart';

class PassengerTicketPage extends HookConsumerWidget {
  final String ticketCode;
  const PassengerTicketPage({super.key, required this.ticketCode});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final status = useState<String>('RESERVED');
    final countdown = useState<String>('4:58');

    return Scaffold(
      appBar: AppBar(
        title: const Text('Mi Boleto'),
        actions: [
          IconButton(icon: const Icon(Icons.share), onPressed: () {}),
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            // QR Code card
            Card(
              child: Padding(
                padding: const EdgeInsets.all(24),
                child: Column(
                  children: [
                    Container(
                      width: 200,
                      height: 200,
                      decoration: BoxDecoration(
                        color: Colors.grey.shade100,
                        borderRadius: BorderRadius.circular(12),
                      ),
                      child: const Center(
                        child: Icon(Icons.qr_code_2, size: 120, color: Colors.black87),
                      ),
                    ),
                    const SizedBox(height: 12),
                    Text(ticketCode, style: const TextStyle(fontFamily: 'monospace', fontSize: 16, fontWeight: FontWeight.bold)),
                    const SizedBox(height: 4),
                    const Text('Escanea este código al abordar', style: TextStyle(color: Colors.grey, fontSize: 12)),
                  ],
                ),
              ),
            ),

            const SizedBox(height: 12),

            // Status
            Card(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Row(
                  children: [
                    Icon(Icons.circle, size: 12, color: status.value == 'BOARDED' ? Colors.green : Colors.orange),
                    const SizedBox(width: 8),
                    Text(status.value, style: const TextStyle(fontWeight: FontWeight.w600)),
                    const Spacer(),
                    if (status.value == 'RESERVED')
                      Text('Expira en: $countdown', style: const TextStyle(color: Colors.orange, fontSize: 12)),
                  ],
                ),
              ),
            ),

            const SizedBox(height: 12),

            // Trip info
            Card(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('Detalles del Viaje', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                    const SizedBox(height: 8),
                    _InfoRow(label: 'Ruta', value: 'Holguín → La Habana'),
                    _InfoRow(label: 'Salida', value: '6:00 AM'),
                    _InfoRow(label: 'Llegada est.', value: '6:00 PM'),
                    _InfoRow(label: 'Chófer', value: 'Carlos Pérez'),
                    _InfoRow(label: 'Asiento', value: 'Cupo general (sin número)'),
                  ],
                ),
              ),
            ),

            const SizedBox(height: 12),

            // Actions
            Row(
              children: [
                Expanded(
                  child: ElevatedButton.icon(
                    onPressed: () {},
                    icon: const Icon(Icons.map),
                    label: const Text('Ver mapa'),
                  ),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: OutlinedButton.icon(
                    onPressed: () {},
                    icon: const Icon(Icons.chat),
                    label: const Text('Chat'),
                  ),
                ),
              ],
            ),

            const SizedBox(height: 12),

            // Cancel button
            if (status.value == 'RESERVED')
              SizedBox(
                width: double.infinity,
                child: OutlinedButton(
                  onPressed: () {},
                  style: OutlinedButton.styleFrom(foregroundColor: Colors.red),
                  child: const Text('Cancelar Boleto'),
                ),
              ),
          ],
        ),
      ),
    );
  }
}

class _InfoRow extends StatelessWidget {
  final String label;
  final String value;

  const _InfoRow({required this.label, required this.value});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: const TextStyle(color: Colors.grey, fontSize: 14)),
          Text(value, style: const TextStyle(fontWeight: FontWeight.w500, fontSize: 14)),
        ],
      ),
    );
  }
}