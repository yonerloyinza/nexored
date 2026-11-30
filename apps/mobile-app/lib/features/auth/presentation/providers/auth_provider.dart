import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:freezed_annotation/freezed_annotation.dart';
import 'package:dio/dio.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';

part 'auth_provider.freezed.dart';

@freezed
class AuthState with _$AuthState {
  const factory AuthState.authenticated({
    required String accessToken,
    required String refreshToken,
    required UserProfile user,
    required List<BusinessMembership> memberships,
  }) = _Authenticated;

  const factory AuthState.unauthenticated() = _Unauthenticated;

  const factory AuthState.loading() = _Loading;

  const factory AuthState.error(String message) = _Error;
}

@freezed
class UserProfile with _$UserProfile {
  const factory UserProfile({
    required String id,
    String? email,
    String? phone,
    required String fullName,
    String? avatarUrl,
  }) = _UserProfile;
}

@freezed
class BusinessMembership with _$BusinessMembership {
  const factory BusinessMembership({
    required String businessId,
    required String businessName,
    required String businessSlug,
    required String role, // OWNER, CASHIER, AGENT, COURIER
    required String status, // ACTIVE, PENDING_APPROVAL, BLOCKED
    required List<String> currencyList,
  }) = _BusinessMembership;
}

class AuthNotifier extends StateNotifier<AuthState> {
  final Dio _dio;
  final FlutterSecureStorage _storage;

  AuthNotifier(this._dio, this._storage) : super(const AuthState.unauthenticated()) {
    _checkStoredAuth();
  }

  Future<void> _checkStoredAuth() async {
    state = const AuthState.loading();
    
    final accessToken = await _storage.read(key: 'access_token');
    final refreshToken = await _storage.read(key: 'refresh_token');
    
    if (accessToken != null && refreshToken != null) {
      // Validate token with backend
      try {
        _dio.options.headers['Authorization'] = 'Bearer $accessToken';
        final response = await _dio.get('/api/v1/auth/me');
        
        if (response.statusCode == 200) {
            final data = response.data;
            state = AuthState.authenticated(
            accessToken: accessToken,
            refreshToken: refreshToken,
            user: UserProfile(
              id: data['id'],
              email: data['email'],
              phone: data['phone'],
              fullName: data['fullName'],
              avatarUrl: data['avatarUrl'],
            ),
            memberships: (data['businessMemberships'] as List).map((m) => BusinessMembership(
              businessId: m['businessId'],
              businessName: m['businessName'],
              businessSlug: m['businessSlug'],
              role: m['role'],
              status: m['status'],
              currencyList: List<String>.from(m['currencyList']),
            )).toList(),
          );
        } else {
          await _clearTokens();
          state = const AuthState.unauthenticated();
        }
      } catch (e) {
        // Try refresh token
        await _tryRefreshToken(refreshToken);
      }
    } else {
      state = const AuthState.unauthenticated();
    }
  }

  Future<void> _tryRefreshToken(String refreshToken) async {
    try {
      final response = await _dio.post('/api/v1/auth/refresh', 
        options: Options(headers: {'Authorization': 'Bearer $refreshToken'})
      );
      
      if (response.statusCode == 200) {
        final newAccessToken = response.data['data']['accessToken'];
        await _storage.write(key: 'access_token', value: newAccessToken);
        _dio.options.headers['Authorization'] = 'Bearer $newAccessToken';
        
        // Re-fetch user
        await _checkStoredAuth();
      } else {
        await _clearTokens();
        state = const AuthState.unauthenticated();
      }
    } catch (e) {
      await _clearTokens();
      state = const AuthState.unauthenticated();
    }
  }

  Future<void> login(String identifier, String password, {bool rememberMe = false}) async {
    state = const AuthState.loading();
    
    try {
      final response = await _dio.post('/api/v1/auth/login', data: {
        'identifier': identifier,
        'password': password,
        'rememberMe': rememberMe,
      });
      
      if (response.statusCode == 200) {
        final data = response.data['data'];
        final tokens = data['tokens'];
        
        await _storage.write(key: 'access_token', value: tokens['accessToken']);
        await _storage.write(key: 'refresh_token', value: tokens['refreshToken']);
        
        _dio.options.headers['Authorization'] = 'Bearer ${tokens['accessToken']}';
        
        state = AuthState.authenticated(
          accessToken: tokens['accessToken'],
          refreshToken: tokens['refreshToken'],
          user: UserProfile(
            id: data['user']['id'],
            email: data['user']['email'],
            phone: data['user']['phone'],
            fullName: data['user']['fullName'],
            avatarUrl: data['user']['avatarUrl'],
          ),
          memberships: (data['user']['businessMemberships'] as List).map((m) => BusinessMembership(
            businessId: m['businessId'],
            businessName: m['businessName'],
            businessSlug: m['businessSlug'],
            role: m['role'],
            status: m['status'],
            currencyList: List<String>.from(m['currencyList']),
          )).toList(),
        );
      } else {
        state = AuthState.error(response.data['error']?['message'] ?? 'Error de autenticación');
      }
    } on DioException catch (e) {
      state = AuthState.error(e.response?.data['error']?['message'] ?? 'Error de conexión');
    }
  }

  Future<void> requestOtp(String phone, String purpose) async {
    try {
      await _dio.post('/api/v1/auth/otp/request', data: {
        'phone': phone,
        'purpose': purpose,
      });
    } on DioException catch (e) {
      throw Exception(e.response?.data['error']?['message'] ?? 'Error enviando OTP');
    }
  }

  Future<void> verifyOtp(String phone, String code, String purpose) async {
    state = const AuthState.loading();
    
    try {
      final response = await _dio.post('/api/v1/auth/otp/verify', data: {
        'phone': phone,
        'code': code,
        'purpose': purpose,
      });
      
      if (response.statusCode == 200) {
        // For history access, we get a short-lived token
        // This would be handled differently in the actual app
        state = AuthState.error('OTP verified - implement history access flow');
      } else {
        state = AuthState.error(response.data['error']?['message'] ?? 'Código inválido');
      }
    } on DioException catch (e) {
      state = AuthState.error(e.response?.data['error']?['message'] ?? 'Error de conexión');
    }
  }

  Future<void> logout() async {
    await _clearTokens();
    _dio.options.headers.remove('Authorization');
    state = const AuthState.unauthenticated();
  }

  Future<void> _clearTokens() async {
    await _storage.delete(key: 'access_token');
    await _storage.delete(key: 'refresh_token');
  }
}

final authStateProvider = StateNotifierProvider<AuthNotifier, AuthState>((ref) {
  final dio = Dio(BaseOptions(
    baseUrl: 'http://localhost:3000/api/v1',
    connectTimeout: const Duration(seconds: 10),
    receiveTimeout: const Duration(seconds: 10),
  ));
  
  final storage = const FlutterSecureStorage();
  
  return AuthNotifier(dio, storage);
});