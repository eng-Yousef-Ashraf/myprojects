import 'package:easy_localization/easy_localization.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';

import '../../../../core/theme/app_theme_colors.dart';
import '../../../../core/utils/styles/app_styles.dart';
import '../../../../core/widgets/custom_elevated_button.dart';
import '../../../../core/widgets/custom_text_form_field.dart';

class Login extends StatelessWidget {
  const Login({super.key});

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
                  "auth.login_title".tr(),
                  style: AppStyles.bold28Text(context),
                ),
                SizedBox(height: 14.h),
                Text(
                  "auth.login_subtitle".tr(),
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
                  suffixIcon: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      InkWell(
                        onTap: () {
                          //navigate to forgot password screen
                          Navigator.of(context).pushNamed('/forgotPassword');
                        },
                        child: Text(
                          "auth.forgot_password_link".tr(),
                          style: AppStyles.semiBold13Primary(context),
                        ),
                      ),
                    ],
                  ),
                ),
                SizedBox(height: 16.h),
                CustomElevatedButton(
                  text: "auth.sign_in".tr(),
                  onPressed: () {
                    //todo: add login
                  },
                  backgroundColor: colors.colorInk,
                  foregroundColor: colors.colorOnk,
                  textStyle: AppStyles.semiBold15Onk(context),
                ),
                SizedBox(height: 16.h),
                CustomElevatedButton(
                  text: "auth.continue_with_google".tr(),
                  onPressed: () {
                    //todo: add google sign in
                  },
                  backgroundColor:
                      Theme.of(context).brightness == Brightness.light
                      ? colors.colorOnk
                      : colors.surfaceColor,
                  foregroundColor: colors.colorInk,
                  textStyle: AppStyles.semiBold15Ink(context),
                ),
                SizedBox(height: 16.h),
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text(
                      "auth.new_to_startech".tr(),
                      style: AppStyles.medium13Secondary(context),
                    ),
                    InkWell(
                      onTap: () {
                        //navigate to register screen
                        Navigator.of(context).pushNamed('/register');
                      },
                      child: Text(
                        "auth.create_account_link".tr(),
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
