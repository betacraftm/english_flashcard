import fitz
import os

pdf_path = os.path.join(os.path.dirname(__file__), "English_File_4th_edition_Beginner_Student's_Book.pdf")
out_dir = os.path.join(os.path.dirname(__file__), "pages")

doc = fitz.open(pdf_path)

# Grammar Bank: pages 92-115, Words and phrases: 131-132, Regular/Irregular verbs: 133
pages_to_extract = list(range(92, 116)) + list(range(131, 136))

for page_num in pages_to_extract:
    page = doc[page_num - 1]  # 0-indexed
    pix = page.get_pixmap(dpi=200)
    pix.save(os.path.join(out_dir, f"page_{page_num:03d}.png"))
    print(f"Exported page {page_num}")

print("Done!")
