import requests

# Get garage data
response = requests.get('http://localhost:8000/api/garages/north/slots')
slots_data = response.json()

booked_count = 0
total_count = 0

for section, slots in slots_data.items():
    for slot in slots:
        total_count += 1
        if slot['is_booked']:
            booked_count += 1

print(f"North Garage Slot Status:")
print(f"Total slots: {total_count}")
print(f"Booked slots: {booked_count}")
print(f"Available slots: {total_count - booked_count}")
print(f"\nThis should match garage occupied count of 377")
