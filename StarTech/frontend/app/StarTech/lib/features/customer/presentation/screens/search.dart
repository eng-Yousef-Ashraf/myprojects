import 'package:easy_localization/easy_localization.dart';
import 'package:flutter/cupertino.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:star_tech/core/widgets/cat_box.dart';
import 'package:star_tech/core/widgets/condition_box.dart';
import '../../../../core/theme/app_theme_colors.dart';
import '../../../../core/utils/colors/app_colors.dart';
import '../../../../core/utils/images/app_images.dart';
import '../../../../core/utils/styles/app_styles.dart';
import '../../../../core/widgets/recent_searches.dart';

class Search extends StatefulWidget {
  const Search({super.key});

  @override
  State<Search> createState() => _SearchState();
}

class _SearchState extends State<Search> {
  bool search = false;
  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;
    return Scaffold(
      body: Padding(
        padding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 8.h),
        child: SafeArea(
          child: SingleChildScrollView(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                TextField(
                  onChanged: (String? text){
                    setState(() {
                      search = text!.isNotEmpty;
                    });
                  },
                  style: AppStyles.medium15Text(context),
                  keyboardType: TextInputType.text,
                  cursorColor: colors.textColor,
                  textInputAction: TextInputAction.search,
                  decoration: InputDecoration(
                    contentPadding: EdgeInsets.symmetric(horizontal: 14.w, vertical: 12.h),
                    filled: true,
                    fillColor: colors.surfaceColor,
                    focusedBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(10.r),
                      borderSide: BorderSide(color: colors.primaryColor),
                    ),
                    enabledBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(10.r),
                      borderSide: BorderSide(color: colors.borderColor, width: 2.w),
                    ),
                    iconColor: colors.secondaryTextColor,
                    hintText: "search.hint".tr(),
                    hintStyle: AppStyles.medium15Text(context),
                    prefixIcon: const Icon(CupertinoIcons.search),
                    suffixIcon: Visibility(
                      visible: search,
                      child: IconButton(
                        icon: const Icon(Icons.clear),
                        onPressed: () {
                          //todo:clear search
                        },
                      ),
                    ),
                    border: OutlineInputBorder(borderRadius: BorderRadius.circular(10.r)),
                  ),
                ),
                Visibility(
                    visible: search,
                    child: SizedBox(height: 14.h)),
                    Visibility(
                        visible: search,
                        child: Text("search.recent".tr(), style: AppStyles.bold15Text(context))),
                 Visibility( visible: search,
                     child: SizedBox(height: 4.h)),
                // Dummy recent searches
                Visibility(
                  visible: search,
                  child: SizedBox(
                    height: (38*3).h,
                    child: ListView.separated(itemBuilder: (context, index) {
                      return RecentSearches(recentText: "Recent Search $index");
                    }, separatorBuilder: (context, index) => SizedBox(height: 4.h), itemCount: 3),
                  ),
                ),
                Visibility(
                    visible: search,
                    child: SizedBox(height: 14.h)),
                Visibility(
                    visible: search,
                    child: Text("search.trending".tr(), style: AppStyles.bold15Text(context))),
                Visibility(
                    visible: search,
                    child: SizedBox(height: 10.h)),
                Visibility(
                  visible: search,
                  child: SizedBox(
                    height: 27.h,
                    child: ListView.separated(
                        scrollDirection: Axis.horizontal,
                        itemBuilder: (context, index) {
                          return Container(
                            padding: EdgeInsets.symmetric(horizontal: 10.w, vertical: 4.h),
                            decoration: BoxDecoration(
                              color: colors.surfaceColor,
                              borderRadius: BorderRadius.circular(100.r),
                              border: Border.all(color: colors.borderColor),
                            ),
                            child: Text(
                              "Trending $index",
                              style: AppStyles.semiBold13Text(context),
                          )
                          );
                    }, separatorBuilder: (context, index) => SizedBox(width: 8.w), itemCount: 4),
                  ),
                ),
                Visibility(
                    visible: search,
                    child: SizedBox(height: 14.h)),
                Visibility(
                  visible: search,
                  child: Container(
                    padding: EdgeInsets.symmetric(horizontal: 14.w, vertical: 14.h),
                    decoration: BoxDecoration(
                      color: colors.aiSoft,
                      borderRadius: BorderRadius.circular(12.r),
                      border: Border.all(color: colors.borderAi),
                    ),
                    child: Row(
                      spacing: 12.w,
                      children: [
                        Image.asset(Theme.of(context).brightness == Brightness.light ? AppImages.lightAiIcon : AppImages.darkAiIcon),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            spacing: 2.h,
                            children: [
                              Text("search.ai_prompt_title".tr(), style: AppStyles.bold14Text(context),),
                              FractionallySizedBox(
                                  widthFactor: 0.5,
                                  child: Text("search.ai_prompt_subtitle".tr(), style: AppStyles.regular12Secondary(context),))
                            ],
                          ),
                        )
                      ],
                    ),
                  ),
                ),
                Visibility(
                    visible: !search,
                    child: SizedBox(height: (42.5).h)),
                Visibility(
                    visible: !search,
                    child: Text("search.categories".tr(), style: AppStyles.bold26Text(context))),
                Visibility(
                    visible: !search,
                    child: SizedBox(height: (42.5).h)),
                Visibility(
                  visible: !search,
                  child: SizedBox(
                    height: 360.h,
                    child: GridView.builder(
                      shrinkWrap: true,
                      physics: const NeverScrollableScrollPhysics(),
                      gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                        crossAxisCount: 2,
                        crossAxisSpacing: 12.w,
                        mainAxisSpacing: 12.h,
                        mainAxisExtent: 112.h,
                      ),
                      itemCount: 6,
                      itemBuilder: (context, index) {
                        final catKeys = [
                          "home.categories.phones".tr(),
                          "home.categories.laptops".tr(),
                          "home.categories.tablets".tr(),
                          "home.categories.wearables".tr(),
                          "home.categories.audio".tr(),
                          "home.categories.accessories".tr(),
                        ];
                        final bgColors = [
                          AppColors.phoneBg,
                          AppColors.laptopBg,
                          AppColors.tabletBg,
                          AppColors.wearablesBg,
                          AppColors.audioBg,
                          AppColors.accessoriesBg,
                        ];
                        final subtitle =[
                          "common.devices_count".tr(args: ["1,240"]),
                          "common.devices_count".tr(args: ["1,240"]),
                          "common.devices_count".tr(args: ["1,240"]),
                          "common.devices_count".tr(args: ["1,240"]),
                          "common.devices_count".tr(args: ["1,240"]),
                          "common.devices_count".tr(args: ["1,240"]),
                        ];
                        return InkWell(
                            onTap: (){
                              //navigate to category
                              Navigator.pushNamed(context, '/category');
                            },
                            child: CatBox(bgColor: bgColors[index], title: catKeys[index], subtitle: subtitle[index]));
                      },
                    ),
                  ),
                ),
                Visibility(
                    visible: !search,
                    child: SizedBox(height: 14.h)),
                Visibility(
                    visible: !search,
                    child: Text("search.shop_by_condition".tr(), style: AppStyles.bold15Text(context))),
                Visibility(
                    visible: !search,
                    child: SizedBox(height: 10.h)),
                Visibility(
                  visible: !search,
                  child: SizedBox(
                    height: 240.h,
                    child: ListView.separated(
                        physics: const NeverScrollableScrollPhysics(),
                        itemBuilder: (context, index) {
                      final condition = [
                        "common.new".tr(),
                        "common.used".tr(),
                        "common.refurbished".tr()
                      ];
                      return InkWell(
                          onTap: (){
                            //navigate to condition
                            Navigator.pushNamed(context, '/condition');
                          },
                          child: ConditionBox(condition: condition[index]));
                    }, separatorBuilder: (context, index) => SizedBox(height: 10.h), itemCount: 3),
                  ),
                )
              ],
            ),
          ),
        ),
      ),
    );
  }
}
