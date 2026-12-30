import 'package:easy_localization/easy_localization.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import '../../../../core/theme/app_theme_colors.dart';
import '../../../../core/utils/styles/app_styles.dart';
import '../../../../core/widgets/custom_button.dart';

class Profile extends StatelessWidget {
  const Profile({super.key});

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    final haveAccount = [true];
    return haveAccount.isNotEmpty
        ? Scaffold(
            body: SafeArea(
              child: ListView(
                padding: EdgeInsets.symmetric(
                  horizontal: 16.w,
                  vertical: 42.5.h,
                ),
                children: [
                  Text(
                    "profile.title".tr(),
                    style: AppStyles.bold26Text(context),
                  ),
                  SizedBox(height: 42.5.h),
                  _buildProfileHeader(context),
                  SizedBox(height: 14.h),
                  Container(
                    padding: EdgeInsets.symmetric(
                      horizontal: 12.w,
                      vertical: 14.h,
                    ),
                    decoration: BoxDecoration(
                      color: colors.surfaceColor,
                      borderRadius: BorderRadius.circular(12.r),
                      border: Border.all(color: colors.borderColor),
                    ),
                    child: Column(
                      children: [
                        _buildTile(context, "profile.orders".tr(), () {}),
                        _buildTile(context, "profile.addresses".tr(), () {}),
                        _buildTile(
                          context,
                          "profile.payment_methods".tr(),
                          () {},
                        ),
                        _buildSwitchTile(
                          context,
                          "profile.push_notifications".tr(),
                          true,
                        ),
                        _buildTileLang(
                          context,
                          "profile.language".tr(),
                          context.locale.languageCode == 'en'
                              ? 'profile.english'.tr()
                              : 'profile.arabic'.tr(),
                        ),
                      ],
                    ),
                  ),
                  SizedBox(height: 14.h),
                  ElevatedButton(
                    style: ElevatedButton.styleFrom(
                      backgroundColor: colors.surfaceColor,
                      padding: EdgeInsets.symmetric(vertical: 13.h),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(10.r),
                        side: BorderSide(color: colors.errorBorder),
                      ),
                    ),
                    onPressed: () {},
                    child: Text(
                      'profile.logout'.tr(),
                      style: AppStyles.semiBold15Onk(
                        context,
                      ).copyWith(color: colors.error),
                    ),
                  ),
                ],
              ),
            ),
          )
        : Scaffold(
            body: SafeArea(
              child: Padding(
                padding: EdgeInsets.symmetric(
                  horizontal: 16.w,
                  vertical: 42.5.h,
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    Expanded(
                      child: Center(
                        child: Column(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            CircleAvatar(
                              backgroundColor: colors.surfaceColor,
                              radius: 64.r,
                              child: Icon(
                                Icons.login,
                                size: 64.sp,
                                color: colors.colorInk,
                              ),
                            ),
                            SizedBox(height: 16.h),
                            Text(
                              "profile.sign_in_subtitle".tr(),
                              style: AppStyles.bold22Text(context),
                            ),
                            SizedBox(height: 24.h),
                            CustomButton(
                              text: "profile.sign_in".tr(),
                              onPressed: () {
                                Navigator.pushNamed(context, '/login');
                              },
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          );
  }

  Widget _buildProfileHeader(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    return Container(
      padding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 46.5.h),
      decoration: BoxDecoration(
        color: colors.surfaceColor,
        borderRadius: BorderRadius.circular(12.r),
        border: Border.all(color: colors.borderColor),
      ),
      child: Row(
        children: [
          CircleAvatar(
            backgroundColor: colors.primaryColor,
            radius: 30.r,
            child: Text(
              "YA",
              style: AppStyles.bold20Text(
                context,
              ).copyWith(color: Color(0xFFFFFFFF)),
            ),
          ),
          SizedBox(width: 14.w),
          Column(
            spacing: 2.h,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                "Youssef Ashraf",
                style: AppStyles.bold16Text(context).copyWith(fontSize: 17.sp),
              ),
              Text(
                "youssef@email.com",
                style: AppStyles.regular13OffWhite(
                  context,
                ).copyWith(color: colors.secondaryTextColor),
              ),
            ],
          ),
          Spacer(),
          TextButton(
            onPressed: () {},
            child: Text(
              "profile.edit".tr(),
              style: AppStyles.semiBold13Primary(context),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildTile(BuildContext context, String title, VoidCallback onTap) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    return ListTile(
      title: Text(title, style: AppStyles.medium14Text(context)),
      trailing: Icon(
        Icons.arrow_forward_ios,
        size: 14,
        color: colors.secondaryTextColor,
      ),
      onTap: onTap,
    );
  }

  Widget _buildTileLang(BuildContext context, String title, String trailing) {
    return ListTile(
      title: Text(title, style: AppStyles.medium14Text(context)),
      trailing: Text(trailing, style: AppStyles.medium13Secondary(context)),
    );
  }

  Widget _buildSwitchTile(BuildContext context, String title, bool value) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    return ListTile(
      title: Text(title, style: AppStyles.medium14Text(context)),
      trailing: Transform.scale(
        scale: 0.8,
        child: Switch(
          value: value,
          onChanged: (v) {},
          activeTrackColor: colors.primaryColor,
          activeThumbColor: Colors.white,
          inactiveTrackColor: colors.colorOnk,
          inactiveThumbColor: colors.colorInk,
          materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
        ),
      ),
    );
  }
}
