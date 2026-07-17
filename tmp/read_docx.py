import zipfile
import xml.etree.ElementTree as ET
import sys

def get_docx_text(path):
    try:
        with zipfile.ZipFile(path) as docx:
            tree = ET.parse(docx.open('word/document.xml'))
            root = tree.getroot()
            
            texts = []
            for elem in root.iter():
                # Extract text from w:t tag
                if elem.tag.endswith('}t'):
                    if elem.text:
                        texts.append(elem.text)
                # Handle paragraphs
                elif elem.tag.endswith('}p'):
                    texts.append('\n')
                # Handle tab/break
                elif elem.tag.endswith('}tab'):
                    texts.append('\t')
                elif elem.tag.endswith('}br'):
                    texts.append('\n')
            return "".join(texts)
    except Exception as e:
        return f"Error reading {path}: {str(e)}"

if __name__ == '__main__':
    if len(sys.argv) > 1:
        print(get_docx_text(sys.argv[1]))
    else:
        print("Usage: python read_docx.py [path_to_docx]")
