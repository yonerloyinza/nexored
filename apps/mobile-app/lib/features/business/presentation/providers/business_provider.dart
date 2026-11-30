import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:dio/dio.dart';
import 'package:freezed_annotation/freezed_annotation.dart';

part 'business_provider.freezed.dart';

@freezed
class BusinessSummary with _$BusinessSummary {
  const factory BusinessSummary({
    required String id,
    required String name,
    required String slug,
    String? description,
    String? logoUrl,
    String? coverUrl,
    String? address,
    double? latitude,
    double? longitude,
    String? phone,
    String? email,
    String? website,
    required String timezone,
    required List<String> currencyList,
    required int defaultTtlMinutes,
    required int guaranteeDays,
    required String catalogVisibility,
    required bool isActive,
    required String myRole,
    required String myStatus,
    required DateTime createdAt,
    required DateTime updatedAt,
  }) = _BusinessSummary;
}

@freezed
class BusinessDetail with _$BusinessDetail {
  const factory BusinessDetail({
    required String id,
    required String name,
    required String slug,
    String? description,
    String? logoUrl,
    String? coverUrl,
    String? address,
    double? latitude,
    double? longitude,
    String? phone,
    String? email,
    String? website,
    required String timezone,
    required List<String> currencyList,
    required int defaultTtlMinutes,
    required int guaranteeDays,
    required String catalogVisibility,
    required bool isActive,
    required List<BusinessMemberSummary> members,
    required List<ItemSummary> items,
    required DateTime createdAt,
    required DateTime updatedAt,
  }) = _BusinessDetail;
}

@freezed
class BusinessMemberSummary with _$BusinessMemberSummary {
  const factory BusinessMemberSummary({
    required String id,
    required String userId,
    required String userEmail,
    String? userPhone,
    required String userFullName,
    String? userAvatarUrl,
    required String role,
    required String status,
    required DateTime joinedAt,
  }) = _BusinessMemberSummary;
}

@freezed
class ItemSummary with _$ItemSummary {
  const factory ItemSummary({
    required String id,
    required String type, // PHYSICAL_PRODUCT, TICKET_PASSAGE, RESTAURANT_PROMO
    required String name,
    String? description,
    required int basePrice,
    required String currency,
    required int stockQuantity,
    required int reservedQuantity,
    int? ttlMinutes,
    required String visibility,
    required bool requiresApproval,
    required bool isActive,
    required String referralCode,
    required List<String> marketingImages,
  }) = _ItemSummary;
}

final myBusinessesProvider = FutureProvider<List<BusinessSummary>>((ref) async {
  final dio = Dio(BaseOptions(
    baseUrl: 'http://localhost:3000/api/v1',
    headers: {'Authorization': 'Bearer ${await _getAccessToken()}'},
  ));
  
  final response = await dio.get('/businesses');
  if (response.statusCode == 200) {
    return (response.data['data'] as List).map((b) => BusinessSummary(
      id: b['id'],
      name: b['name'],
      slug: b['slug'],
      description: b['description'],
      logoUrl: b['logoUrl'],
      coverUrl: b['coverUrl'],
      address: b['address'],
      latitude: b['latitude']?.toDouble(),
      longitude: b['longitude']?.toDouble(),
      phone: b['phone'],
      email: b['email'],
      website: b['website'],
      timezone: b['timezone'],
      currencyList: List<String>.from(b['currencyList']),
      defaultTtlMinutes: b['defaultTtlMinutes'],
      guaranteeDays: b['guaranteeDays'],
      catalogVisibility: b['catalogVisibility'],
      isActive: b['isActive'],
      myRole: b['myRole'],
      myStatus: b['myStatus'],
      createdAt: DateTime.parse(b['createdAt']),
      updatedAt: DateTime.parse(b['updatedAt']),
    )).toList();
  }
  throw Exception('Failed to load businesses');
});

final businessDetailProvider = FutureProvider.family<BusinessDetail, String>((ref, businessId) async {
  final dio = Dio(BaseOptions(
    baseUrl: 'http://localhost:3000/api/v1',
    headers: {'Authorization': 'Bearer ${await _getAccessToken()}'},
  ));
  
  final response = await dio.get('/businesses/$businessId');
  if (response.statusCode == 200) {
    final b = response.data['data'];
    return BusinessDetail(
      id: b['id'],
      name: b['name'],
      slug: b['slug'],
      description: b['description'],
      logoUrl: b['logoUrl'],
      coverUrl: b['coverUrl'],
      address: b['address'],
      latitude: b['latitude']?.toDouble(),
      longitude: b['longitude']?.toDouble(),
      phone: b['phone'],
      email: b['email'],
      website: b['website'],
      timezone: b['timezone'],
      currencyList: List<String>.from(b['currencyList']),
      defaultTtlMinutes: b['defaultTtlMinutes'],
      guaranteeDays: b['guaranteeDays'],
      catalogVisibility: b['catalogVisibility'],
      isActive: b['isActive'],
      members: (b['members'] as List).map((m) => BusinessMemberSummary(
        id: m['id'],
        userId: m['user']['id'],
        userEmail: m['user']['email'],
        userPhone: m['user']['phone'],
        userFullName: m['user']['fullName'],
        userAvatarUrl: m['user']['avatarUrl'],
        role: m['role'],
        status: m['status'],
        joinedAt: DateTime.parse(m['joinedAt']),
      )).toList(),
      items: (b['items'] as List).map((i) => ItemSummary(
        id: i['id'],
        type: i['type'],
        name: i['name'],
        description: i['description'],
        basePrice: i['basePrice'],
        currency: i['currency'],
        stockQuantity: i['stockQuantity'],
        reservedQuantity: i['reservedQuantity'],
        ttlMinutes: i['ttlMinutes'],
        visibility: i['visibility'],
        requiresApproval: i['requiresApproval'],
        isActive: i['isActive'],
        referralCode: i['referralCode'],
        marketingImages: List<String>.from(i['marketingImages'] ?? []),
      )).toList(),
      createdAt: DateTime.parse(b['createdAt']),
      updatedAt: DateTime.parse(b['updatedAt']),
    );
  }
  throw Exception('Failed to load business detail');
});

Future<String> _getAccessToken() async {
  // Implementation would get from secure storage
  return '';
}