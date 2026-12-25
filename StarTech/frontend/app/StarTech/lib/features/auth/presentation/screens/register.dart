import 'package:easy_localization/easy_localization.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:star_tech/core/utils/styles/app_styles.dart';

import '../../../../core/theme/app_theme_colors.dart';
import '../../../../core/widgets/custom_elevated_button.dart';
import '../../../../core/widgets/custom_text_form_field.dart';

class Register extends StatelessWidget {
  const Register({super.key});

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
                  "auth.register_title".tr(),
                  style: AppStyles.bold28Text(context),
                ),
                SizedBox(height: 14.h),
                Text(
                  "auth.register_subtitle".tr(),
                  style: AppStyles.regular14Secondary(context),
                ),
                SizedBox(height: 16.h),
                Text(
                  "auth.full_name".tr(),
                  style: AppStyles.medium12Secondary(context),
                ),
                SizedBox(height: 6.h),
                CustomTextFormField(
                  controller: TextEditingController(),
                  hintText: "auth.full_name_hint".tr(),
                  keyboardType: TextInputType.name,
                  textInputAction: TextInputAction.next,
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
                  textInputAction: TextInputAction.next,
                ),
                SizedBox(height: 16.h),
                Text(
                  "auth.phone_number".tr(),
                  style: AppStyles.medium12Secondary(context),
                ),
                SizedBox(height: 6.h),
                CustomTextFormField(
                  controller: TextEditingController(),
                  hintText: "auth.phone_number_hint".tr(),
                  keyboardType: TextInputType.phone,
                  textInputAction: TextInputAction.next,
                ),
                SizedBox(height: 16.h),
                Text(
                  "auth.password".tr(),
                  style: AppStyles.medium12Secondary(context),
                ),
                SizedBox(height: 6.h),
                CustomTextFormField(
                  controller: TextEditingController(),
                  hintText: "auth.password_hint".tr(),
                  obscureText: true,
                ),
                SizedBox(height: 16.h),
                CustomElevatedButton(
                  text: "auth.register_title".tr(),
                  onPressed: () {
                    //todo: add register
                  },
                  backgroundColor: colors.colorInk,
                  foregroundColor: colors.colorOnk,
                  textStyle: AppStyles.semiBold15Onk(context),
                ),
                SizedBox(height: 16.h),
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text(
                      "auth.already_have_account".tr(),
                      style: AppStyles.medium13Secondary(context),
                    ),
                    InkWell(
                      onTap: () {
                        //navigate to login screen
                        Navigator.of(context).pushNamed('/login');
                      },
                      child: Text(
                        "auth.sign_in".tr(),
                        style: AppStyles.medium13Secondary(context).copyWith(
                          decoration: TextDecoration.underline,
                          decorationColor: colors.secondaryTextColor,
                        ),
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
