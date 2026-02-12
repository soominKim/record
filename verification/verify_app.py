from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context()
        page = context.new_page()

        # Mock SpeechRecognition
        page.add_init_script("""
        window.SpeechRecognition = class MockSpeechRecognition {
            constructor() {
                this.continuous = false;
                this.interimResults = false;
                this.lang = '';
                this.onstart = null;
                this.onend = null;
                this.onresult = null;
                this.onerror = null;
            }
            start() {
                console.log('Mock SpeechRecognition start');
                if (this.onstart) this.onstart();

                // Simulate results
                setTimeout(() => {
                    if (this.onresult) {
                        const results = [{
                            0: { transcript: 'Hello world', isFinal: true },
                            isFinal: true,
                            length: 1
                        }];
                        results.item = (i) => results[i];

                        const event = {
                            resultIndex: 0,
                            results: results,
                            length: 1
                        };
                        this.onresult(event);
                    }
                }, 1000);
            }
            stop() {
                console.log('Mock SpeechRecognition stop');
                if (this.onend) this.onend();
            }
        };
        window.webkitSpeechRecognition = window.SpeechRecognition;
        """)

        try:
            print("Navigating to app...")
            page.goto("http://localhost:4173")
            page.wait_for_timeout(2000)

            # 1. Home Screen
            print("Checking Home Screen...")
            page.screenshot(path="verification/1_home.png")

            # Click Record
            print("Clicking Record...")
            record_btn = page.locator("button:has-text('Record')")
            if record_btn.count() > 0:
                record_btn.click()
            else:
                print("Record button not found")
                page.screenshot(path="verification/1_home_error.png")
                return

            # Wait for transition to Recording Screen
            # Expect "Recording" status or "Tap to Stop"
            print("Waiting for Recording Screen...")
            try:
                page.wait_for_selector("text=Recording", timeout=5000)
                page.screenshot(path="verification/2_recording.png")
            except Exception as e:
                print(f"Failed to verify Recording Screen: {e}")
                page.screenshot(path="verification/2_recording_error.png")
                return

            # Wait a bit for simulated transcript
            page.wait_for_timeout(2000)

            # Click Stop
            print("Clicking Stop...")
            stop_btn = page.locator("button:has(span:has-text('stop'))")
            if stop_btn.count() > 0:
                stop_btn.click()
            else:
                print("Stop button not found")
                page.screenshot(path="verification/2_recording_error.png")
                return

            # Wait for transition to Result Screen
            print("Waiting for Result Screen...")
            try:
                page.wait_for_selector("text=New Recording", timeout=5000)
                page.screenshot(path="verification/3_result.png")
            except Exception as e:
                print(f"Failed to verify Result Screen: {e}")
                page.screenshot(path="verification/3_result_error.png")
                return

            print("Verification complete.")

        except Exception as e:
            print(f"Verification failed with exception: {e}")
            page.screenshot(path="verification/error.png")

        finally:
            browser.close()

if __name__ == "__main__":
    run()
