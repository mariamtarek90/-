# محاكاة توضيحية لتأثير الحوسبة الطرفية على حجم البيانات المنقولة
num_sensors = 100
readings_per_hour = 60
raw_kb_per_reading = 10

cloud_data_kb = num_sensors * readings_per_hour * raw_kb_per_reading
edge_filter_ratio = 0.15
edge_data_kb = cloud_data_kb * edge_filter_ratio

saved_data_kb = cloud_data_kb - edge_data_kb
savings_percent = (saved_data_kb / cloud_data_kb) * 100

print(f"Cloud Data Sent: {cloud_data_kb:,} KB/hour")
print(f"Edge Data Sent:  {edge_data_kb:,} KB/hour")
print(f"Network Saved:   {saved_data_kb:,} KB/hour ({savings_percent:.1f}%)")

energy_per_kb_mj = 0.5
cloud_energy_j = (cloud_data_kb * energy_per_kb_mj) / 1000
edge_energy_j = (edge_data_kb * energy_per_kb_mj) / 1000
print(f"Energy (Cloud): {cloud_energy_j:.2f} J/h | (Edge): {edge_energy_j:.2f} J/h")
