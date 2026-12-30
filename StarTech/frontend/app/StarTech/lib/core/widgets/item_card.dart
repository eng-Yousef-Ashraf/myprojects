import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';

import '../theme/app_theme_colors.dart';
import '../utils/styles/app_styles.dart';

class ItemCard extends StatelessWidget {
  final String title;
  final String price;
  final String image;
  final String condition;
  final Widget? child;
  const ItemCard({super.key, required this.title, required this.price, required this.image, required this.condition, required this.child});

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    return Container(
      padding: EdgeInsets.symmetric(horizontal: 12.w, vertical: 19.h),
      decoration: BoxDecoration(
        color: colors.surfaceColor,
        borderRadius: BorderRadius.circular(12.r),
        border: Border.all(color: colors.borderColor),
      ),
      child: Row(
        children: [
          Container(
            width: 84.w,
            height: 96.h,
            padding: EdgeInsets.symmetric(horizontal: (23.5).w, vertical: (10.5).h),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(10.r),
              color: colors.bgColor,
            ),
            child: Image.asset(image, fit: BoxFit.contain,width: 37.w,height: 75.h),
          ),
          SizedBox(width: 12.w),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              spacing: 4.h,
              children: [
                Text(title, style: AppStyles.semiBold14Text(context)),
                Container(
                  padding: EdgeInsets.symmetric(horizontal: 10.w, vertical: 4.h),
                  decoration: BoxDecoration(
                    color: condition=='New'?colors.successSoft:condition=='Used'?colors.warningSoft:colors.primaryColorSoft,
                    borderRadius: BorderRadius.circular(100.r),
                  ),
                  child: Text(condition, style: AppStyles.semiBold12Success(context).copyWith(
                    color: condition=='New'?colors.success:condition=='Used'?colors.warning:colors.primaryColor,
                  )),
                ),
                Text(price,style: AppStyles.bold15Text(context))
              ],
            ),
          ),
          child!
        ]
      ),
    );
  }
}
