import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:dio/dio.dart';
import 'package:freezed_annotation/freezed_annotation.dart';

part 'wallet_provider.freezed.dart';

@freezed
class WalletSummary with _$WalletSummary {
  const factory WalletSummary({
    required String id,
    required String type,
    required String currency,
    required int balance,
    required int heldBalance,
    required DateTime createdAt,
    required DateTime updatedAt,
  }) = _WalletSummary;

  const WalletSummary._();

  int get availableBalance => balance - heldBalance;
}

@freezed
class WalletTransactionSummary with _$WalletTransactionSummary {
  const factory WalletTransactionSummary({
    required String id,
    required String walletId,
    required String businessId,
    required String userId,
    required String type,
    required String currency,
    required int amount,
    required int balanceAfter,
    required String reason,
    String? referenceId,
    String? referenceType,
    required String idempotencyKey,
    required DateTime createdAt,
  }) = _WalletTransactionSummary;
}

@freezed
class SettlementSummary with _$SettlementSummary {
  const factory SettlementSummary({
    required String id,
    required String businessId,
    required String requesterId,
    String? confirmerId,
    required String walletId,
    required int amount,
    required String currency,
    required String method, // TRANSFER, CASH
    required String status, // REQUESTED, MARKED_PAID, CONFIRMED, DISPUTED, CANCELLED
    String? evidenceUrl,
    String? confirmerNote,
    required DateTime requestedAt,
    DateTime? markedPaidAt,
    DateTime? confirmedAt,
    DateTime? cancelledAt,
    required DateTime createdAt,
    required DateTime updatedAt,
    String? requesterName,
    String? confirmerName,
    String? walletType,
  }) = _SettlementSummary;
}

final myWalletsProvider = FutureProvider.family<List<WalletSummary>, String>((ref, businessId) async {
  final dio = Dio(BaseOptions(
    baseUrl: 'http://localhost:3000/api/v1',
    headers: {'Authorization': 'Bearer ${await _getAccessToken()}'},
  ));
  
  final response = await dio.get('/businesses/$businessId/wallets');
  if (response.statusCode == 200) {
    return (response.data['data'] as List).map((w) => WalletSummary(
      id: w['id'],
      type: w['type'],
      currency: w['currency'],
      balance: w['balance'],
      heldBalance: w['heldBalance'],
      createdAt: DateTime.parse(w['createdAt']),
      updatedAt: DateTime.parse(w['updatedAt']),
    )).toList();
  }
  throw Exception('Failed to load wallets');
});

final walletTransactionsProvider = FutureProvider.family<List<WalletTransactionSummary>, ({String businessId, String walletId, String? cursor})>((ref, params) async {
  final dio = Dio(BaseOptions(
    baseUrl: 'http://localhost:3000/api/v1',
    headers: {'Authorization': 'Bearer ${await _getAccessToken()}'},
  ));
  
  final queryParams = <String, dynamic>{'take': 50};
  if (params.cursor != null) queryParams['cursor'] = params.cursor;
  
  final response = await dio.get('/businesses/${params.businessId}/wallets/${params.walletId}/transactions', queryParameters: queryParams);
  if (response.statusCode == 200) {
    return (response.data['data']['items'] as List).map((t) => WalletTransactionSummary(
      id: t['id'],
      walletId: t['walletId'],
      businessId: t['businessId'],
      userId: t['userId'],
      type: t['type'],
      currency: t['currency'],
      amount: t['amount'],
      balanceAfter: t['balanceAfter'],
      reason: t['reason'],
      referenceId: t['referenceId'],
      referenceType: t['referenceType'],
      idempotencyKey: t['idempotencyKey'],
      createdAt: DateTime.parse(t['createdAt']),
    )).toList();
  }
  throw Exception('Failed to load transactions');
});

final mySettlementsProvider = FutureProvider.family<List<SettlementSummary>, ({String businessId, String role, String userId, String? status, String? cursor})>((ref, params) async {
  final dio = Dio(BaseOptions(
    baseUrl: 'http://localhost:3000/api/v1',
    headers: {'Authorization': 'Bearer ${await _getAccessToken()}'},
  ));
  
  final queryParams = <String, dynamic>{'take': 20};
  if (params.status != null) queryParams['status'] = params.status;
  if (params.cursor != null) queryParams['cursor'] = params.cursor;
  
  final response = await dio.get('/businesses/${params.businessId}/settlements', queryParameters: queryParams);
  if (response.statusCode == 200) {
    return (response.data['data']['items'] as List).map((s) => SettlementSummary(
      id: s['id'],
      businessId: s['businessId'],
      requesterId: s['requesterId'],
      confirmerId: s['confirmerId'],
      walletId: s['walletId'],
      amount: s['amount'],
      currency: s['currency'],
      method: s['method'],
      status: s['status'],
      evidenceUrl: s['evidenceUrl'],
      confirmerNote: s['confirmerNote'],
      requestedAt: DateTime.parse(s['requestedAt']),
      markedPaidAt: s['markedPaidAt'] != null ? DateTime.parse(s['markedPaidAt']) : null,
      confirmedAt: s['confirmedAt'] != null ? DateTime.parse(s['confirmedAt']) : null,
      cancelledAt: s['cancelledAt'] != null ? DateTime.parse(s['cancelledAt']) : null,
      createdAt: DateTime.parse(s['createdAt']),
      updatedAt: DateTime.parse(s['updatedAt']),
      requesterName: s['requester']?['fullName'],
      confirmerName: s['confirmer']?['fullName'],
      walletType: s['wallet']?['type'],
    )).toList();
  }
  throw Exception('Failed to load settlements');
});

Future<String> _getAccessToken() async {
  return '';
}