import 'package:easy_localization/easy_localization.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:star_tech/core/widgets/arrow_back.dart';
import 'package:star_tech/core/widgets/quantity_stepper.dart';
import '../../../../core/theme/app_theme_colors.dart';
import '../../../../core/utils/styles/app_styles.dart';
import '../../../../core/widgets/item_card.dart';

class Cart extends StatelessWidget {
  const Cart({super.key});

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    final cartItems = [""];
    return cartItems.isEmpty
        ? Scaffold(
            body: SafeArea(
              child: Stack(
                children: [
                  Center(
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        CircleAvatar(
                          backgroundColor: colors.surfaceColor,
                          radius: 64.r,
                          child: Icon(
                            Icons.shopping_cart_outlined,
                            size: 64.sp,
                            color: colors.colorInk,
                          ),
                        ),
                        SizedBox(height: 16.h),
                        Text(
                          "cart.empty".tr(),
                          style: AppStyles.bold22Text(context),
                        ),
                      ],
                    ),
                  ),
                  Positioned(
                    top: 0,
                    left: 0,
                    right: 0,
                    child: Padding(
                      padding: EdgeInsets.all(16.r),
                      child: Stack(
                        alignment: Alignment.center,
                        children: [
                          Align(
                            alignment:context.locale.languageCode=='en'? Alignment.centerLeft:Alignment.centerRight,
                            child: const ArrowBack(),
                          ),
                          Text(
                            "cart.title".tr(),
                            style: AppStyles.bold22Text(context),
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
            ),
          )
        : Scaffold(
            bottomNavigationBar: Container(
              color: colors.colorOnk,
              child: SafeArea(
                child: Padding(
                  padding: EdgeInsets.symmetric(horizontal: 16.w,vertical: 8.h),
                  child: FilledButton(
                    onPressed: () {
                      // TODO: go to checkout
                    },
                    style: FilledButton.styleFrom(
                      backgroundColor: colors.textColor,
                      foregroundColor: colors.colorOnk,
                      minimumSize: Size(double.infinity, 52.h),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(12.r),
                      ),
                    ),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Text(
                          "cart.checkout".tr(),
                          style: AppStyles.semiBold15Onk(context),
                        ),
                        Text("  ·  EGP 36,799",style: AppStyles.semiBold15Onk(context),)
                      ],
                    ),
                  ),
                ),
              ),
            ),
            body: SafeArea(
              child: SingleChildScrollView(
                child: Column(
                  children: [
                    Padding(
                      padding: EdgeInsets.all(16.r),
                      child: Stack(
                        alignment: Alignment.center,
                        children: [
                          Align(
                            alignment:context.locale.languageCode=='en'? Alignment.centerLeft:Alignment.centerRight,
                            child: ArrowBack(),
                          ),
                          Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Text(
                                "cart.title".tr(),
                                style: AppStyles.bold22Text(context),
                              ),
                              Text("(3)", style: AppStyles.bold22Text(context)),
                            ],
                          ),
                        ],
                      ),
                    ),
                    SizedBox(height: (42.5).h),
                    ListView.separated(
                      physics: NeverScrollableScrollPhysics(),
                      shrinkWrap: true,
                      itemBuilder: (context, index) {
                        return Padding(
                          padding: EdgeInsets.symmetric(horizontal: 16.w),
                          child: ItemCard(
                            title: "Samsung Galaxy A55 5G",
                            price: "EGP 19,499",
                            image: "assets/images/Phone.png",
                            condition: "New",
                            child: QuantityStepper(onDelete: () {  }, quantity: 1, onIncrement: () {  }, onDecrement: () {  },),
                          ),
                        );
                      },
                      separatorBuilder: (context, index) =>
                          SizedBox(height: 14.h),
                      itemCount: 3,
                    ),
                    SizedBox(height: 14.h),
                    Padding(
                      padding: EdgeInsets.symmetric(horizontal: 16.w),
                      child: Container(
                        padding: EdgeInsets.all(14.r),
                        decoration: BoxDecoration(
                          color: colors.surfaceColor,
                          border: Border.all(color: colors.borderColor),
                          borderRadius: BorderRadius.circular(10.r),
                        ),
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Text(
                              "cart.promo_code".tr(),
                              style: AppStyles.regular14Secondary(context),
                            ),
                            Text(
                              "cart.apply".tr(),
                              style: AppStyles.semiBold13Primary(context),
                            ),
                          ],
                        ),
                      ),
                    ),
                    SizedBox(height: 14.h),
                    Padding(
                      padding: EdgeInsets.symmetric(horizontal: 16.w),
                      child: Container(
                        padding: EdgeInsets.all(14.r),
                        decoration: BoxDecoration(
                          color: colors.surfaceColor,
                          border: Border.all(color: colors.borderColor),
                          borderRadius: BorderRadius.circular(10.r),
                        ),
                        child: Column(
                          spacing: 12.h,
                          children: [
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Text(
                                  "cart.subtotal".tr(),
                                  style: AppStyles.regular14Secondary(context),
                                ),
                                Text(
                                  "EGP 37,299",
                                  style: AppStyles.medium14Text(context),
                                ),
                              ],
                            ),
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Text(
                                  "cart.shipping".tr(),
                                  style: AppStyles.regular14Secondary(context),
                                ),
                                Text(
                                  "cart.free".tr(),
                                  style: AppStyles.medium14Text(
                                    context,
                                  ).copyWith(color: colors.success),
                                ),
                              ],
                            ),
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Text(
                                  "cart.discount".tr(),
                                  style: AppStyles.regular14Secondary(context),
                                ),
                                Text(
                                  "− EGP 500",
                                  style: AppStyles.medium14Text(
                                    context,
                                  ).copyWith(color: colors.success),
                                ),
                              ],
                            ),
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Text(
                                  "cart.total".tr(),
                                  style: AppStyles.bold16Text(context),
                                ),
                                Text(
                                  "EGP 36,799",
                                  style: AppStyles.bold18Text(context),
                                ),
                              ],
                            ),
                          ],
                        ),
                      ),
                    ),
                    SizedBox(height: 14.h)
                  ],
                ),
              ),
            ),
          );
  }
}
