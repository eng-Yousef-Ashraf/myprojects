import 'package:easy_localization/easy_localization.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:star_tech/core/widgets/custom_button.dart';
import 'package:star_tech/core/widgets/item_card.dart';
import '../../../../core/theme/app_theme_colors.dart';
import '../../../../core/utils/styles/app_styles.dart';

class Wishlist extends StatelessWidget {
  const Wishlist({super.key});

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    final wishlistItems = [""];

    return wishlistItems.isEmpty
        ? Scaffold(
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            CircleAvatar(
              backgroundColor: colors.surfaceColor,
              radius: 64.r,
              child: Icon(
                Icons.favorite_border,
                size: 64.sp,
                color: colors.colorInk,
              ),
            ),
            SizedBox(height: 16.h),
            Text(
              "wishlist.empty".tr(),
              style: AppStyles.bold22Text(context),
            ),
            SizedBox(height: 24.h),
            CustomButton(
              text: "wishlist.start_shopping".tr(),
              onPressed: () {
                Navigator.pushNamed(context, '/deals');
              },
            ),
          ],
        ),
      ),
    )
        : Scaffold(
      body: SafeArea(
        child: Padding(
          padding: EdgeInsets.symmetric(horizontal: 16.w, vertical: (42.5).h),
          child: Column(
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text("wishlist.title".tr(),style: AppStyles.bold26Text(context),),
                  Text("wishlist.item_count".tr(namedArgs:{"count":"3"} ),style: AppStyles.medium13Secondary(context),)
                ],
              ),
              SizedBox(height: (42.5).h),
              Expanded(child: ListView.separated(
                  itemBuilder: (context, index) {
                    return ItemCard(
                        title: "Samsung Galaxy A55 5G",
                        price: "EGP 19,499",
                        image: "assets/images/Phone.png",
                        condition: "New",
                        child: IconButton(
                          icon:  Icon(Icons.favorite, color: colors.error,size: 19.sp),
                          onPressed: () {},
                        ));
                  },
                  separatorBuilder: (context, index) => SizedBox(height: 14.h),
                  itemCount: 3))
            ],
          ),
        ),
      ),
    );
  }
}
