# DnD Classes Data System

This system allows you to display DnD class abilities from an Excel file on your website with modern, fantasy-themed styling.

## Files Overview

### Data Extraction
- `extract_class_data.py` - Python script to extract data from Excel file
- `requirements.txt` - Python dependencies
- `class_data.json` - Sample/processed class data

### Website Integration
- `classes.html` - Updated Classes page with dynamic content
- `js/classes.js` - JavaScript to load and render class data
- `css/style.css` - Fantasy-themed styling for class cards

## Setup Instructions

### 1. Install Python Dependencies
```bash
pip install -r requirements.txt
```

### 2. Extract Data from Excel
```bash
python extract_class_data.py
```

This will:
- Read your `Class Abilities.xlsx` file
- Convert it to `class_data.json` format
- Create sample data if the Excel file is not found

### 3. Current Data Structure
The system currently includes 12 DnD classes with their core abilities:

**Available Classes:**
- Fighter, Wizard, Cleric, Rogue, Paladin, Ranger
- Sorcerer, Warlock, Monk, Druid, Bard, Barbarian

**Excel File Format:**
If you have an Excel file, it should have:
- Level column: Ability levels
- Ability column: Ability names
- Description column: Ability descriptions (optional)

The system will extract abilities from your Excel file and combine them with the complete class list.

### 4. Customize the Extraction Script
If your Excel file has a different structure, modify `extract_class_data.py`:

```python
# Method 1: If abilities are in columns
for index, row in df.iterrows():
    class_name = row.iloc[0]  # First column
    abilities = []
    for col in df.columns[1:]:  # Remaining columns
        if pd.notna(row[col]):
            abilities.append(str(row[col]).strip())

# Method 2: If abilities are in separate rows
# Modify the script based on your actual Excel structure
```

### 5. Update Data
To update the website with new data:
1. Modify your Excel file
2. Run `python extract_class_data.py`
3. Refresh the Classes page

## Features

### Fantasy-Themed Design
- Dark gradient backgrounds
- Glowing borders and effects
- Hover animations
- Responsive grid layout
- Class-specific icons and colors

### Interactive Elements
- Hover effects on cards
- Click to expand cards
- Search functionality
- Smooth animations

### Responsive Design
- Mobile-friendly grid
- Adaptive card sizes
- Touch-friendly interactions

## Customization

### Styling
Modify `css/style.css` to change:
- Colors and gradients
- Card layouts
- Animations
- Typography

### JavaScript
Modify `js/classes.js` to add:
- Additional interactions
- Filtering options
- Sorting capabilities
- More animations

### Data Structure
The JSON format supports:
```json
{
  "classes": [
    {
      "name": "Class Name",
      "abilities": ["Ability 1", "Ability 2", "Ability 3"]
    }
  ]
}
```

## Troubleshooting

### Excel File Not Found
- Ensure `Class Abilities.xlsx` is in the same directory as the script
- Check file permissions

### Data Not Loading
- Verify `class_data.json` was created successfully
- Check browser console for JavaScript errors
- Ensure the website is served from a web server (not file://)

### Styling Issues
- Clear browser cache
- Check CSS file paths
- Verify all CSS classes are properly defined

## Future Enhancements

Possible additions:
- Class-specific color themes
- Ability descriptions and tooltips
- Level progression information
- Subclass support
- Export to PDF functionality
- Advanced filtering and sorting
