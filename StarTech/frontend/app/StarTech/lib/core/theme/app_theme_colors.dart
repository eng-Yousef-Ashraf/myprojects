import 'package:flutter/material.dart';

@immutable
class AppThemeColors extends ThemeExtension<AppThemeColors> {
  final Color bgColor;
  final Color textColor;
  final Color secondaryTextColor;
  final Color surfaceColor;
  final Color borderColor;
  final Color colorInk;
  final Color colorOnk;
  final Color errorColor;
  final Color primaryColor;
  final Color aiColor;
  final Color navyColor;
  final Color successSoft;
  final Color success;
  final Color itemBg;
  final Color primaryColorSoft;
  final Color warningSoft;
  final Color warning;
  final Color borderAi;
  final Color aiSoft;
  final Color error;
  final Color errorBorder;



  const AppThemeColors({
    required this.bgColor,
    required this.textColor,
    required this.secondaryTextColor,
    required this.surfaceColor,
    required this.borderColor,
    required this.colorInk,
    required this.colorOnk,
    required this.errorColor,
    required this.primaryColor,
    required this.aiColor,
    required this.navyColor,
    required this.successSoft,
    required this.success,
    required this.itemBg,
    required this.primaryColorSoft,
    required this.warningSoft,
    required this.warning,
    required this.borderAi,
    required this.aiSoft,
    required this.error,
    required this.errorBorder
  });

  @override
  AppThemeColors copyWith({
    Color? bgColor,
    Color? textColor,
    Color? secondaryTextColor,
    Color? surfaceColor,
    Color? borderColor,
    Color? colorInk,
    Color? colorOnk,
    Color? errorColor,
    Color? primaryColor,
    Color? aiColor,
    Color? navyColor,
    Color? successSoft,
    Color? success,
    Color? itemBg,
    Color? primaryColorSoft,
    Color? warningSoft,
    Color? warning,
    Color? borderAi,
    Color? aiSoft,
    Color? error,
    Color? errorBorder
  }) {
    return AppThemeColors(
      bgColor: bgColor ?? this.bgColor,
      textColor: textColor ?? this.textColor,
      secondaryTextColor: secondaryTextColor ?? this.secondaryTextColor,
      surfaceColor: surfaceColor ?? this.surfaceColor,
      borderColor: borderColor ?? this.borderColor,
      colorInk: colorInk ?? this.colorInk,
      colorOnk: colorOnk ?? this.colorOnk,
      errorColor: errorColor ?? this.errorColor,
      primaryColor: primaryColor ?? this.primaryColor,
      aiColor: aiColor ?? this.aiColor,
      navyColor: navyColor ?? this.navyColor,
      successSoft: successSoft ?? this.successSoft,
      success: success ?? this.success,
      itemBg: itemBg ?? this.itemBg,
      primaryColorSoft: primaryColorSoft ?? this.primaryColorSoft,
      warningSoft: warningSoft ?? this.warningSoft,
      warning: warning ?? this.warning,
      borderAi: borderAi ?? this.borderAi,
      aiSoft: aiSoft ?? this.aiSoft,
      error: error ?? this.error,
      errorBorder: errorBorder ?? this.errorBorder
    );
  }

  @override
  AppThemeColors lerp(covariant AppThemeColors? other, double t) {
    if (other == null) return this;

    return AppThemeColors(
      bgColor: Color.lerp(bgColor, other.bgColor, t)!,
      textColor: Color.lerp(textColor, other.textColor, t)!,
      secondaryTextColor: Color.lerp(
        secondaryTextColor,
        other.secondaryTextColor,
        t,
      )!,
      surfaceColor: Color.lerp(surfaceColor, other.surfaceColor, t)!,
      borderColor: Color.lerp(borderColor, other.borderColor, t)!,
      colorInk: Color.lerp(colorInk, other.colorInk, t)!,
      colorOnk: Color.lerp(colorOnk, other.colorOnk, t)!,
      errorColor: Color.lerp(errorColor, other.errorColor, t)!,
      primaryColor: Color.lerp(primaryColor, other.primaryColor, t)!,
      aiColor: Color.lerp(aiColor, other.aiColor, t)!,
      navyColor: Color.lerp(navyColor, other.navyColor, t)!,
      successSoft: Color.lerp(successSoft, other.successSoft, t)!,
      success: Color.lerp(success, other.success, t)!,
      itemBg: Color.lerp(itemBg, other.itemBg, t)!,
      primaryColorSoft: Color.lerp(primaryColorSoft, other.primaryColorSoft, t)!,
      warningSoft: Color.lerp(warningSoft, other.warningSoft, t)!,
      warning: Color.lerp(warning, other.warning, t)!,
      borderAi: Color.lerp(borderAi, other.borderAi, t)!,
      aiSoft: Color.lerp(aiSoft, other.aiSoft, t)!,
      error: Color.lerp(error, other.error, t)!,
      errorBorder: Color.lerp(errorBorder,other.errorBorder,t)!
    );
  }
}
