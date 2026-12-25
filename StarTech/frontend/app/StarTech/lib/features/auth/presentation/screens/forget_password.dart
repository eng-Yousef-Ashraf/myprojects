import 'package:easy_localization/easy_localization.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';

import '../../../../core/theme/app_theme_colors.dart';
import '../../../../core/utils/styles/app_styles.dart';
import '../../../../core/widgets/custom_elevated_button.dart';
import '../../../../core/widgets/custom_text_form_field.dart';

class ForgetPassword extends StatelessWidget {
  const ForgetPassword({super.key});

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 12.h),
          child: SingleChildScrollView(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Row(
                  spacing: 8.w,
                  children: [
                    Image.asset(
                      Theme.of(context).brightness == Brightness.light
                          ? 'assets/images/Mark.png'
                          : 'assets/images/darkMark.png',
                    ),
                    Text("app_name".tr(), style: AppStyles.bold20Text(context)),
                  ],
                ),
                SizedBox(height: 14.h),
                Text(
                  "auth.forgot_password_title".tr(),
                  style: AppStyles.bold28Text(context),
                ),
                SizedBox(height: 14.h),
                Text(
                  "auth.forgot_password_subtitle".tr(),
                  style: AppStyles.regular14Secondary(context),
                ),
                SizedBox(height: 16.h),
                Text(
                  "auth.email".tr(),
                  style: AppStyles.medium12Secondary(context),
                ),
                SizedBox(height: 6.h),
                CustomTextFormField(
                  controller: TextEditingController(),
                  hintText: "auth.email_hint".tr(),
                  keyboardType: TextInputType.emailAddress,
                ),
                SizedBox(height: 16.h),
                CustomElevatedButton(
                  text: "auth.send_reset_link".tr(),
                  onPressed: () {
                    //todo: add send reset link
                  },
                  backgroundColor: colors.colorInk,
                  foregroundColor: colors.colorOnk,
                  textStyle: AppStyles.semiBold15Onk(context),
                ),
                SizedBox(height: 16.h),
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    InkWell(
                      onTap: () {
                        //navigate to login screen
                        Navigator.of(context).pushNamed('/login');
                      },
                      child: Text(
                        "auth.back_to_sign_in".tr(),
                        style: AppStyles.medium13Secondary(context),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
