import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';

import '../theme/app_theme_colors.dart';
import '../utils/styles/app_styles.dart';

class CustomButton extends StatelessWidget {
  final String text;
  final VoidCallback onPressed;
  const CustomButton({super.key, required this.text, required this.onPressed});

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    return  SizedBox(
      width: 176.w,
      child: ElevatedButton(
        style: ElevatedButton.styleFrom(
          backgroundColor: colors.colorInk,
          foregroundColor: colors.colorOnk,
          padding: EdgeInsets.symmetric(vertical: 14.h,horizontal: 28.w),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10.r),),
        ),
        onPressed: onPressed,
        child: Text(text, style: AppStyles.semiBold15Onk(context),maxLines: 1,),
      ),
    );
  }
}
