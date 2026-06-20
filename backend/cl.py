import json

file1 = "poojitha176_final.jsonl"
file2 = "enhanced13.jsonl"
output_file = "final_dataset.jsonl"

seen = set()
merged_data = []

def get_key(item):
    # Unique key based on input + target
    return item["input"].strip() + "||" + item["target"].strip()

# Load first dataset
with open(file1, "r", encoding="utf-8") as f:
    for line in f:
        data = json.loads(line)
        key = get_key(data)

        if key not in seen:
            seen.add(key)
            merged_data.append(data)

# Load second dataset
with open(file2, "r", encoding="utf-8") as f:
    for line in f:
        data = json.loads(line)
        key = get_key(data)

        if key not in seen:
            seen.add(key)
            merged_data.append(data)

# Save merged dataset
with open(output_file, "w", encoding="utf-8") as f:
    for item in merged_data:
        f.write(json.dumps(item, ensure_ascii=False) + "\n")

print(f"✅ Merged dataset saved as {output_file}")
print(f"📊 Total samples: {len(merged_data)}")