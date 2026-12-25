import 'package:easy_localization/easy_localization.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';

import '../theme/app_theme_colors.dart';
import '../utils/styles/app_styles.dart';

class ConditionBox extends StatelessWidget {
  final String condition;
  const ConditionBox({super.key, required this.condition});

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    return Container(
      padding: EdgeInsets.symmetric(horizontal: 14.w, vertical: 14.h),
      decoration: BoxDecoration(
        color: colors.surfaceColor,
        borderRadius: BorderRadius.circular(10.r),
        border: Border.all(color: colors.borderColor),
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            spacing: 2.h,
            children: [
              Text(condition, style: AppStyles.semiBold14Text(context)),
              Text(
                condition == 'common.new'.tr() || condition == 'New'
                    ? 'search.new_desc'.tr()
                    : condition == 'common.used'.tr() || condition == 'Used'
                        ? 'search.used_desc'.tr()
                        : 'search.refurbished_desc'.tr(),
                style: AppStyles.regular12Secondary(context),
              ),
            ],
          ),
          Container(
            padding: EdgeInsets.symmetric(horizontal: 8.w, vertical: 4.h),
            decoration: BoxDecoration(
              color: condition == 'common.new'.tr() || condition == 'New'
                  ? colors.successSoft
                  : condition == 'common.refurbished'.tr() ||
                        condition == 'refurbished'
                  ? colors.primaryColorSoft
                  : colors.warningSoft,
              borderRadius: BorderRadius.circular(100.r),
            ),
            child: Text(
              condition,
              style: AppStyles.semiBold12Success(context).copyWith(
                color: condition == 'common.new'.tr() || condition == 'New'
                    ? colors.success
                    : condition == 'common.refurbished'.tr() ||
                          condition == 'refurbished'
                    ? colors.primaryColor
                    : colors.warning,
              ),
            ),
          ),
        ],
      ),
    );
  }
}
