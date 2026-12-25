import 'package:easy_localization/easy_localization.dart';
import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:star_tech/core/widgets/device_card.dart';

import '../../../../core/theme/app_theme_colors.dart';
import '../../../../core/theme/theme_cubit.dart';
import '../../../../core/utils/colors/app_colors.dart';
import '../../../../core/utils/styles/app_styles.dart';

class Home extends StatefulWidget {
  const Home({super.key});

  @override
  State<Home> createState() => _HomeState();
}

class _HomeState extends State<Home> {
  final List<String> categoriesKeys = [
    "home.categories.phones",
    "home.categories.laptops",
    "home.categories.tablets",
    "home.categories.audio",
    "home.categories.wearables",
    "home.categories.accessories",
  ];
  int selectedIndex = 0;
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
              spacing: 16.h,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Row(
                      spacing: 8.w,
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Image.asset(
                          Theme.of(context).brightness == Brightness.light
                              ? 'assets/images/Mark.png'
                              : 'assets/images/darkMark.png',
                        ),
                        Text(
                          "app_name".tr(),
                          style: AppStyles.bold20Text(context),
                        ),
                      ],
                    ),
                    Row(
                      spacing: 10.w,
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        InkWell(
                          onTap: () {
                            Navigator.of(context).pushNamed('/cart');
                          },
                          child: Container(
                            padding: EdgeInsets.symmetric(
                              horizontal: 14.w,
                              vertical: 9.h,
                            ),
                            decoration: BoxDecoration(
                              borderRadius: BorderRadius.circular(100.r),
                              color: colors.surfaceColor,
                              border: Border.all(
                                color: colors.borderColor,
                                width: 1.w,
                              ),
                            ),
                            child: Row(
                              spacing: 6.w,
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                Text(
                                  "home.cart".tr(),
                                  style: AppStyles.semiBold13Text(context),
                                ),
                                Text(
                                  "2",
                                  style: AppStyles.bold13Primary(context),
                                ),
                              ],
                            ),
                          ),
                        ),
                        InkWell(
                          onTap: () {
                            //toggle theme
                            context.read<ThemeCubit>().toggleTheme();
                          },
                          child: Container(
                            padding: EdgeInsets.symmetric(
                              horizontal: 8.w,
                              vertical: 8.h,
                            ),
                            decoration: BoxDecoration(
                              borderRadius: BorderRadius.circular(20.r),
                              color: colors.surfaceColor,
                              border: Border.all(
                                color: colors.borderColor,
                                width: 1.w,
                              ),
                            ),
                            child: Icon(
                              Theme.of(context).brightness == Brightness.dark
                                  ? Icons.light_mode_outlined
                                  : Icons.dark_mode_outlined,
                              color:
                                  Theme.of(context).brightness ==
                                      Brightness.dark
                                  ? AppColors.lightModeColor
                                  : colors.colorInk,
                            ),
                          ),
                        ),
                        InkWell(
                          onTap: () {
                            if (context.locale == const Locale('en')) {
                              context.setLocale(const Locale('ar'));
                            } else {
                              context.setLocale(const Locale('en'));
                            }
                          },
                          child: Container(
                            padding: context.locale == const Locale('en')
                                ? EdgeInsets.symmetric(
                                    horizontal: 14.w,
                                    vertical: 6.h,
                                  )
                                : EdgeInsets.symmetric(
                                    horizontal: 8.w,
                                    vertical: 6.h,
                                  ),
                            decoration: BoxDecoration(
                              color: colors.surfaceColor,
                              borderRadius: BorderRadius.circular(20.r),
                              border: Border.all(
                                color: colors.borderColor,
                                width: 1.w,
                              ),
                            ),
                            child: context.locale == const Locale('ar')
                                ? Text(
                                    'en',
                                    style: AppStyles.semiBold18Ink(context),
                                  )
                                : Text(
                                    'ع',
                                    style: AppStyles.semiBold18Ink(context),
                                  ),
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
                Container(
                  padding: EdgeInsets.all(18.r),
                  decoration: BoxDecoration(
                    color: colors.aiColor,
                    borderRadius: BorderRadius.circular(14.r),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    spacing: 10.h,
                    children: [
                      Text(
                        "home.ai_card_title".tr(),
                        style: AppStyles.bold18White(context),
                      ),
                      FractionallySizedBox(
                        widthFactor: 0.8,
                        alignment: Alignment.centerLeft,
                        child: Text(
                          "home.ai_card_subtitle".tr(),
                          style: AppStyles.regular13OffWhite(context),
                        ),
                      ),
                      SizedBox(
                        width: 96.w,
                        child: ElevatedButton(
                          style: ElevatedButton.styleFrom(
                            padding: EdgeInsets.zero,
                            backgroundColor: AppColors.lightSurfaceColor,
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(100.r),
                              side: BorderSide(color: Colors.transparent),
                            ),
                          ),
                          onPressed: () {
                            Navigator.of(context).pushNamed('/ai');
                          },
                          child: Text(
                            "home.ai_card_button".tr(),
                            style: AppStyles.semiBold13Navy(context),
                            maxLines: 1,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
                Container(
                  padding: EdgeInsets.all(18.r),
                  decoration: BoxDecoration(
                    color: AppColors.voltColor,
                    borderRadius: BorderRadius.circular(14.r),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    spacing: 10.h,
                    children: [
                      Text(
                        "home.weekly_deals".tr(),
                        style: AppStyles.bold11VoltInk(context),
                      ),
                      Text(
                        "home.weekly_deals_subtitle".tr(),
                        style: AppStyles.bold22VoltInk(context),
                      ),
                      Text(
                        "${"home.ends_in".tr()} 02:14:36",
                        style: AppStyles.medium13VoltInk(context),
                      ),
                      SizedBox(
                        width: 140.w,
                        child: ElevatedButton(
                          style: ElevatedButton.styleFrom(
                            backgroundColor: colors.colorInk,
                            padding: EdgeInsets.zero,
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(8.r),
                              side: BorderSide(color: Colors.transparent),
                            ),
                          ),
                          onPressed: () {
                            //navigate to deals screen
                            Navigator.of(context).pushNamed('/deals');
                          },
                          child: Padding(
                            padding: EdgeInsets.symmetric(
                              horizontal: 16.w,
                              vertical: 10.h,
                            ),
                            child: Row(
                              mainAxisAlignment: MainAxisAlignment.center,
                              mainAxisSize: MainAxisSize.min,
                              spacing: 6.w,
                              children: [
                                Text(
                                  "home.shop_deals".tr(),
                                  style: AppStyles.semiBold14Onk(context),
                                  maxLines: 1,
                                ),
                                Icon(
                                  Icons.arrow_forward_outlined,
                                  size: 14.sp,
                                  color: colors.colorOnk,
                                ),
                              ],
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
                SizedBox(
                  height: 37.h,
                  child: ListView.separated(
                    scrollDirection: Axis.horizontal,
                    itemBuilder: (context, index) {
                      return InkWell(
                        onTap: () {
                          //select category
                          setState(() {
                            selectedIndex = index;
                          });
                        },
                        child: Container(
                          padding: EdgeInsets.symmetric(
                            horizontal: 16.w,
                            vertical: 9.h,
                          ),
                          decoration: BoxDecoration(
                            borderRadius: BorderRadius.circular(100.r),
                            color: selectedIndex == index
                                ? colors.primaryColor
                                : colors.surfaceColor,
                            border: Border.all(
                              color: colors.borderColor,
                              width: 1.w,
                            ),
                          ),
                          child: Text(
                            categoriesKeys[index].tr(),
                            style: selectedIndex == index
                                ? AppStyles.semiBold13Surface(context)
                                : AppStyles.semiBold13Text(context),
                          ),
                        ),
                      );
                    },
                    separatorBuilder: (context, index) => SizedBox(width: 8.w),
                    itemCount: categoriesKeys.length,
                  ),
                ),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      "home.featured_devices".tr(),
                      style: AppStyles.bold18Text(context),
                    ),
                    InkWell(
                      onTap: () {
                        //navigate to featured devices
                      },
                      child: Text(
                        "home.see_all".tr(),
                        style: AppStyles.semiBold13Primary(context),
                      ),
                    ),
                  ],
                ),
                SizedBox(
                  height: 480.h,
                  child: GridView.builder(
                    physics: const NeverScrollableScrollPhysics(),
                    padding: EdgeInsets.zero,
                    itemCount: 4,
                    gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                      crossAxisCount: 2,
                      crossAxisSpacing: 12.w,
                      mainAxisSpacing: 12.h,
                      mainAxisExtent: 233.h,
                    ),
                    itemBuilder: (context, index) {
                      final devices = [
                        {
                          'title': 'Samsung Galaxy A55 5G',
                          'price': '19,499',
                          'image': 'assets/images/Phone.png',
                          'condition': 'common.new'.tr(),
                        },
                        {
                          'title': 'iPhone 15',
                          'price': '32,999',
                          'image': 'assets/images/Phone.png',
                          'condition': 'common.used'.tr(),
                        },
                        {
                          'title': 'MacBook Air M2',
                          'price': '39,999',
                          'image': 'assets/images/Phone.png',
                          'condition': 'common.new'.tr(),
                        },
                        {
                          'title': 'Samsung Galaxy Tab S9',
                          'price': '24,499',
                          'image': 'assets/images/Phone.png',
                          'condition': 'common.refurb'.tr(),
                        },
                      ];

                      final device = devices[index];

                      return DeviceCard(
                        title: device['title']!,
                        price: device['price']!,
                        image: device['image']!,
                        condition: device['condition']!,
                        onAddToCartTap: () {
                          //todo:add items to cart
                        },
                        onFavouriteTap: () {
                          //todo:add items to favourite
                        },
                        onDeviceTap: () {
                          //navigate to device details screen
                          Navigator.of(context).pushNamed('/deviceDetails');
                        },
                      );
                    },
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
