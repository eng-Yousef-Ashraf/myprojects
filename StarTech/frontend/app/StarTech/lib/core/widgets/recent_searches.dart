import 'package:flutter/cupertino.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';

import '../theme/app_theme_colors.dart';
import '../utils/styles/app_styles.dart';

class RecentSearches extends StatelessWidget {
  final String recentText;
  const RecentSearches({super.key,required this.recentText});

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    return Container(
      height: 38.h,
      padding: EdgeInsets.symmetric(vertical: 10.h),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Row(
            spacing: 8.w,
            children: [
              Icon(CupertinoIcons.refresh_bold, color: colors.textColor,size: 14.sp),
              Text(recentText, style:AppStyles.regular14Text(context)),
            ],
          ),
          Icon(CupertinoIcons.arrow_up_left, color: colors.textColor, size: 14.sp),
        ],
      ),
    );
  }
}
