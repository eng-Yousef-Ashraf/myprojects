import 'package:easy_localization/easy_localization.dart';
import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:star_tech/core/theme/app_theme.dart';
import 'package:star_tech/features/auth/presentation/screens/forget_password.dart';

import 'core/theme/theme_cubit.dart';
import 'core/utils/routes/app_routes.dart';
import 'features/auth/presentation/screens/login.dart';
import 'features/auth/presentation/screens/register.dart';
import 'features/customer/presentation/screens/ai.dart';
import 'features/customer/presentation/screens/cart.dart';
import 'features/customer/presentation/screens/category.dart';
import 'features/customer/presentation/screens/condition.dart';
import 'features/customer/presentation/screens/deals.dart';
import 'features/customer/presentation/screens/device_details.dart';
import 'features/customer/presentation/screens/main_layout.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await EasyLocalization.ensureInitialized();
  runApp(
    EasyLocalization(
      supportedLocales: [Locale('en'), Locale('ar')],
      path: 'assets/translations',
      fallbackLocale: Locale('en'),
      child: const MyApp(),
    ),
  );
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});
  @override
  Widget build(BuildContext context) {
    return ScreenUtilInit(
      designSize: const Size(390, 844),
      minTextAdapt: true,
      splitScreenMode: true,
      builder: (context, child) {
        return BlocProvider(
          create: (_) => ThemeCubit(),
          child: BlocBuilder<ThemeCubit, ThemeMode>(
            builder: (context, themeMode) {
              return MaterialApp(
                title: 'StarTech',
                debugShowCheckedModeBanner: false,
                localizationsDelegates: context.localizationDelegates,
                supportedLocales: context.supportedLocales,
                locale: context.locale,
                theme: AppTheme.lightTheme,
                darkTheme: AppTheme.darkTheme,
                themeMode: themeMode,
                themeAnimationDuration: const Duration(milliseconds: 200),
                themeAnimationCurve: Curves.easeInOut,
                initialRoute: AppRoutes.mainLayout,
                routes: {
                  AppRoutes.login: (context) => const Login(),
                  AppRoutes.register: (context) => const Register(),
                  AppRoutes.forgotPassword: (context) => const ForgetPassword(),
                  AppRoutes.mainLayout: (context) => const MainLayout(),
                  AppRoutes.ai: (context) => const AI(),
                  AppRoutes.deviceDetails: (context) => const DeviceDetails(),
                  AppRoutes.deals: (context) => const Deals(),
                  AppRoutes.cart: (context) => const Cart(),
                  AppRoutes.category: (context) => const Category(),
                  AppRoutes.condition: (context) => const Condition(),
                },
              );
            },
          ),
        );
      },
    );
  }
}
