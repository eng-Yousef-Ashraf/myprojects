import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';

import '../theme/app_theme_colors.dart';
import '../utils/styles/app_styles.dart';

class QuantityStepper extends StatelessWidget {
  final int quantity;
  final VoidCallback onIncrement;
  final VoidCallback onDecrement;
  final VoidCallback onDelete;

  const QuantityStepper({
    super.key,
    required this.quantity,
    required this.onIncrement,
    required this.onDecrement,
    required this.onDelete,
  });

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).extension<AppThemeColors>()!;

    return Container(
      padding: EdgeInsets.symmetric(vertical: 4.h),
      decoration: BoxDecoration(
        color: colors.surfaceColor,
        borderRadius: BorderRadius.circular(8.r),
        border: Border.all(color: colors.borderColor),
      ),
      child: Row(
        spacing: 12.w,
        mainAxisSize: MainAxisSize.min,
        children: [
          _button(
            quantity > 1 ? Icons.remove : Icons.delete_outline,
            quantity > 1 ? colors.textColor : colors.error,
            quantity > 1 ? onDecrement : onDelete,
          ),
          Text("$quantity", style: AppStyles.semiBold13Text(context)),
          _button(Icons.add, colors.textColor, onIncrement),
        ],
      ),
    );
  }

  Widget _button(IconData icon, Color color, VoidCallback onPressed) {
    return InkWell(
      onTap: onPressed,
      child: Padding(
        padding: EdgeInsets.symmetric(horizontal: 4.w),
        child: Icon(icon, size: 13.sp, color: color),
      ),
    );
  }
}