import 'package:easy_localization/easy_localization.dart';
import 'package:flutter/material.dart';

class DeviceDetails extends StatelessWidget {
  const DeviceDetails({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text("device_details.title".tr()),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const AspectRatio(
              aspectRatio: 1,
              child: Placeholder(),
            ),
            const SizedBox(height: 16),
            Text(
              "Device Name", // Dummy data
              style: Theme.of(context).textTheme.headlineSmall,
            ),
            Text(
              "999.99", // Dummy data
              style: Theme.of(context).textTheme.titleLarge?.copyWith(color: Colors.green),
            ),
            const SizedBox(height: 16),
            Text(
              "device_details.description".tr(),
              style: const TextStyle(fontWeight: FontWeight.bold),
            ),
            const Text("Dummy device description goes here."), // Dummy data
            const SizedBox(height: 16),
            Text(
              "device_details.specifications".tr(),
              style: const TextStyle(fontWeight: FontWeight.bold),
            ),
            const Text("• Spec 1\n• Spec 2\n• Spec 3"), // Dummy data
          ],
        ),
      ),
      bottomNavigationBar: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Row(
          children: [
            Expanded(
              child: OutlinedButton(
                onPressed: () {},
                child: Text("device_details.add_to_cart".tr()),
              ),
            ),
            const SizedBox(width: 16),
            Expanded(
              child: ElevatedButton(
                onPressed: () {},
                child: Text("device_details.buy_now".tr()),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
