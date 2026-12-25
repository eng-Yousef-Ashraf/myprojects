import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';

import '../utils/images/app_images.dart';
import '../utils/styles/app_styles.dart';

class CatBox extends StatelessWidget {
  final Color bgColor;
  final String title;
  final String subtitle;
  const CatBox({super.key, required this.bgColor, required this.title, required this.subtitle});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: EdgeInsets.symmetric(horizontal: 14.w, vertical: 14.h),
      decoration: BoxDecoration(
        color: bgColor,
        borderRadius: BorderRadius.circular(12.r),
        border: Border.all(color: Colors.transparent),
      ),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Image.asset(Theme.of(context).brightness == Brightness.light ? AppImages.lightSparkle : AppImages.darkSparkle),
          Column(
            spacing: 2.h,
            children: [
              Text(title, style: AppStyles.bold16LightText(context)),
              Text(subtitle, style: AppStyles.regular12LightSecondary(context)),
            ],
          )
        ],
      ),
    );
  }
}
