import 'package:flutter/material.dart';
import 'package:flutter_hooks/flutter_hooks.dart';
import 'package:hooks_riverpod/hooks_riverpod.dart';

class TripCreatorPage extends HookConsumerWidget {
  const TripCreatorPage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final originController = useTextEditingController();
    final destinationController = useTextEditingController();
    final priceController = useTextEditingController();
    final capacityController = useTextEditingController();
    final currentStep = useState<int>(0);

    return Scaffold(
      appBar: AppBar(title: const Text('Crear Viaje')),
      body: Stepper(
        currentStep: currentStep.value,
        onStepContinue: () {
          if (currentStep.value < 2) {
            currentStep.value++;
          }
        },
        onStepCancel: () {
          if (currentStep.value > 0) {
            currentStep.value--;
          }
        },
        steps: [
          Step(
            title: const Text('Ruta y Horario'),
            content: Column(
              children: [
                TextField(controller: originController, decoration: const InputDecoration(labelText: 'Origen', prefixIcon: Icon(Icons.location_on))),
                const SizedBox(height: 8),
                TextField(controller: destinationController, decoration: const InputDecoration(labelText: 'Destino', prefixIcon: Icon(Icons.flag))),
                const SizedBox(height: 8),
                TextField(decoration: const InputDecoration(labelText: 'Fecha de salida', prefixIcon: Icon(Icons.calendar_today))),
                const SizedBox(height: 8),
                TextField(decoration: const InputDecoration(labelText: 'Hora de salida', prefixIcon: Icon(Icons.access_time))),
              ],
            ),
            isActive: currentStep.value >= 0,
          ),
          Step(
            title: const Text('Vehículo y Capacidad'),
            content: Column(
              children: [
                DropdownButtonFormField<String>(
                  decoration: const InputDecoration(labelText: 'Vehículo'),
                  items: const [
                    DropdownMenuItem(value: '1', child: Text('ABC-123 (Yutong, 44 cupos)')),
                    DropdownMenuItem(value: '2', child: Text('DEF-456 (Yutong, 40 cupos)')),
                  ],
                  onChanged: (_) {},
                ),
                const SizedBox(height: 8),
                TextField(controller: capacityController, decoration: const InputDecoration(labelText: 'Capacidad total', prefixIcon: Icon(Icons.people)), keyboardType: TextInputType.number),
                const SizedBox(height: 8),
                TextField(controller: priceController, decoration: const InputDecoration(labelText: 'Precio base (CUP)', prefixIcon: Icon(Icons.attach_money)), keyboardType: TextInputType.number),
              ],
            ),
            isActive: currentStep.value >= 1,
          ),
          Step(
            title: const Text('Agentes y Comisiones'),
            content: Column(
              children: [
                const Text('Vincular agentes N1 (opcional)', style: TextStyle(fontWeight: FontWeight.w500)),
                const SizedBox(height: 8),
                OutlinedButton.icon(
                  onPressed: () {},
                  icon: const Icon(Icons.person_add),
                  label: const Text('Agregar Agente'),
                ),
                const SizedBox(height: 8),
                const Text('Se pueden agregar agentes después de crear el viaje', style: TextStyle(fontSize: 12, color: Colors.grey)),
              ],
            ),
            isActive: currentStep.value >= 2,
          ),
        ],
      ),
      bottomNavigationBar: Padding(
        padding: const EdgeInsets.all(16),
        child: ElevatedButton(
          onPressed: () {},
          style: ElevatedButton.styleFrom(padding: const EdgeInsets.symmetric(vertical: 16)),
          child: const Text('Crear Viaje', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600)),
        ),
      ),
    );
  }
}