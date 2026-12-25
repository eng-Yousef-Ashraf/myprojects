import 'package:easy_localization/easy_localization.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import '../../../../core/theme/app_theme_colors.dart';
import '../../../../core/utils/styles/app_styles.dart';

class Cart extends StatelessWidget {
  const Cart({super.key});

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    
    return Scaffold(
      appBar: AppBar(
        title: Text("cart.title".tr(), style: AppStyles.bold20Text(context)),
        centerTitle: true,
      ),
      body: Column(
        children: [
          Expanded(
            child: Center(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Icon(Icons.shopping_cart_outlined, size: 64.sp, color: colors.colorInk.withOpacity(0.5)),
                  SizedBox(height: 16.h),
                  Text("cart.empty".tr(), ),
                ],
              ),
            ),
          ),
          Container(
            padding: EdgeInsets.all(16.r),
            decoration: BoxDecoration(
              color: colors.surfaceColor,
              borderRadius: BorderRadius.vertical(top: Radius.circular(20.r)),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withOpacity(0.05),
                  blurRadius: 10,
                  offset: const Offset(0, -5),
                ),
              ],
            ),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text("cart.subtotal".tr(), style: AppStyles.medium14Secondary(context)),
                    Text("0.00 ${"common.egp".tr()}", style: AppStyles.semiBold14Text(context)),
                  ],
                ),
                SizedBox(height: 8.h),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text("cart.shipping".tr(), style: AppStyles.medium14Secondary(context)),
                    Text("0.00 ${"common.egp".tr()}", style: AppStyles.semiBold14Text(context)),
                  ],
                ),
                const Divider(),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text("cart.total".tr(), style: AppStyles.bold16Text(context)),
                    Text("0.00 ${"common.egp".tr()}",),
                  ],
                ),
                SizedBox(height: 16.h),
                SizedBox(
                  width: double.infinity,
                  height: 50.h,
                  child: ElevatedButton(
                    style: ElevatedButton.styleFrom(
                      backgroundColor: colors.colorInk,
                      foregroundColor: colors.colorOnk,
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10.r)),
                    ),
                    onPressed: () {},
                    child: Text("cart.checkout".tr(), style: AppStyles.semiBold15Onk(context)),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
