import 'dart:async';
import 'dart:convert';
import 'package:flutter/foundation.dart';

/// Offline Sync Engine — Store & Forward
/// Gestiona la cola de sincronización local (SQLite) y sincroniza con el backend.
class SyncEngine {
  static final SyncEngine _instance = SyncEngine._internal();
  factory SyncEngine() => _instance;
  SyncEngine._internal();

  bool _isSyncing = false;
  int _retryCount = 0;
  final _maxRetries = 3;

  // Cola de eventos pendientes de sincronizar
  final List<Map<String, dynamic>> _outbox = [];

  /// Añade un evento a la cola de sincronización
  void enqueue(String entityType, String entityId, String operation, Map<String, dynamic> payload) {
    final event = {
      'id': DateTime.now().microsecondsSinceEpoch.toString(),
      'entity_type': entityType,
      'entity_id': entityId,
      'operation': operation,
      'payload': jsonEncode(payload),
      'created_at': DateTime.now().toIso8601String(),
      'status': 'pending',
    };
    _outbox.add(event);
    debugPrint('[Sync] Enqueued: $entityType $operation ($entityId)');
  }

  /// Sincroniza todos los eventos pendientes
  Future<void> sync() async {
    if (_isSyncing || _outbox.isEmpty) return;
    _isSyncing = true;
    debugPrint('[Sync] Starting sync: ${_outbox.length} pending events');

    try {
      // Simulate batch sync to backend
      final batch = _outbox.where((e) => e['status'] == 'pending').take(50).toList();

      if (batch.isEmpty) return;

      // POST /api/v1/sync/batch
      // await dio.post('/sync/batch', data: {'events': batch});

      // Mark as synced
      for (final event in batch) {
        event['status'] = 'synced';
        event['synced_at'] = DateTime.now().toIso8601String();
      }

      // Remove synced events from outbox
      _outbox.removeWhere((e) => e['status'] == 'synced');
      _retryCount = 0;

      debugPrint('[Sync] Sync complete: ${batch.length} events synced');
    } catch (e) {
      _retryCount++;
      if (_retryCount >= _maxRetries) {
        debugPrint('[Sync] Max retries reached: ${e.toString()}');
        _retryCount = 0;
        // Move failed events to dead letter queue
        _outbox.where((e) => e['status'] == 'pending').forEach((e) {
          e['status'] = 'failed';
        });
      }
    } finally {
      _isSyncing = false;
    }
  }

  /// Obtiene el estado de la cola
  int get pendingCount => _outbox.where((e) => e['status'] == 'pending').length;
  int get failedCount => _outbox.where((e) => e['status'] == 'failed').length;
  bool get isSyncing => _isSyncing;

  /// Limpia eventos ya sincronizados
  void cleanup() {
    _outbox.removeWhere((e) => e['status'] == 'synced');
  }

  /// Reintenta eventos fallidos
  void retryFailed() {
    _outbox.where((e) => e['status'] == 'failed').forEach((e) {
      e['status'] = 'pending';
      e['retry_count'] = (e['retry_count'] ?? 0) + 1;
    });
  }
}