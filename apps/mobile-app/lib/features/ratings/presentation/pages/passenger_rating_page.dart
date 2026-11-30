import 'package:flutter/material.dart';
import 'package:flutter_hooks/flutter_hooks.dart';
import 'package:hooks_riverpod/hooks_riverpod.dart';

class PassengerRatingPage extends HookConsumerWidget {
  final String tripId;
  const PassengerRatingPage({super.key, required this.tripId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final rating = useState<int>(0);
    final tags = useState<Set<String>>({});
    final comment = useTextEditingController();
    final targetType = useState<String>('DRIVER');

    const availableTags = ['Puntual', 'Amable', 'Limpio', 'Cómodo', 'Seguro', 'Profesional'];

    return Scaffold(
      appBar: AppBar(title: const Text('Calificar Viaje')),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            const Text(
              '¿Cómo fue tu viaje?',
              style: TextStyle(fontWeight: FontWeight.bold, fontSize: 20),
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 16),

            // Target type selector
            Row(
              children: [
                Expanded(child: _TargetChip(label: 'Chófer', value: 'DRIVER', selected: targetType.value, onSelect: (v) => targetType.value = v)),
                const SizedBox(width: 8),
                Expanded(child: _TargetChip(label: 'Vehículo', value: 'VEHICLE', selected: targetType.value, onSelect: (v) => targetType.value = v)),
                const SizedBox(width: 8),
                Expanded(child: _TargetChip(label: 'Agente', value: 'AGENT', selected: targetType.value, onSelect: (v) => targetType.value = v)),
              ],
            ),

            const SizedBox(height: 16),

            // Star rating
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: List.generate(5, (index) {
                return IconButton(
                  icon: Icon(
                    index < rating.value ? Icons.star : Icons.star_border,
                    size: 40,
                    color: Colors.amber,
                  ),
                  onPressed: () => rating.value = index + 1,
                );
              }),
            ),
            if (rating.value > 0)
              Text(
                ['', 'Muy malo', 'Malo', 'Regular', 'Bueno', 'Excelente'][rating.value],
                style: const TextStyle(color: Colors.grey, fontSize: 14),
                textAlign: TextAlign.center,
              ),

            const SizedBox(height: 16),

            // Tags
            const Text('Etiquetas (opcional)', style: TextStyle(fontWeight: FontWeight.w500)),
            const SizedBox(height: 8),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: availableTags.map((tag) {

                return FilterChip(
                  label: Text(tag),
                  selected: tags.value.contains(tag),
                  onSelected: (selected) {
                    final newTags = Set<String>.from(tags.value);
                    if (selected) {
                      newTags.add(tag);
                    } else {
                      newTags.remove(tag);
                    }
                    tags.value = newTags;
                  },
                );
              }).toList(),
            ),

            const SizedBox(height: 16),

            // Comment
            TextField(
              controller: comment,
              decoration: const InputDecoration(
                labelText: 'Comentario (opcional)',
                hintText: 'Cuéntanos tu experiencia...',
              ),
              maxLines: 3,
            ),

            const SizedBox(height: 24),

            FilledButton(
              onPressed: rating.value > 0 ? () {} : null,
              style: FilledButton.styleFrom(padding: const EdgeInsets.symmetric(vertical: 16)),
              child: const Text('Enviar Calificación', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600)),
            ),
          ],
        ),
      ),
    );
  }
}

class _TargetChip extends StatelessWidget {
  final String label;
  final String value;
  final String selected;
  final ValueChanged<String> onSelect;

  const _TargetChip({required this.label, required this.value, required this.selected, required this.onSelect});

  @override
  Widget build(BuildContext context) {
    return ChoiceChip(
      label: Text(label),
      selected: selected == value,
      onSelected: (_) => onSelect(value),
    );
  }
}