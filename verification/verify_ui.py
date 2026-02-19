from playwright.sync_api import sync_playwright

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            # Navigate to the root
            print("Navigating to http://localhost:3000...")
            page.goto("http://localhost:3000", timeout=60000)
            page.wait_for_timeout(5000) # Wait for animations
            page.screenshot(path="verification/dashboard_pulse.png")
            print("Screenshot saved to verification/dashboard_pulse.png")

            # Navigate to Analysis
            print("Navigating to http://localhost:3000/analysis...")
            page.goto("http://localhost:3000/analysis", timeout=60000)
            page.wait_for_timeout(5000)
            page.screenshot(path="verification/analysis_page.png")
            print("Screenshot saved to verification/analysis_page.png")

        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    run()
