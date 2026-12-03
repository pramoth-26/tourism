from docx2pdf import convert
import os

# Get the current directory
current_dir = os.path.dirname(os.path.abspath(__file__))

# Define file paths
docx_file = os.path.join(current_dir, 'Tour_Blog_Project_Documentation.docx')
pdf_file = os.path.join(current_dir, 'Tour_Blog_Project_Documentation.pdf')

# Convert DOCX to PDF
print('Converting Word document to PDF...')
convert(docx_file, pdf_file)
print(f'PDF generated successfully: {pdf_file}')
