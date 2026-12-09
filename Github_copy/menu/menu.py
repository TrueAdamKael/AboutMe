"""
Menu page launcher - Python file for static site (as requested).
This file is unnecessary for a static HTML/CSS/JS website but included per request.
"""

import webbrowser
import os
from pathlib import Path


def open_menu_page():
    """Open the menu.html page in the default browser."""
    script_dir = Path(__file__).resolve().parent
    html_file = script_dir / "menu.html"
    
    if html_file.exists():
        url = f"file://{html_file.absolute()}"
        webbrowser.open(url)
        print(f"Opened: {url}")
    else:
        print("Error: menu.html not found")


if __name__ == "__main__":
    open_menu_page()
