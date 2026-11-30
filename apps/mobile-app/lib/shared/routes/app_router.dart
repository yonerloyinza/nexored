import 'package:nexored_mobile/features/auth/presentation/providers/auth_provider.dart';
import 'package:flutter/material.dart';
import 'package:nexored_mobile/features/auth/presentation/pages/login_page.dart';
import 'package:nexored_mobile/features/auth/presentation/pages/otp_page.dart';
import 'package:nexored_mobile/features/business/presentation/pages/business_list_page.dart';
import 'package:nexored_mobile/features/business/presentation/pages/business_detail_page.dart';
import 'package:nexored_mobile/features/orders/presentation/pages/orders_page.dart';
import 'package:nexored_mobile/features/orders/presentation/pages/order_detail_page.dart';
import 'package:nexored_mobile/features/orders/presentation/pages/scanner_page.dart';
import 'package:nexored_mobile/features/wallet/presentation/pages/wallet_page.dart';
import 'package:nexored_mobile/features/chat/presentation/pages/chat_page.dart';
import 'package:nexored_mobile/features/profile/presentation/pages/profile_page.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

final appRouterProvider = Provider<GoRouter>((ref) {
  final authState = ref.watch(authStateProvider);
  
  return GoRouter(
    initialLocation: '/auth/login',
    redirect: (context, state) {
          final isAuthRoute = state.matchedLocation.startsWith('/auth');
      
      final isAuthenticated = authState.maybeWhen(authenticated: (_, __, ___, ____) => true, orElse: () => false);
      if (!isAuthenticated && !isAuthRoute) {
        return '/auth/login';
      }
      
      if (isAuthenticated && isAuthRoute) {
        return '/business';
      }
      
      return null;
    },
    routes: [
      // Auth routes
      GoRoute(
        path: '/auth/login',
        name: 'login',
        builder: (context, state) => const LoginPage(),
      ),
      GoRoute(
        path: '/auth/otp',
        name: 'otp',
        builder: (context, state) => const OtpPage(),
      ),
      
      // Main app routes (with shell)
      ShellRoute(
        builder: (context, state, child) => MainShell(child: child),
        routes: [
          GoRoute(
            path: '/business',
            name: 'business-list',
            builder: (context, state) => const BusinessListPage(),
          ),
          GoRoute(
            path: '/business/:businessId',
            name: 'business-detail',
            builder: (context, state) => BusinessDetailPage(
              businessId: state.pathParameters['businessId']!,
            ),
          ),
          GoRoute(
            path: '/orders',
            name: 'orders',
            builder: (context, state) => const OrdersPage(),
          ),
          GoRoute(
            path: '/orders/:orderId',
            name: 'order-detail',
            builder: (context, state) => OrderDetailPage(
              orderId: state.pathParameters['orderId']!,
            ),
          ),
          GoRoute(
            path: '/scanner',
            name: 'scanner',
            builder: (context, state) => const ScannerPage(),
          ),
          GoRoute(
            path: '/wallet',
            name: 'wallet',
            builder: (context, state) => const WalletPage(),
          ),
          GoRoute(
            path: '/chat',
            name: 'chat',
            builder: (context, state) => const ChatPage(),
          ),
          GoRoute(
            path: '/profile',
            name: 'profile',
            builder: (context, state) => const ProfilePage(),
          ),
        ],
      ),
    ],
    errorBuilder: (context, state) => Scaffold(
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.error_outline, size: 64, color: Colors.red),
            const SizedBox(height: 16),
            Text('Página no encontrada', style: Theme.of(context).textTheme.headlineSmall),
            const SizedBox(height: 8),
            Text(state.error.toString(), style: Theme.of(context).textTheme.bodyMedium),
            const SizedBox(height: 16),
            ElevatedButton(
              onPressed: () => context.go('/business'),
              child: const Text('Volver al inicio'),
            ),
          ],
        ),
      ),
    ),
  );
});

class MainShell extends StatelessWidget {
  final Widget child;
  const MainShell({super.key, required this.child});

  @override
  Widget build(BuildContext context) {
    return Scaffold(body: child);
  }
}
