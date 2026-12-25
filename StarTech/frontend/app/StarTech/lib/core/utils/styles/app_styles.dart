import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:google_fonts/google_fonts.dart';

import '../../theme/app_theme_colors.dart';
import '../colors/app_colors.dart';

class AppStyles {
  static TextStyle bold20Text(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.bricolageGrotesque(
      fontWeight: FontWeight.bold,
      fontSize: 20.sp,
      letterSpacing: -2.sp,
      color: colors.textColor,
    );
  }

  static TextStyle bold11VoltInk(BuildContext context) {
    return GoogleFonts.bricolageGrotesque(
      fontWeight: FontWeight.bold,
      fontSize: 11.sp,
      letterSpacing: 1.sp,
      color: AppColors.voltInk,
    );
  }

  static TextStyle bold22VoltInk(BuildContext context) {
    return GoogleFonts.bricolageGrotesque(
      fontWeight: FontWeight.bold,
      fontSize: 22.sp,
      letterSpacing: (-0.13).sp,
      color: AppColors.voltInk,
    );
  }

  static TextStyle medium13VoltInk(BuildContext context) {
    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w500,
      fontSize: 13.sp,
      color: AppColors.voltInk,
    );
  }

  static TextStyle medium13Text(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w500,
      fontSize: 13.sp,
      color: colors.textColor,
    );
  }

  static TextStyle semiBold14Onk(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w600,
      fontSize: 14.sp,
      color: colors.colorOnk,
    );
  }

  static TextStyle semiBold13Surface(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w600,
      fontSize: 13.sp,
      color: colors.surfaceColor,
    );
  }

  static TextStyle semiBold13Text(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w600,
      fontSize: 13.sp,
      color: colors.textColor,
    );
  }

  static TextStyle bold18White(BuildContext context) {
    return GoogleFonts.bricolageGrotesque(
      fontWeight: FontWeight.bold,
      fontSize: 18.sp,
      color: AppColors.lightSurfaceColor,
    );
  }

  static TextStyle regular13OffWhite(BuildContext context) {
    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w400,
      fontSize: 13.sp,
      color: Color(0xFFE6DAFF),
    );
  }

  static TextStyle bold13Primary(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.bricolageGrotesque(
      fontWeight: FontWeight.bold,
      fontSize: 13.sp,
      color: colors.primaryColor,
    );
  }

  static TextStyle bold28Text(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.bricolageGrotesque(
      fontWeight: FontWeight.bold,
      fontSize: 28.sp,
      letterSpacing: -1.sp,
      color: colors.textColor,
    );
  }

  static TextStyle bold14Text(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.bricolageGrotesque(
      fontWeight: FontWeight.bold,
      fontSize: 14.sp,
      color: colors.textColor,
    );
  }

  static TextStyle bold26Text(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.bricolageGrotesque(
      fontWeight: FontWeight.bold,
      fontSize: 26.sp,
      letterSpacing: -1.sp,
      color: colors.textColor,
    );
  }

  static TextStyle bold16LightText(BuildContext context) {

    return GoogleFonts.bricolageGrotesque(
      fontWeight: FontWeight.bold,
      fontSize: 16.sp,
      color: AppColors.lightTextColor,
    );
  }

  static TextStyle bold22Text(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    return GoogleFonts.bricolageGrotesque(
      fontWeight: FontWeight.bold,
      fontSize: 22.sp,
      letterSpacing: -1.sp,
      color: colors.textColor,
    );
  }

  static TextStyle regular14Secondary(BuildContext context) {
      final colors = Theme.of(context).extension<AppThemeColors>()!;

      return GoogleFonts.dmSans(
        fontWeight: FontWeight.w400,
        fontSize: 14.sp,
        color: colors.secondaryTextColor,
      );
  }

  static TextStyle regular12Success(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w400,
      fontSize: 12.sp,
      color: colors.success,
    );
  }

  static TextStyle regular12LightSecondary(BuildContext context) {

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w400,
      fontSize: 12.sp,
      color: AppColors.lightSecondaryTextColor,
    );
  }

  static TextStyle regular12Secondary(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w400,
      fontSize: 12.sp,
      color: colors.secondaryTextColor,
    );
  }

  static TextStyle medium12Secondary(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w500,
      fontSize: 12.sp,
      color: colors.secondaryTextColor,
    );
  }
  static TextStyle medium15Text(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w500,
      fontSize: 15.sp,
      color: colors.textColor,
    );
  }
  static TextStyle regular14Text(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w400,
      fontSize: 14.sp,
      color: colors.textColor,
    );
  }

  static TextStyle bold15Text(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.bricolageGrotesque(
      fontWeight: FontWeight.bold,
      fontSize: 15.sp,
      color: colors.textColor,
    );
  }

  static TextStyle medium14Text(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w500,
      fontSize: 14.sp,
      color: colors.textColor,
    );
  }

  static TextStyle medium14Secondary(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w500,
      fontSize: 14.sp,
      color: colors.secondaryTextColor,
    );
  }

  static TextStyle semiBold15Onk(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w600,
      fontSize: 15.sp,
      color: colors.colorOnk,
    );
  }

  static TextStyle semiBold15Ink(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w600,
      fontSize: 15.sp,
      color: colors.colorInk,
    );
  }

  static TextStyle medium13Secondary(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w500,
      fontSize: 13.sp,
      color: colors.secondaryTextColor,
    );
  }

  static TextStyle semiBold13Primary(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w600,
      fontSize: 13.sp,
      color: colors.primaryColor,
    );
  }

  static TextStyle semiBold13Navy(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w600,
      fontSize: 13.sp,
      color: colors.navyColor,
    );
  }

  static TextStyle bold18Text(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.bricolageGrotesque(
      fontWeight: FontWeight.bold,
      fontSize: 18.sp,
      color: colors.textColor,
    );
  }

  static TextStyle semiBold18Ink(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.inter(
      fontWeight: FontWeight.w600,
      fontSize: 18.sp,
      color: colors.colorInk,
    );
  }

  static TextStyle semiBold11Primary(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w600,
      fontSize: 11.sp,
      color: colors.primaryColor,
    );
  }

  static TextStyle semiBold12Success(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w600,
      fontSize: 12.sp,
      color: colors.success,
    );
  }

  static TextStyle semiBold14Text(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w600,
      fontSize: 14.sp,
      color: colors.textColor,
    );
  }

  static TextStyle medium11Secondary(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w500,
      fontSize: 11.sp,
      color: colors.secondaryTextColor,
    );
  }

  static TextStyle bold16Text(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.bricolageGrotesque(
      fontWeight: FontWeight.bold,
      fontSize: 16.sp,
      color: colors.textColor,
    );
  }

  static TextStyle semiBold11AI(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w600,
      fontSize: 11.sp,
      color: colors.aiColor,
    );
  }

  static TextStyle semiBold11Secondary(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return GoogleFonts.dmSans(
      fontWeight: FontWeight.w600,
      fontSize: 11.sp,
      color: colors.secondaryTextColor,
    );
  }
}
