import 'package:flutter/material.dart';
import '../utils/colors/app_colors.dart';
import 'app_theme_colors.dart';

class AppTheme  {
  static final lightTheme = ThemeData(
    brightness: Brightness.light,
    scaffoldBackgroundColor: AppColors.lightBgColor,
    bottomNavigationBarTheme: BottomNavigationBarThemeData(
      backgroundColor: AppColors.lightSurfaceColor,
      selectedItemColor: AppColors.lightPrimaryColor,
      unselectedItemColor: AppColors.lightSecondaryTextColor,
      showUnselectedLabels: true,
      elevation: 0,
    ),
    extensions: const [
      AppThemeColors(
        bgColor: AppColors.lightBgColor,
        textColor: AppColors.lightTextColor,
        secondaryTextColor: AppColors.lightSecondaryTextColor,
        surfaceColor: AppColors.lightSurfaceColor,
        borderColor: AppColors.lightBorderColor,
        colorInk: AppColors.lightColorInk,
        colorOnk: AppColors.lightColorOnk,
        errorColor: AppColors.lightErrorColor,
        primaryColor: AppColors.lightPrimaryColor,
        aiColor: AppColors.lightAiColor,
        navyColor: AppColors.lightNavyColor,
        successSoft: AppColors.lightSuccessSoft,
        success: AppColors.lightSuccess,
        itemBg: AppColors.lightItemBg,
        primaryColorSoft: AppColors.lightPrimarySoft,
        warningSoft: AppColors.lightWarningSoft,
        warning: AppColors.lightWarning,
        borderAi: AppColors.lightBorderAi,
        aiSoft: AppColors.lightAiSoft,
        error: AppColors.lightError,
        errorBorder:AppColors.lightErrorBorder
      ),
    ],
  );

  static final darkTheme = ThemeData(
    brightness: Brightness.dark,
    scaffoldBackgroundColor: AppColors.darkBgColor,
    bottomNavigationBarTheme: BottomNavigationBarThemeData(
      backgroundColor: AppColors.darkSurfaceColor,
      selectedItemColor: AppColors.darkPrimaryColor,
      unselectedItemColor: AppColors.darkSecondaryTextColor,
      showUnselectedLabels: true,
      elevation: 0
    ),
    extensions: const [
      AppThemeColors(
        bgColor: AppColors.darkBgColor,
        textColor: AppColors.darkTextColor,
        secondaryTextColor: AppColors.darkSecondaryTextColor,
        surfaceColor: AppColors.darkSurfaceColor,
        borderColor: AppColors.darkBorderColor,
        colorInk: AppColors.darkColorInk,
        colorOnk: AppColors.darkColorOnk,
        errorColor: AppColors.darkErrorColor,
        primaryColor: AppColors.darkPrimaryColor,
        aiColor: AppColors.darkAiColor,
        navyColor: AppColors.darkNavyColor,
        successSoft: AppColors.darkSuccessSoft,
        success: AppColors.darkSuccess,
        itemBg: AppColors.darkItemBg,
        primaryColorSoft: AppColors.darkPrimarySoft,
        warningSoft: AppColors.darkWarningSoft,
        warning: AppColors.darkWarning,
        borderAi: AppColors.darkBorderAi,
        aiSoft: AppColors.darkAiSoft,
        error: AppColors.darkError,
        errorBorder:AppColors.darkErrorBorder
      ),
    ],
  );
}
