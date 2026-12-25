import 'package:easy_localization/easy_localization.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';

import '../theme/app_theme_colors.dart';
import '../utils/styles/app_styles.dart';

class DeviceCard extends StatelessWidget {
  final String title;
  final String price;
  final String image;
  final String condition;
  final VoidCallback onAddToCartTap;
  final VoidCallback? onFavouriteTap;
  final VoidCallback? onDeviceTap;
  const DeviceCard({
    super.key,
    required this.title,
    required this.price,
    required this.image,
    required this.condition,
    required this.onAddToCartTap,
    required this.onFavouriteTap,
    required this.onDeviceTap,
  });

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    return Container(
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(12.r),
        color: colors.surfaceColor,
        border: Border.all(color: colors.borderColor, width: 1.w),
      ),
      child: Padding(
        padding: EdgeInsetsGeometry.directional(
          start: 10.w,
          end: 8.w,
          top: 10.h,
          bottom: 10.h,
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          spacing: 8.h,
          children: [
            Expanded(
              child: InkWell(
                onTap: onDeviceTap,
                child: Container(
                  height: 135.h,
                  decoration: BoxDecoration(
                    color: colors.itemBg,
                    borderRadius: BorderRadius.circular(10.r),
                    border: Border.all(color: colors.borderColor, width: 1.w),
                  ),
                  child: Stack(
                    children: [
                      // Product image
                      Positioned.fill(
                        child: ClipRRect(
                          borderRadius: BorderRadius.circular(10.r),
                          child: Image.asset(image, fit: BoxFit.contain),
                        ),
                      ),

                      // New / Used badge (top-left)
                      Positioned(
                        top: 8.h,
                        left: 8.w,
                        child: Container(
                          padding: EdgeInsets.symmetric(
                            horizontal: 8.w,
                            vertical: 4.h,
                          ),
                          decoration: BoxDecoration(
                            color: condition == 'common.new'.tr() || condition == 'New'
                                ? colors.successSoft
                                : condition == 'common.refurb'.tr() || condition == 'Refurb.'
                                ? colors.primaryColorSoft
                                : colors.warningSoft,
                            borderRadius: BorderRadius.circular(100.r),
                          ),
                          child: Text(
                            condition,
                            style: AppStyles.semiBold12Success(context).copyWith(
                              color: condition == 'common.new'.tr() || condition == 'New'
                                  ? colors.success
                                  : condition == 'common.refurb'.tr() || condition == 'Refurb.'
                                  ? colors.primaryColor
                                  : colors.warning,
                            ),
                          ),
                        ),
                      ),

                      // Favourite icon (top-right)
                      Positioned(
                        top: 8.h,
                        right: 8.w,
                        child: InkWell(
                          onTap: onFavouriteTap,
                          child: Container(
                            padding: EdgeInsets.all((7.5).r),
                            decoration: BoxDecoration(
                              color: colors.surfaceColor,
                              borderRadius: BorderRadius.circular(100.r),
                              border: Border.all(
                                color: colors.borderColor,
                                width: 1.w,
                              ),
                            ),
                            child: Icon(
                              Icons.favorite_border,
                              color: colors.colorInk,
                              size: 17.sp,
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ),
            Text(
              title,
              style: AppStyles.semiBold14Text(context),
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
            ),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Row(
                  spacing: (2.5).w,
                  children: [
                    Text(price, style: AppStyles.bold16Text(context)),
                    Text("common.egp".tr(), style: AppStyles.medium11Secondary(context)),
                  ],
                ),
                SizedBox(
                  width: 34.w,
                  height: 34.h,
                  child: IconButton(
                    onPressed: onAddToCartTap,
                    padding: EdgeInsets.all(9.r),
                    style: IconButton.styleFrom(
                      backgroundColor: colors.colorInk,
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(8.r),
                      ),
                    ),
                    icon: Icon(Icons.add, color: colors.colorOnk, size: 16.sp),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
