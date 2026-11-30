import 'package:flutter/material.dart';
import 'package:flutter_hooks/flutter_hooks.dart';
import 'package:hooks_riverpod/hooks_riverpod.dart';

class ParcelRegistrationPage extends HookConsumerWidget {
  final String tripId;
  const ParcelRegistrationPage({super.key, required this.tripId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final senderName = useTextEditingController();
    final senderPhone = useTextEditingController();
    final receiverName = useTextEditingController();
    final receiverPhone = useTextEditingController();
    final description = useTextEditingController();
    final feeAmount = useTextEditingController();
    final isPaid = useState<bool>(false);

    return Scaffold(
      appBar: AppBar(title: const Text('Registrar Encomienda')),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            const Text('Remitente', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
            const SizedBox(height: 8),
            TextField(controller: senderName, decoration: const InputDecoration(labelText: 'Nombre del remitente', prefixIcon: Icon(Icons.person))),
            const SizedBox(height: 8),
            TextField(controller: senderPhone, decoration: const InputDecoration(labelText: 'Teléfono del remitente', prefixIcon: Icon(Icons.phone))),
            const SizedBox(height: 16),
            const Text('Destinatario', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
            const SizedBox(height: 8),
            TextField(controller: receiverName, decoration: const InputDecoration(labelText: 'Nombre del destinatario', prefixIcon: Icon(Icons.person))),
            const SizedBox(height: 8),
            TextField(controller: receiverPhone, decoration: const InputDecoration(labelText: 'Teléfono del destinatario', prefixIcon: Icon(Icons.phone))),
            const SizedBox(height: 16),
            const Text('Detalles del Bulto', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
            const SizedBox(height: 8),
            TextField(controller: description, decoration: const InputDecoration(labelText: 'Descripción (ej: Caja de ropa)', prefixIcon: Icon(Icons.inventory_2))),
            const SizedBox(height: 8),
            TextField(controller: feeAmount, decoration: const InputDecoration(labelText: 'Tarifa (CUP)', prefixIcon: Icon(Icons.attach_money)), keyboardType: TextInputType.number),
            const SizedBox(height: 8),
            Row(
              children: [
                Checkbox(value: isPaid.value, onChanged: (v) => isPaid.value = v ?? false),
                const Text('Pagado'),
              ],
            ),
            const SizedBox(height: 8),
            // Photo button
            OutlinedButton.icon(
              onPressed: () {},
              icon: const Icon(Icons.camera_alt),
              label: const Text('Tomar foto del bulto'),
            ),
            const SizedBox(height: 16),
            ElevatedButton(
              onPressed: () {},
              style: ElevatedButton.styleFrom(padding: const EdgeInsets.symmetric(vertical: 16)),
              child: const Text('Registrar Encomienda', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600)),
            ),
          ],
        ),
      ),
    );
  }
}