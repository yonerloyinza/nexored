import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

class BusinessDetailPage extends ConsumerWidget {
  final String businessId;
  const BusinessDetailPage({super.key, required this.businessId});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    return Scaffold(
      appBar: AppBar(title: const Text('Detalle del Negocio')),
      body: Center(child: Text('Business: $businessId')),
    );
  }
}
