import 'package:easy_localization/easy_localization.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:star_tech/features/customer/presentation/screens/profile.dart';
import 'package:star_tech/features/customer/presentation/screens/search.dart';
import 'package:star_tech/features/customer/presentation/screens/wishlist.dart';

import '../../../../core/utils/colors/app_colors.dart';
import '../../../../core/utils/images/app_images.dart';
import '../../../../core/utils/styles/app_styles.dart';
import 'ai.dart';
import 'home.dart';

class MainLayout extends StatefulWidget {
  const MainLayout({super.key});

  @override
  State<MainLayout> createState() => _MainLayoutState();
}

class _MainLayoutState extends State<MainLayout> {
  int selectedIndex = 0;
  final List<Widget> screens = [
    const Home(),
    const Search(),
    const AI(),
    const Wishlist(),
    const Profile()
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: screens[selectedIndex],
      bottomNavigationBar: BottomNavigationBar(
        currentIndex: selectedIndex,
        onTap: (index) {
          if (index == 2) {
            Navigator.pushNamed(context, '/ai');
          } else {
            setState(() {
              selectedIndex = index;
            });
          }
        },
        type: BottomNavigationBarType.fixed,
        selectedLabelStyle: AppStyles.semiBold11Primary(context),
        unselectedLabelStyle: AppStyles.semiBold11Secondary(context),
        items: [
          BottomNavigationBarItem(
            icon: ImageIcon(
              AssetImage(
                Theme.of(context).brightness == Brightness.light
                    ? AppImages.lightHomeIcon
                    : AppImages.darkHomeIcon,
              ),
            ),
            label: "nav.home".tr(),
          ),
          BottomNavigationBarItem(
            icon: ImageIcon(
              AssetImage(
                Theme.of(context).brightness == Brightness.light
                    ? AppImages.lightSearchIcon
                    : AppImages.darkSearchIcon,
              ),
            ),
            label: "nav.search".tr(),
          ),
          BottomNavigationBarItem(
            icon: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                CircleAvatar(
                  radius: 24.r,
                  backgroundColor:
                      Theme.of(context).brightness == Brightness.light
                          ? AppColors.lightAiColor
                          : AppColors.darkAiColor,
                  child: Image.asset(AppImages.assistantIcon),
                ),
                SizedBox(height: 2.h),
                Text("nav.assistant".tr(),
                    style: AppStyles.semiBold11AI(context)),
              ],
            ),
            label: "",
          ),
          BottomNavigationBarItem(
            icon: ImageIcon(
              AssetImage(
                Theme.of(context).brightness == Brightness.light
                    ? AppImages.wishlistIcon
                    : AppImages.darkWishlistIcon,
              ),
            ),
            label: "nav.wishlist".tr(),
          ),
          BottomNavigationBarItem(
            icon: ImageIcon(
              AssetImage(
                Theme.of(context).brightness == Brightness.light
                    ? AppImages.profileIcon
                    : AppImages.darkProfileIcon,
              ),
            ),
            label: "nav.profile".tr(),
          ),
        ],
      ),
    );
  }
}
