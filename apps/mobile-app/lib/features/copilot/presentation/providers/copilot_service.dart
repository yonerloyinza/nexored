import 'package:flutter/foundation.dart';

/// Copilot/Assistant Service — Vinculación de segundo teléfono al viaje
/// Permite que el ayudante/cobrador opere desde su propio teléfono
class CopilotService {
  static final CopilotService _instance = CopilotService._internal();
  factory CopilotService() => _instance;
  CopilotService._internal();

  String? _linkedTripId;
  String? _assistantUserId;

  /// Vincula un ayudante a un viaje
  Future<void> linkAssistant({
    required String tripId,
    required String assistantUserId,
    required String inviteCode,
  }) async {
    // POST /api/v1/copilot/trips/:tripId/link
    // await dio.post('/copilot/trips/$tripId/link', data: {'assistantId': assistantUserId, 'inviteCode': inviteCode});
    _linkedTripId = tripId;
    _assistantUserId = assistantUserId;
    debugPrint('[Copilot] Linked assistant $assistantUserId to trip $tripId');
  }

  /// Desvincula al ayudante del viaje
  Future<void> unlinkAssistant(String tripId) async {
    // POST /api/v1/copilot/trips/:tripId/unlink
    _linkedTripId = null;
    _assistantUserId = null;
    debugPrint('[Copilot] Unlinked from trip $tripId');
  }

  /// Verifica si hay un viaje vinculado
  bool get isLinked => _linkedTripId != null;

  /// Obtiene el ID del viaje vinculado
  String? get linkedTripId => _linkedTripId;

  /// Obtiene el ID del ayudante vinculado
  String? get assistantUserId => _assistantUserId;

  /// Obtiene los permisos del ayudante
  Map<String, dynamic> getAssistantPermissions() {
    return {
      'tripId': _linkedTripId,
      'assistantUserId': _assistantUserId,
      'permissions': [
        'check_in_passengers',
        'collect_payment',
        'register_parcels',
        'send_alerts',
        'send_chat_messages',
        'mark_boarding',
        'mark_alighting',
      ],
      'restrictions': [
        'cannot_create_trip',
        'cannot_modify_route',
        'cannot_modify_commissions',
        'cannot_link_agents',
      ],
    };
  }

  /// Verifica si el teclado está bloqueado por velocidad
  bool isKeyboardLocked(double speedKmh) {
    // Bloquea teclado si el chófer va a más de 10 km/h
    return speedKmh > 10;
  }

  /// Genera un código de vinculación para el ayudante
  String generateInviteCode() {
    return (1000 + (DateTime.now().microsecondsSinceEpoch % 9000)).toString();
  }
}