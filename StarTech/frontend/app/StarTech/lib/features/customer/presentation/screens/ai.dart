import 'package:easy_localization/easy_localization.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:star_tech/core/widgets/arrow_back.dart';
import '../../../../core/theme/app_theme_colors.dart';
import '../../../../core/utils/images/app_images.dart';
import '../../../../core/utils/styles/app_styles.dart';

class AI extends StatelessWidget {
  const AI({super.key});

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return Scaffold(
      body: SafeArea(
        child: Column(
          children: [
            Padding(
              padding: EdgeInsets.all(16.r),
              child: Row(
                spacing: 12.w,
                children: [
                  ArrowBack(),
                  Spacer(),
                  Column(
                    children: [
                      Text(
                        "ai.title".tr(),
                        style: AppStyles.bold16Text(context),
                      ),
                      Text(
                        "ai.online".tr(),
                        style: AppStyles.regular12Success(context),
                      ),
                    ],
                  ),
                  Spacer(),
                  Expanded(child: Text("")),
                ],
              ),
            ),
            SizedBox(height: 20.h),
            Image.asset(
              Theme.of(context).brightness == Brightness.dark
                  ? AppImages.darkBigAi
                  : AppImages.lightBigAi,
            ),
            SizedBox(height: 14.h),
            Text("ai.looking".tr(), style: AppStyles.bold22Text(context)),
            SizedBox(height: 14.h),
            Text(
              "ai.sub-looking".tr(),
              style: AppStyles.regular14Secondary(context),
              textAlign: TextAlign.center,
            ),
            Expanded(
              child: Padding(
                padding: EdgeInsets.all(16.r),
                child: ListView.separated(
                  itemBuilder: (context, index) {
                    final suggestions = [
                      "ai.suggestions.best_phones".tr(),
                      "ai.suggestions.gaming_laptops".tr(),
                      "ai.suggestions.battery_life".tr(),
                    ];
                    return Container(
                      padding: EdgeInsets.all(14.r),
                      decoration: BoxDecoration(
                        color: colors.surfaceColor,
                        borderRadius: BorderRadius.circular(10.r),
                        border: Border.all(color: colors.borderAi),
                      ),
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Text(
                            suggestions[index],
                            style: AppStyles.medium13Text(context),
                          ),
                          Icon(
                            Icons.arrow_forward,
                            color: colors.aiColor,
                            size: 14.sp,
                          ),
                        ],
                      ),
                    );
                  },
                  separatorBuilder: (context, index) => SizedBox(height: 14.h),
                  itemCount: 3,
                ),
              ),
            ),
            Container(
              padding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 12.h),
              decoration: BoxDecoration(
                color: colors.surfaceColor,
                boxShadow: [
                  BoxShadow(
                    color: Colors.black.withValues(alpha: 0.05),
                    blurRadius: 10,
                    offset: const Offset(0, -5),
                  ),
                ],
              ),
              child: TextField(
                cursorColor: colors.aiColor,
                textInputAction: TextInputAction.send,
                style: AppStyles.regular14Text(context),
                decoration: InputDecoration(
                  hintText: "ai.type_message".tr(),
                  hintStyle: AppStyles.regular14Secondary(context),
                  border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(24.r),
                    borderSide: BorderSide.none,
                  ),

                  enabledBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(24.r),
                    borderSide: BorderSide.none,
                  ),

                  focusedBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(24.r),
                    borderSide: BorderSide.none,
                  ),

                  contentPadding: EdgeInsets.symmetric(
                    horizontal: 16.w,
                    vertical: 15.h,
                  ),

                  filled: true,
                  fillColor: colors.bgColor,
                  suffixIcon: IconButton(
                    onPressed: () {},
                    icon: CircleAvatar(
                      backgroundColor: colors.aiColor,
                      radius: 18.r,
                      child: Icon(
                        Icons.arrow_upward_sharp,
                        color: Colors.white,
                        size: 18.sp,
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
