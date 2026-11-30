import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:dio/dio.dart';
import 'package:freezed_annotation/freezed_annotation.dart';

part 'orders_provider.freezed.dart';

@freezed
class OrderSummary with _$OrderSummary {
  const factory OrderSummary({
    required String id,
    required String businessId,
    String? customerId,
    required String customerPhone,
    String? customerName,
    String? agentId,
    String? courierId,
    String? cashierId,
    required int basePrice,
    required int finalPrice,
    required int commissionAmount,
    required int deliveryFee,
    required String currency,
    required String status,
    required String deliveryType,
    String? paymentMethod,
    required String qrToken,
    required String magicLinkToken,
    required DateTime magicLinkExpires,
    required DateTime expiresAt,
    DateTime? reservedAt,
    DateTime? paidAt,
    DateTime? completedAt,
    DateTime? cancelledAt,
    required DateTime createdAt,
    required DateTime updatedAt,
    String? deliveryAddress,
    double? deliveryLat,
    double? deliveryLng,
    String? deliveryNotes,
    required List<OrderItemSummary> items,
    List<OrderEventSummary>? events,
  }) = _OrderSummary;
}

@freezed
class OrderItemSummary with _$OrderItemSummary {
  const factory OrderItemSummary({
    required String id,
    required String itemId,
    required int quantity,
    required int unitPrice,
    required int totalPrice,
    required String currency,
    String? variantSku,
    String? variantName,
    String? passengerData,
    required DateTime createdAt,
    String? itemName,
    String? itemType,
  }) = _OrderItemSummary;
}

@freezed
class OrderEventSummary with _$OrderEventSummary {
  const factory OrderEventSummary({
    required String id,
    required String orderId,
    required String businessId,
    String? fromStatus,
    required String toStatus,
    required String actorId,
    required String actorRole,
    String? note,
    String? metadata,
    required DateTime deviceTimestamp,
    required DateTime createdAt,
  }) = _OrderEventSummary;
}

final myOrdersProvider = FutureProvider.family<List<OrderSummary>, ({String businessId, String? status, String role, String userId})>((ref, params) async {
  final dio = Dio(BaseOptions(
    baseUrl: 'http://localhost:3000/api/v1',
    headers: {'Authorization': 'Bearer ${await _getAccessToken()}'},
  ));
  
  final queryParams = <String, dynamic>{
    'take': 20,
    'role': params.role,
  };
  
  if (params.status != null) queryParams['status'] = params.status;
  
  final response = await dio.get('/businesses/${params.businessId}/orders', queryParameters: queryParams);
  if (response.statusCode == 200) {
    return (response.data['data']['items'] as List).map((o) => OrderSummary(
      id: o['id'],
      businessId: o['businessId'],
      customerId: o['customerId'],
      customerPhone: o['customerPhone'],
      customerName: o['customerName'],
      agentId: o['agentId'],
      courierId: o['courierId'],
      cashierId: o['cashierId'],
      basePrice: o['basePrice'],
      finalPrice: o['finalPrice'],
      commissionAmount: o['commissionAmount'],
      deliveryFee: o['deliveryFee'],
      currency: o['currency'],
      status: o['status'],
      deliveryType: o['deliveryType'],
      paymentMethod: o['paymentMethod'],
      qrToken: o['qrToken'],
      magicLinkToken: o['magicLinkToken'],
      magicLinkExpires: DateTime.parse(o['magicLinkExpires']),
      expiresAt: DateTime.parse(o['expiresAt']),
      reservedAt: o['reservedAt'] != null ? DateTime.parse(o['reservedAt']) : null,
      paidAt: o['paidAt'] != null ? DateTime.parse(o['paidAt']) : null,
      completedAt: o['completedAt'] != null ? DateTime.parse(o['completedAt']) : null,
      cancelledAt: o['cancelledAt'] != null ? DateTime.parse(o['cancelledAt']) : null,
      createdAt: DateTime.parse(o['createdAt']),
      updatedAt: DateTime.parse(o['updatedAt']),
      deliveryAddress: o['deliveryAddress'],
      deliveryLat: o['deliveryLat']?.toDouble(),
      deliveryLng: o['deliveryLng']?.toDouble(),
      deliveryNotes: o['deliveryNotes'],
      items: (o['items'] as List).map((i) => OrderItemSummary(
        id: i['id'],
        itemId: i['itemId'],
        quantity: i['quantity'],
        unitPrice: i['unitPrice'],
        totalPrice: i['totalPrice'],
        currency: i['currency'],
        variantSku: i['variantSku'],
        variantName: i['variantName'],
        passengerData: i['passengerData'],
        createdAt: DateTime.parse(i['createdAt']),
        itemName: i['item']?['name'],
        itemType: i['item']?['type'],
      )).toList(),
      events: (o['events'] as List?)?.map((e) => OrderEventSummary(
        id: e['id'],
        orderId: e['orderId'],
        businessId: e['businessId'],
        fromStatus: e['fromStatus'],
        toStatus: e['toStatus'],
        actorId: e['actorId'],
        actorRole: e['actorRole'],
        note: e['note'],
        metadata: e['metadata'],
        deviceTimestamp: DateTime.parse(e['deviceTimestamp']),
        createdAt: DateTime.parse(e['createdAt']),
      )).toList(),
    )).toList();
  }
  throw Exception('Failed to load orders');
});

Future<String> _getAccessToken() async {
  return '';
}