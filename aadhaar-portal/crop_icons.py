import os
from PIL import Image

# Ensure output directory exists
output_dir = "src/assets/service_icons"
os.makedirs(output_dir, exist_ok=True)

# Grid parameters (matching 1344x756 sheets)
cols = [38, 250, 462, 674, 886, 1098]
rows = [100, 310, 520]
w, h = 202, 195

sheet1_names = [
    ["aadhaar", "digilocker", "pancard", "passport", "voterid", "irctc"],
    ["vahan", "sarathi", "delhi_tourism", "abha", "ors_patient", "ayushman_bharat"],
    ["cyber_crime", "tele_law", "esakshya", "abc", "ncs", "skill_india"]
]

sheet2_names = [
    ["e_district", "income_cert", "domicile", "mera_ration", "fps_locator", "pm_kisan"],
    ["enam", "soil_health", "epfo", "atal_pension", "jeevan_pramaan", "cpgrams"],
    ["nch_helpline", "rti_online", "india_post", "electricity_bill", "water_bill", "lpg_cylinder"]
]

# Open sheets from assets
img1 = Image.open("src/assets/icon-sheet-1.png").convert("RGBA")
img2 = Image.open("src/assets/icon-sheet-2.png").convert("RGBA")

for r_idx, r in enumerate(rows):
    for c_idx, c in enumerate(cols):
        # Sheet 1
        name1 = sheet1_names[r_idx][c_idx]
        img1.crop((c, r, c + w, r + h)).save(f"{output_dir}/{name1}.png")
        
        # Sheet 2
        name2 = sheet2_names[r_idx][c_idx]
        img2.crop((c, r, c + w, r + h)).save(f"{output_dir}/{name2}.png")

print(f"Successfully saved 36 cropped icons to {output_dir}/")
