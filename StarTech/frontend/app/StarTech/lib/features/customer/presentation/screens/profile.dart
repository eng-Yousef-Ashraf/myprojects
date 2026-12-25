import 'package:easy_localization/easy_localization.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import '../../../../core/theme/app_theme_colors.dart';
import '../../../../core/utils/styles/app_styles.dart';

class Profile extends StatelessWidget {
  const Profile({super.key});

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    
    return Scaffold(
      appBar: AppBar(
        title: Text("profile.title".tr(), style: AppStyles.bold20Text(context)),
        centerTitle: true,
      ),
      body: ListView(
        padding: EdgeInsets.all(16.r),
        children: [
          _buildProfileHeader(context),
          SizedBox(height: 24.h),
          _buildSectionTitle(context, "profile.account".tr()),
          _buildTile(context, Icons.person_outline, "profile.personal_info".tr()),
          _buildTile(context, Icons.location_city_rounded, "profile.shipping_address".tr()),
          _buildTile(context, Icons.payment_outlined, "profile.payment_methods".tr()),
          _buildTile(context, Icons.shopping_bag_outlined, "profile.orders".tr()),
          SizedBox(height: 24.h),
          _buildSectionTitle(context, "profile.settings".tr()),
          ListTile(
            leading: Icon(Icons.language, color: colors.colorInk),
            title: Text("profile.language".tr(), style: AppStyles.medium14Text(context)),
            trailing: Text(context.locale.languageCode.toUpperCase(),),
            onTap: () {
              if (context.locale == const Locale('en')) {
                context.setLocale(const Locale('ar'));
              } else {
                context.setLocale(const Locale('en'));
              }
            },
          ),
          _buildSwitchTile(context, Icons.dark_mode_outlined, "profile.dark_mode".tr(), false),
          const Divider(),
          ListTile(
            leading: const Icon(Icons.logout, color: Colors.red),
            title: Text("profile.logout".tr(), style: AppStyles.medium14Text(context).copyWith(color: Colors.red)),
            onTap: () {},
          ),
        ],
      ),
    );
  }

  Widget _buildProfileHeader(BuildContext context) {
    return Row(
      children: [
        CircleAvatar(
          radius: 35.r,
          backgroundImage: const AssetImage('assets/images/Mark.png'), // Placeholder
        ),
        SizedBox(width: 16.w),
        Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text("John Doe", style: AppStyles.bold18Text(context)),
            Text("john.doe@example.com", ),
          ],
        ),
      ],
    );
  }

  Widget _buildSectionTitle(BuildContext context, String title) {
    return Padding(
      padding: EdgeInsets.symmetric(vertical: 8.h),
      child: Text(title, style: AppStyles.bold16Text(context)),
    );
  }

  Widget _buildTile(BuildContext context, IconData icon, String title) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    return ListTile(
      leading: Icon(icon, color: colors.colorInk),
      title: Text(title, style: AppStyles.medium14Text(context)),
      trailing: const Icon(Icons.arrow_forward_ios, size: 16),
      onTap: () {},
    );
  }

  Widget _buildSwitchTile(BuildContext context, IconData icon, String title, bool value) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    return ListTile(
      leading: Icon(icon, color: colors.colorInk),
      title: Text(title, style: AppStyles.medium14Text(context)),
      trailing: Switch(value: value, onChanged: (v) {}),
    );
  }
}
